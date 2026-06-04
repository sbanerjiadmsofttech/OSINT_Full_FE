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
import { encryptPdfWithQpdf } from "../../../lib/encrypt-pdf-qpdf.js";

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
  if (body?.usecases) url.searchParams.set("useCases", body.usecases.join(","));
  const reportUrl = url.toString();
  console.log("reportUrl", reportUrl);
  return reportUrl;
}

const REPORT_MANROPE_WEIGHTS = [400, 500, 600, 700];
const REPORT_MANROPE_FILES = {
  400: "Manrope-Regular.ttf",
  500: "Manrope-Medium.ttf",
  600: "Manrope-SemiBold.ttf",
  700: "Manrope-Bold.ttf",
};

/**
 * Strip dashboard next/font + Google fonts so Chromium embeds only /fonts/*.ttf.
 * Root layout applies Poppins/Montserrat classNames on body → Type3 glyphs that
 * break in Acrobat after pdf-lib re-serializes during encryption.
 */
async function preparePageForPdfExport(page) {
  await page.evaluate(() => {
    document.querySelectorAll("style").forEach((el) => {
      const text = el.textContent || "";
      if (text.includes("@font-face") && !text.includes("/fonts/Manrope")) {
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

    const body = document.body;
    if (body) {
      [...body.classList].forEach((cls) => {
        if (cls.startsWith("__") || cls.includes("font")) {
          body.classList.remove(cls);
        }
      });
      body.classList.add("pdf-print-root");
      body.style.fontFamily = '"Manrope", system-ui, sans-serif';
    }

    document.documentElement.style.setProperty(
      "--font-manrope",
      '"Manrope", system-ui, sans-serif',
    );

    document.querySelectorAll("*").forEach((el) => {
      const style = window.getComputedStyle(el);
      if (style.backdropFilter && style.backdropFilter !== "none") {
        el.style.backdropFilter = "none";
        el.style.webkitBackdropFilter = "none";
      }
    });

    // Avoid trailing blank sheet from page-break-after on the final .page section.
    const reportPages = document.querySelectorAll(".page");
    const lastPage = reportPages[reportPages.length - 1];
    if (lastPage) {
      lastPage.style.pageBreakAfter = "avoid";
      lastPage.style.breakAfter = "auto";
    }
  });

  await page.addStyleTag({
    content: `
      html, body, body.pdf-print-root, body.pdf-print-root * {
        font-family: "Manrope", system-ui, sans-serif !important;
      }
      * {
        backdrop-filter: none !important;
        -webkit-backdrop-filter: none !important;
      }
      @media print {
        .page:last-child {
          page-break-after: avoid !important;
          break-after: auto !important;
        }
      }
    `,
  });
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

/** QPDF WASM encrypts without pdf-lib rewrite (Acrobat-safe). */
async function encryptPdfBuffer(pdfBytes, userPassword) {
  return encryptPdfWithQpdf(pdfBytes, userPassword, userPassword);
}

/** Preload local Manrope TTF and verify only those faces (ignore dashboard next/fonts on body). */
async function waitForReportFonts(page, pageOrigin) {
  await page.evaluate(
    async (origin, weights, filesByWeight) => {
      await Promise.all(
        weights.map(async (weight) => {
          const url = `${origin}/fonts/${filesByWeight[weight]}`;
          const res = await fetch(url, { cache: "force-cache" });
          if (!res.ok) {
            throw new Error(
              `Report font failed to load: ${url} (${res.status})`,
            );
          }
          await res.arrayBuffer();
        }),
      );

      if (!document.fonts) {
        return;
      }

      const loadedFaces = await Promise.all(
        weights.map((weight) =>
          document.fonts.load(`${weight} 16px "Manrope"`),
        ),
      );

      const errored = loadedFaces.filter((face) => face.status === "error");
      if (errored.length > 0) {
        throw new Error(
          `Manrope font load failed for weights: ${errored.map((f) => f.weight).join(", ")}`,
        );
      }

      await document.fonts.ready;

      await new Promise((resolve) => requestAnimationFrame(resolve));
      await new Promise((resolve) => requestAnimationFrame(resolve));
    },
    pageOrigin,
    REPORT_MANROPE_WEIGHTS,
    REPORT_MANROPE_FILES,
  );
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
        args: [
          ...chromium.args,
          "--hide-scrollbars",
          "--no-sandbox",
          "--disable-setuid-sandbox",
          "--font-render-hinting=none",
        ],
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

    await preparePageForPdfExport(page);

    const pageOrigin = new URL(reportUrl).origin;
    try {
      await waitForReportFonts(page, pageOrigin);
    } catch (fontErr) {
      console.error("PDF font loading failed:", fontErr);
      throw fontErr;
    }

    await page.emulateMediaType("print");
    await page.addStyleTag({
      content: `
        @page { size: A4; }
        html, body {
          background-color: #fff !important;
          -webkit-print-color-adjust: exact !important;
          print-color-adjust: exact !important;
        }
        @media print {
          .page:last-child {
            page-break-after: avoid !important;
            break-after: auto !important;
          }
        }
      `,
    });

    const shouldUseHeaderFooter = requestBody?.headerFooter !== false;
    const pdfMargins = shouldUseHeaderFooter
      ? { top: "28px", bottom: "23px", left: "0mm", right: "0mm" }
      : { top: "5mm", bottom: "0mm", left: "0mm", right: "0mm" };

    const pdfBaseOptions = {
      format: "A4",
      printBackground: true,
      // Let Puppeteer margin options apply (header/footer + side insets).
      // preferCSSPageSize + @page { margin: 0 } in CSS zeroes printable margins.
      preferCSSPageSize: false,
      margin: pdfMargins,
      timeout: 120000,
      tagged: false,
    };

    const emptyChromeTemplate = "<div></div>";
    const footerPageTotalMarkup = '<span class="totalPages"></span>';

    const pdfBuffer = await page.pdf({
      ...pdfBaseOptions,
      displayHeaderFooter: shouldUseHeaderFooter,
      headerTemplate: shouldUseHeaderFooter
        ? `
        <div style="width:100%;padding:0 16px;font-family:Arial,sans-serif;font-size:8px;color:#444;box-sizing:border-box;display:flex;align-items:center;justify-content:space-between;">
          <div style="display:flex;align-items:center;gap:8px;">
            ${
              logoDataUri
                ? `<img src="${logoDataUri}" alt="K2K Horizon" style="height:20px;width:auto;display:block;" />`
                : `<span style="font-weight:700;letter-spacing:0.04em;">K2K HORIZON</span>`
            }
          </div>
          <div style="font-size:8px;letter-spacing:0.2px;">${targetDomain} · ${reportDate} · Confidential</div>
        </div>`
        : emptyChromeTemplate,
      footerTemplate: shouldUseHeaderFooter
        ? `
        <div style="width:100%;padding:0 16px;font-family:Arial,sans-serif;font-size:7px;color:#555;box-sizing:border-box;">
          <div style="display:flex;justify-content:space-between;align-items:center;width:100%;">
            <div> </div>
            <div><span style="font-weight: 500;">Page</span> <span class="pageNumber"></span> / ${footerPageTotalMarkup}</div>
          </div>
          <div style="margin-top:2px;text-align:center;">${STANDARD_PDF_FOOTER_TEXT}</div>
        </div>`
        : emptyChromeTemplate,
    });

    let finalPdfBuffer = Buffer.from(pdfBuffer);

    if (shouldEncryptPdf(requestBody)) {
      const password = resolvePdfPassword(requestBody);
      const encryptedBytes = await encryptPdfBuffer(finalPdfBuffer, password);
      finalPdfBuffer = Buffer.from(encryptedBytes);
    }

    const filename = `report-${Date.now()}.pdf`;
    return new Response(finalPdfBuffer, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${filename}"`,
        "Content-Length": String(finalPdfBuffer.length),
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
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
