// import { NextRequest, NextResponse } from "next/server";

// export async function POST(req) {
//   try {
//     const requestBody = await req.json();
//     const reportUrl = `${req.nextUrl.origin}/report?sessionId=${requestBody.sessionId}&searchQuery=${requestBody.searchQuery}&inputType=${requestBody.inputType}&useCases=${requestBody.useCases}`;

//     // requestBody.reportUrl = isDev
//     //   ? `https://osint-dev-new.vercel.app/report?sessionId=${requestBody.sessionId}&searchQuery=${requestBody.searchQuery}&inputType=${requestBody.inputType}&useCases=${requestBody.useCases}`
//     //   : reportUrl;

//     // Fetch API call
//     const apiUrl = process.env.REPORT_API;
//     const options = {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({
//         reportUrl,
//       }),
//     };
//     const fetchResponse = await fetch(apiUrl + "/generatePdf", options);

//     const data = await fetchResponse.json();
//     // console.log(data);

//     return NextResponse.json(data);
//   } catch (error) {
//     return NextResponse.json({ error });
//   }
// }

import { readFile } from "node:fs/promises";
import path from "node:path";
import chromium from "@sparticuz/chromium";
import puppeteer from "puppeteer-core";
import puppeteerLocal from "puppeteer";
import { PDFDocument } from "pdf-lib";
import { encryptPDF } from "@pdfsmaller/pdf-encrypt";

/** Vercel Pro: extend if PDF generation times out. Hobby max is 10s. */
export const maxDuration = 60;

const DEFAULT_REPORT_PDF_PASSWORD = "48155";

const STANDARD_PDF_FOOTER_TEXT =
  "© 2026 Infosec K2K Ltd. K2K HORIZON™, HIRR™, MITRESight™ are proprietary to Infosec K2K Ltd. All rights reserved";
// const STANDARD_PDF_HEADER_META = "Westfalen · 2026.04.28 · Confidential";

let logoDataUriCache = null;

async function getLogoDataUri() {
  if (logoDataUriCache) return logoDataUriCache;
  try {
    const logoPath = path.join(
      process.cwd(),
      "public",
      "img",
      "k2k-horizon-logo-dark.svg",
    );
    const svgBuffer = await readFile(logoPath);
    logoDataUriCache = `data:image/svg+xml;base64,${svgBuffer.toString("base64")}`;
    return logoDataUriCache;
  } catch {
    logoDataUriCache = "";
    return "";
  }
}

function buildReportUrl(origin, body) {
  if (body?.reportUrl && typeof body.reportUrl === "string") {
    return body.reportUrl;
  }
  const url = new URL(body?.isWeekly ? "/weekly-report" : "/report", origin);
  if (body?.sessionId)
    url.searchParams.set("sessionId", String(body.sessionId));
  if (body?.searchQuery)
    url.searchParams.set("searchQuery", String(body.searchQuery));
  if (body?.inputType)
    url.searchParams.set("inputType", String(body.inputType));
  if (body?.useCases) url.searchParams.set("useCases", String(body.useCases));
  return url.toString();
}

/** Drop the empty trailing sheet Chromium often adds after the last .page section. */
function trimTrailingBlankPage(pdfDoc) {
  if (pdfDoc.getPageCount() > 1) {
    pdfDoc.removePage(pdfDoc.getPageCount() - 1);
  }
  return pdfDoc;
}

async function countPagesAfterTrim(pdfBuffer) {
  const doc = await PDFDocument.load(pdfBuffer);
  trimTrailingBlankPage(doc);
  return doc.getPageCount();
}

function resolvePdfPassword(body) {
  const fromBody = body?.pdfPassword ?? body?.password;
  if (typeof fromBody === "string" && fromBody.trim()) return fromBody.trim();
  const fromEnv = process.env.REPORT_PDF_PASSWORD;
  if (typeof fromEnv === "string" && fromEnv.trim()) return fromEnv.trim();
  return DEFAULT_REPORT_PDF_PASSWORD;
}

function shouldEncryptPdf(body) {
  if (body?.encryptPdf === false || body?.passwordProtected === false) {
    return false;
  }
  return true;
}

/**
 * Encrypt the raw Chromium PDF once (library loads with pdf-lib internally).
 * RC4 maximizes Acrobat / legacy reader compatibility vs AES-256.
 * Do not run pdf-lib trim/save on the buffer before this — that double rewrite
 * corrupts print streams and triggers Acrobat "error on this page".
 */
async function encryptPdfBuffer(pdfBytes, userPassword) {
  const input =
    pdfBytes instanceof Uint8Array ? pdfBytes : new Uint8Array(pdfBytes);
  return encryptPDF(input, userPassword, {
    ownerPassword: userPassword,
    algorithm: "RC4",
    allowPrinting: true,
    allowCopying: true,
    allowModifying: false,
    allowAnnotating: true,
    allowFillingForms: true,
    allowExtraction: true,
    allowAssembly: true,
    allowHighQualityPrint: true,
  });
}

export async function POST(req) {
  let browser;
  try {
    const requestBody = await req.json();
    const reportUrl = buildReportUrl(req.nextUrl.origin, requestBody);
    const targetDomain = requestBody.searchQuery;
    const reportDate = requestBody.date;
    const logoDataUri = await getLogoDataUri();

    const isVercel = !!process.env.VERCEL;

    if (isVercel) {
      browser = await puppeteer.launch({
        args: [...chromium.args, "--hide-scrollbars", "--disable-web-security"],
        defaultViewport: chromium.defaultViewport,
        executablePath: await chromium.executablePath(),
        headless: true,
      });
    } else {
      browser = await puppeteerLocal.launch({
        headless: true,
        args: ["--no-sandbox", "--disable-setuid-sandbox"],
      });
    }

    const page = await browser.newPage();

    // Forward the caller's session cookie so the report page (now a Server
    // Component) can authenticate its server-side data fetch. We use the
    // raw Cookie header rather than `page.setCookie` because Chromium's
    // setCookie validation rejects some legitimate auth cookies (e.g.
    // `__Host-` / `__Secure-` prefixed cookies, or cookies with characters
    // that the protocol considers invalid), surfacing as
    // "Protocol error (Network.setCookies): Invalid cookie fields".
    const incomingCookie = req.headers.get("cookie");
    if (incomingCookie) {
      try {
        await page.setExtraHTTPHeaders({ Cookie: incomingCookie });
      } catch (cookieErr) {
        console.warn(
          "Failed to forward Cookie header to Puppeteer:",
          cookieErr,
        );
      }
    }

    await page.goto(reportUrl, {
      waitUntil: "networkidle0",
      timeout: 120000,
    });

    // The report page is now an async Server Component, so the HTML is already
    // fully populated by the time it reaches Puppeteer. We just wait for fonts
    // and any final paints before printing.
    try {
      await page.evaluate(async () => {
        if (!document.fonts) return;
        await document.fonts.ready;
        // Extra frames: layout + @font-face decode before printToPDF (Vercel).
        await new Promise((r) => requestAnimationFrame(r));
        await new Promise((r) => requestAnimationFrame(r));
      });
    } catch {
      // ignore — fonts API not available
    }
    await new Promise((resolve) => setTimeout(resolve, isVercel ? 900 : 400));

    await page.emulateMediaType("print");
    await page.addStyleTag({
      content: `
        @page { size: A4; }
        html, body {
          background-color: #fff !important;
          -webkit-print-color-adjust: exact !important;
          print-color-adjust: exact !important;
        }
      `,
    });

    const shouldUseHeaderFooter = requestBody?.headerFooter !== false;
    const pdfMargins = shouldUseHeaderFooter
      ? { top: "56px", bottom: "46px", left: "12mm", right: "12mm" }
      : { top: "10mm", bottom: "12mm", left: "10mm", right: "10mm" };

    const pdfBaseOptions = {
      format: "A4",
      printBackground: true,
      preferCSSPageSize: true,
      margin: pdfMargins,
      timeout: 120000,
    };

    const emptyChromeTemplate = "<div></div>";

    // .page count != printed pages (overflow). Probe with same margins, trim blank
    // trailing sheet, then bake that total into the footer (avoids "Page 4 / 3").
    let footerPageTotalMarkup = '<span class="totalPages"></span>';
    let pageRangesForPrint;
    if (shouldUseHeaderFooter) {
      const probeBuffer = await page.pdf({
        ...pdfBaseOptions,
        displayHeaderFooter: true,
        headerTemplate: emptyChromeTemplate,
        footerTemplate: emptyChromeTemplate,
      });
      const pageTotalAfterTrim = await countPagesAfterTrim(probeBuffer);
      const pageTotal = Math.max(1, pageTotalAfterTrim);
      footerPageTotalMarkup = String(pageTotal);
      // Drop Chromium's trailing blank sheet without a pdf-lib rewrite before encrypt.
      pageRangesForPrint = `1-${pageTotal}`;
    }

    const pdfBuffer = await page.pdf({
      ...pdfBaseOptions,
      ...(pageRangesForPrint ? { pageRanges: pageRangesForPrint } : {}),
      displayHeaderFooter: shouldUseHeaderFooter,
      headerTemplate: shouldUseHeaderFooter
        ? `
        <div style="width:100%;padding:0 16px;font-size:8px;color:#444;box-sizing:border-box;display:flex;align-items:center;justify-content:space-between;">
          <div style="display:flex;align-items:center;gap:8px;">
            ${
              logoDataUri
                ? `<img src="${logoDataUri}" alt="K2K Horizon" style="height:20px;width:auto;display:block;" />`
                : ""
            }
          </div>
          <div style="font-size:8px;letter-spacing:0.2px;">${targetDomain} · ${reportDate} · Confidential</div>
        </div>`
        : emptyChromeTemplate,
      footerTemplate: shouldUseHeaderFooter
        ? `
        <div style="width:100%;padding:0 16px 4px;font-size:7px;color:#555;box-sizing:border-box;">
          <div style="display:flex;justify-content:space-between;align-items:center;width:100%;">
            <div> </div>
            <div><span style="font-weight: 500;">Page</span> <span class="pageNumber"></span> / ${footerPageTotalMarkup}</div>
          </div>
          <div style="margin-top:2px;text-align:center;">${STANDARD_PDF_FOOTER_TEXT}</div>
        </div>`
        : emptyChromeTemplate,
    });

    let finalPdfBytes;
    if (shouldEncryptPdf(requestBody)) {
      const password = resolvePdfPassword(requestBody);
      finalPdfBytes = await encryptPdfBuffer(pdfBuffer, password);
    } else {
      const pdfDoc = await PDFDocument.load(pdfBuffer);
      trimTrailingBlankPage(pdfDoc);
      finalPdfBytes = await pdfDoc.save();
    }

    const filename = `report-${Date.now()}.pdf`;
    return new Response(finalPdfBytes, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${filename}"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to generate PDF report";
    return Response.json({ error: message }, { status: 500 });
  } finally {
    if (browser) {
      await browser.close();
    }
  }
}
