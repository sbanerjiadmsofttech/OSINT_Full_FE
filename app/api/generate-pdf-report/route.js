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
    const pdfBuffer = await page.pdf({
      format: "A4",
      printBackground: true,
      preferCSSPageSize: true,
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
        : "<div></div>",
      footerTemplate: shouldUseHeaderFooter
        ? `
        <div style="width:100%;padding:0 16px 4px;font-size:7px;color:#555;box-sizing:border-box;">
          <div style="display:flex;justify-content:space-between;align-items:center;width:100%;">
            <div> </div>
            <div>
              <span style="font-weight: 500;">Page</span> <span class="pageNumber"></span> / <span id="customTotalPages"></span>
              <script>
                (function() {
                  // Wait until totalPages is available, then set the customTotalPages to totalPages - 1 (minimum 1)
                  try {
                    var totalPagesEl = document.querySelector(".totalPages");
                    var customTotalPagesEl = document.getElementById("customTotalPages");
                    var trySet = function() {
                      if (totalPagesEl && customTotalPagesEl && totalPagesEl.textContent) {
                        var val = parseInt(totalPagesEl.textContent, 10) - 1;
                        customTotalPagesEl.textContent = val > 0 ? val : 1;
                      } else {
                        setTimeout(trySet, 20);
                      }
                    };
                    trySet();
                  } catch (e) {}
                })();
              </script>
              <span class="totalPages" style="display:none"></span>
            </div>
    
          </div>
          <div style="margin-top:2px;text-align:center;">${STANDARD_PDF_FOOTER_TEXT}</div>
        </div>`
        : "<div></div>",
      margin: shouldUseHeaderFooter
        ? { top: "56px", bottom: "46px", left: "12mm", right: "12mm" }
        : { top: "10mm", bottom: "12mm", left: "10mm", right: "10mm" },
      timeout: 120000,
    });

    // The current report render consistently appends an empty trailing page.
    // Trim the last page before returning the final PDF to the UI.
    const pdfDoc = await PDFDocument.load(pdfBuffer);
    if (pdfDoc.getPageCount() > 1) {
      pdfDoc.removePage(pdfDoc.getPageCount() - 1);
    }
    const finalPdfBytes = await pdfDoc.save();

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
