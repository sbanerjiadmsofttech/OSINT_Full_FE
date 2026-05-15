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
const REPORT_FONT_FILES = [
  "Manrope-Regular.woff2",
  "Manrope-Medium.woff2",
  "Manrope-SemiBold.woff2",
  "Manrope-Bold.woff2",
];

/** Remove next/font and Google CDN Manrope faces so Chromium embeds only /public/fonts. */
async function stripNonLocalManropeFaces(page) {
  await page.evaluate(() => {
    document.querySelectorAll("style").forEach((el) => {
      const text = el.textContent || "";
      if (
        text.includes("@font-face") &&
        /manrope/i.test(text) &&
        !text.includes("/fonts/Manrope")
      ) {
        el.remove();
      }
    });

    document.querySelectorAll('link[rel="stylesheet"]').forEach((link) => {
      const href = link.getAttribute("href") || "";
      if (
        href.includes("fonts.googleapis.com") ||
        href.includes("fonts.gstatic.com")
      ) {
        link.remove();
      }
    });

    document.body.style.fontFamily = '"Manrope", Arial, Helvetica, sans-serif';
  });
}

/** Ensure self-hosted /fonts/* are fetched and active before printToPDF. */
async function waitForReportFonts(page, pageOrigin) {
  await stripNonLocalManropeFaces(page);

  await page.evaluate(async (origin) => {
    const fontUrls = [
      "Manrope-Regular.woff2",
      "Manrope-Medium.woff2",
      "Manrope-SemiBold.woff2",
      "Manrope-Bold.woff2",
    ].map((file) => `${origin}/fonts/${file}`);

    await Promise.all(
      fontUrls.map(async (url) => {
        const res = await fetch(url, { cache: "force-cache" });
        if (!res.ok) {
          throw new Error(`Report font failed to load: ${url} (${res.status})`);
        }
        await res.arrayBuffer();
      }),
    );

    if (document.fonts) {
      await Promise.all([
        document.fonts.load('400 16px "Manrope"'),
        document.fonts.load('500 16px "Manrope"'),
        document.fonts.load('600 16px "Manrope"'),
        document.fonts.load('700 16px "Manrope"'),
      ]);
      await document.fonts.ready;
    }

    await new Promise((resolve) => {
      requestAnimationFrame(() => requestAnimationFrame(resolve));
    });
  }, pageOrigin);

  // Verify files exist on disk in dev (fail fast if assets missing from deploy).
  if (!process.env.VERCEL) {
    await Promise.all(
      REPORT_FONT_FILES.map(async (file) => {
        const fontPath = path.join(process.cwd(), "public", "fonts", file);
        await readFile(fontPath);
      }),
    );
  }
}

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

    const pageOrigin = new URL(reportUrl).origin;
    await waitForReportFonts(page, pageOrigin);
    await new Promise((resolve) => setTimeout(resolve, isVercel ? 500 : 200));

    await page.emulateMediaType("print");
    await page.addStyleTag({
      content: `
        @page { size: A4; margin: 0; }
        html, body {
          margin: 0;
          padding: 0;
          background-color: #fff !important;
          font-family: "Manrope", Arial, Helvetica, sans-serif !important;
          -webkit-print-color-adjust: exact !important;
          print-color-adjust: exact !important;
        }
        * {
          font-feature-settings: normal !important;
          -webkit-font-smoothing: auto !important;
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

    const pdfBody =
      finalPdfBytes instanceof Uint8Array
        ? finalPdfBytes
        : new Uint8Array(finalPdfBytes);
    const filename = `report-${Date.now()}.pdf`;
    return new Response(pdfBody, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${filename}"`,
        "Content-Length": String(pdfBody.byteLength),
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
