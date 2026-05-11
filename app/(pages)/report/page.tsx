import Image from "next/image";
import { cookies } from "next/headers";
import React from "react";
import reportData from "./report-new.json";
import Link from "next/link";

export const dynamic = "force-dynamic";
export const revalidate = 0;

type ReportSearchParams = {
  sessionId?: string;
  useCases?: string;
};

async function fetchHorizonReport(
  sessionId: string | undefined,
  useCases: string[],
): Promise<any | null> {
  if (!sessionId) return null;

  const cookieStore = cookies();
  const accessToken = cookieStore.get("accessToken")?.value;

  const apiBase = process.env.REPORT_API;
  if (!apiBase) {
    console.error("REPORT_API env var is not set");
    return null;
  }

  try {
    // const response = await fetch(`${apiBase}/fetchHorizonReportJson`, {
    //   method: "POST",
    //   headers: {
    //     "Content-Type": "application/json",
    //     Cookie: accessToken
    //       ? `accessToken=${encodeURIComponent(accessToken)}`
    //       : "",
    //   },
    //   body: JSON.stringify({ sessionId, usecases: useCases }),
    //   cache: "no-store",
    // });

    // if (!response.ok) {
    //   const errorData = await response.json().catch(() => ({}));
    //   console.error(
    //     "fetchHorizonReportJson failed:",
    //     response.status,
    //     errorData?.error?.code,
    //     errorData?.error?.error,
    //   );
    //   return null;
    // }
    return reportData
    // return await response.json();
  } catch (error) {
    console.error("fetchHorizonReportJson error:", error);
    return null;
  }
}

const Page = async ({
  searchParams,
}: {
  searchParams: ReportSearchParams;
}) => {
  const sessionId = searchParams?.sessionId;
  const useCases = searchParams?.useCases?.split(",") || [];

  const report = await fetchHorizonReport(sessionId, useCases);
  console.log(report);

  return (
    <>
      <section className="page cover" data-screen-label="01 Cover">
        {/* <div className="page-header">
          <Image src="/img/k2k-horizon-logo-dark.svg" alt="K2K" width={60} height={100} />
          <div className="hdr-meta">Threat Intelligence · Confidential</div>
        </div> */}
        <div className="page-body">

          <div className="cover-eyebrow">
            K2K HORIZON · {report?.meta?.domain} · {report?.meta?.country}
          </div>
          <h1>
            External <span className="accent">Threat Intelligence</span>
            <br />
            Review
          </h1>
          <p className="lede">
            Executive security assessment across identity, domain,
            infrastructure, and ATT&amp;CK signals, enriched with
            sector-specific threat intelligence for European energy,
            industrial gases, and mobility operators.
          </p>
          <div className="cover-meta-grid">
            <div className="cmg-cell">
              <div className="cmg-l">Target</div>
              <div className="cmg-v featured flex items-center">
                <Image src={report?.meta?.clientLogoUrl} alt="logo" width={24} height={24} className="rounded-sm mr-2 w-5 h-5" />
                <Link href={`https://${report?.meta?.domain}`} target="_blank">{report?.meta?.domain}</Link>
              </div>
            </div>
            <div className="cmg-cell">
              <div className="cmg-l">Assessment Type</div>
              <div className="cmg-v">{report?.meta?.assessmentType}</div>
            </div>
            <div className="cmg-cell">
              <div className="cmg-l">Generated</div>
              <div className="cmg-v">{new Date(report?.meta?.scanDate).toLocaleDateString()}</div>
            </div>
            <div className="cmg-cell">
              <div className="cmg-l">Classification</div>
              <div className="cmg-v">{report?.meta?.classification}</div>
            </div>
            <div className="cmg-cell">
              <div className="cmg-l">Prepared By</div>
              <div className="cmg-v">{report?.meta?.preparedBy}</div>
            </div>
            <div className="cmg-cell">
              <div className="cmg-l">Engagement</div>
              <div className="cmg-v mono">{report?.meta?.engagementRef}</div>
            </div>
          </div>
          <div className="cover-bottom">
            <div>
              <div className="cm-l">Prepared for</div>
              <div className="cm-v">
                {report?.meta?.preparedFor}
              </div>
            </div>
            <div className="text-right">
              <div className="cm-l">Document reference</div>
              <div
                className="cm-v"
                style={{ fontFamily: '"Manrope", sans-serif', fontSize: 11 }}
              >
                {report?.meta?.documentReference}
              </div>
            </div>
          </div>
        </div>
        {/* <div className="page-footer">
          <div>CONFIDENTIAL · AUTHORISED RECIPIENTS ONLY</div>
          <div>K2K-HZR-WESTFALEN-0428-V1</div>
        </div> */}
      </section>
      {/* ============ PAGE 2 · EXECUTIVE SUMMARY (BOARD ONE-PAGER) ============ */}
      <section className="page" data-screen-label="02 Executive Summary">
        {/* <div className="page-header">
          <img
            src="/img/k2k-horizon-logo-dark.svg"
            className="logo-mini"
            alt="Infosec K2K"
          />
          <div className="hdr-meta">
            Westfalen · 2026.04.28 · Confidential
          </div>
        </div> */}
        <div className="page-body">
          <div className="sec-head">
            <div className="sec-num">
              <strong>00</strong>EXECUTIVE SUMMARY
            </div>
            <div>
              <div className="sec-title">
                Board One-Pager <em>at a glance</em>
              </div>
              <div className="sec-lede">
                A single-page brief for the CISO, CIO, and Vorstand. Every
                claim on this page is sourced from the detailed sections that
                follow.
              </div>
            </div>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1.05fr 1fr",
              gap: 12,
              marginBottom: 14,
            }}
          >
            <div
              className="block"
              style={{
                background: "var(--navy)",
                color: "#fff",
                border: "none",
              }}
            >
              <div
                className="block-l"
                style={{ color: "rgba(255,255,255,0.55)" }}
              >
                HORIZON Index · Baseline Scan
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  gap: 14,
                  marginTop: 6,
                }}
              >
                <div
                  style={{
                    fontSize: 64,
                    fontWeight: 600,
                    color: "var(--cyan)",
                    letterSpacing: "-0.04em",
                    lineHeight: "0.9",
                  }}
                >
                  {report?.horizonIndex?.overallScore}
                </div>
                <div>
                  <div
                    style={{
                      fontSize: 13,
                      color: "#fff",
                      lineHeight: "1.4",
                      fontWeight: 500,
                    }}
                  >
                    Elevated
                  </div>
                  <div
                    style={{
                      fontFamily: '"Manrope",sans-serif',
                      fontSize: 10,
                      color: "rgba(255,255,255,0.6)",
                      letterSpacing: "0.15em",
                      textTransform: "uppercase",
                      marginTop: 2,
                      fontWeight: 500,
                    }}
                  >
                    Band {report?.horizonIndex?.band} / 100
                  </div>
                  <div
                    className="pill"
                    style={{
                      background: "rgba(0,181,226,0.2)",
                      color: "var(--cyan)",
                      marginTop: 8,
                    }}
                  >
                    Initial Access Broker target window
                  </div>
                </div>
              </div>
              <div
                style={{
                  marginTop: 12,
                  paddingTop: 10,
                  borderTop: "1px solid rgba(255,255,255,0.12)",
                  fontSize: 11,
                  color: "rgba(255,255,255,0.78)",
                  lineHeight: "1.55",
                }}
              >
                <strong style={{ color: "#fff" }}>Verdict:</strong> {report?.horizonIndex?.verdict}
              </div>
            </div>
            <div className="block">
              <div className="block-l">▸ Five Layer Decomposition</div>
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  fontSize: 11,
                  marginTop: 6,
                }}
              >
                <tbody>
                  {
                    report?.horizonIndex?.layers?.map((layer: any, index: number) => (
                      <tr style={{ borderBottom: "1px solid var(--border)" }} key={index}>
                        <td style={{ padding: "5px 0" }}>{layer?.name}</td>
                        <td
                          style={{
                            textAlign: "right",
                            fontWeight: 600,
                            color: "var(--ink)",
                          }}
                        >
                          {layer?.score}/100
                        </td>
                        <td style={{ textAlign: "right", width: 80 }}>
                          <span
                            className={`pill 
                            ${layer?.status.toLowerCase() === "critical" ? "text-[--critical] bg-[--crit-bg]"
                                : layer?.status.toLowerCase() === "high" ? "text-[--high] bg-[--high-bg]"
                                  : layer?.status.toLowerCase() === "medium" ? "text-[--medium] bg-[--medium-bg]"
                                    : layer?.status.toLowerCase() === "low" ? "text-[--low] bg-[--low-bg]" : ""}`}>{layer?.status}</span>
                        </td>
                      </tr>
                    ))
                  }

                </tbody>
              </table>
            </div>
          </div>
          <div className="grid grid-cols-4 gap-2" style={{ marginBottom: 14 }}>
            <div className="tile bg-[--critical-bg]">
              <div className="tile-num text-[--critical]">{report?.kpis?.breachedAccounts}</div>
              <div className="tile-label">Breached Accounts</div>
            </div>
            <div className="tile bg-[--high-bg]">
              <div className="tile-num text-[--high]">{report?.kpis?.totalExposures}</div>
              <div className="tile-label">Total Exposures</div>
            </div>
            <div className="tile bg-[--high-bg]">
              <div className="tile-num text-[--high]">{report?.kpis?.lookalikeDomains}</div>
              <div className="tile-label">Lookalike Domains</div>
            </div>
            <div className="tile">
              <div className="tile-num cyan">{report?.kpis?.subdomains}</div>
              <div className="tile-label">Subdomains</div>
            </div>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 12,
              marginBottom: 12,
            }}
          >
            <div className="block">
              <div className="block-l">▸ Top Five Risks</div>
              <ul
                style={{
                  listStyle: "none",
                  padding: 0,
                  marginTop: 6,
                  fontSize: 11,
                  color: "var(--ink-mid)",
                  lineHeight: "1.55",
                }}
              >
                {
                  report?.executiveSummary?.topRisks?.map((risk: any, index: number) => (
                    <li
                      key={index}
                      style={{
                        padding: "4px 0",
                        borderBottom: "1px solid var(--border)",
                      }}
                      key={index}
                    >
                      <strong style={{ color: "var(--ink)" }}>
                        {index + 1}. {risk?.title}
                      </strong>{" "}
                      {risk?.detail}
                    </li>))
                }
              </ul>
            </div>
            <div className="block">
              <div className="block-l">
                ▸ Five Actions for the Next 72 Hours
              </div>
              <ul
                style={{
                  listStyle: "none",
                  padding: 0,
                  marginTop: 6,
                  fontSize: 11,
                  color: "var(--ink-mid)",
                  lineHeight: "1.55",
                }}
              >
                {
                  report?.executiveSummary?.next72hActions?.map((action: any, index: number) => (<li
                    style={{
                      padding: "4px 0",
                      borderBottom: "1px solid var(--border)",
                    }}
                    key={index}
                  >
                    <strong style={{ color: "var(--ink)" }}>
                      {index + 1}. {action?.title?.split(" ")[0]}
                    </strong>{" "}
                    {action?.title?.split(" ").slice(1).join(" ")}
                  </li>))

                }

              </ul>
            </div>
          </div>
          <div
            className="block"
            style={{
              background: "var(--surface)",
              borderLeft: "3px solid var(--cyan)",
            }}
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3,1fr)",
                gap: 14,
                fontSize: 11,
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: '"Manrope",sans-serif',
                    fontSize: 9,
                    letterSpacing: "0.18em",
                    color: "var(--cyan)",
                    textTransform: "uppercase",
                    marginBottom: 3,
                    fontWeight: 500,
                  }}
                >
                  Confidence
                </div>
                <div style={{ color: "var(--ink-mid)", lineHeight: "1.55" }}>
                  {report?.executiveSummary?.narrative?.confidence}
                </div>
              </div>
              <div>
                <div
                  style={{
                    fontFamily: '"Manrope",sans-serif',
                    fontSize: 9,
                    letterSpacing: "0.18em",
                    color: "var(--cyan)",
                    textTransform: "uppercase",
                    marginBottom: 3,
                    fontWeight: 500,
                  }}
                >
                  90-Day Path to B
                </div>
                <div style={{ color: "var(--ink-mid)", lineHeight: "1.55" }}>
                  {report?.executiveSummary?.narrative?.pathToB}
                </div>
              </div>
              <div>
                <div
                  style={{
                    fontFamily: '"Manrope",sans-serif',
                    fontSize: 9,
                    letterSpacing: "0.18em",
                    color: "var(--cyan)",
                    textTransform: "uppercase",
                    marginBottom: 3,
                    fontWeight: 500,
                  }}
                >
                  Sector Match
                </div>
                <div style={{ color: "var(--ink-mid)", lineHeight: "1.55" }}>
                  {report?.executiveSummary?.narrative?.sectorMatch}
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* <div className="page-footer">
          <div>Executive Summary</div>
          <div>02 / 32</div>
        </div> */}
      </section>
      {/* ============ PAGE 3 · TABLE OF CONTENTS ============ */}
      <section className="page" data-screen-label="03 Table of Contents">
        {/* <div className="page-header">
          <img
            src="/img/k2k-horizon-logo-dark.svg"
            className="logo-mini"
            alt="Infosec K2K"
          />
          <div className="hdr-meta">
            Westfalen · 2026.04.28 · Confidential
          </div>
        </div> */}
        <div className="page-body">
          <div className="sec-head">
            <div className="sec-num">
              <strong>00</strong>TABLE OF CONTENTS
            </div>
            <div>
              <div className="sec-title">
                How to Read <em>this Report</em>
              </div>
              <div className="sec-lede">
                Six chapters cover the assessment; eight appendices provide
                the underlying evidence. Every finding ID (F-001 onward)
                traces back to a specific evidence row in the appendices.
              </div>
            </div>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 24,
              marginTop: 8,
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: '"Manrope",sans-serif',
                  fontSize: "9.5px",
                  letterSpacing: "0.18em",
                  color: "var(--cyan-text)",
                  textTransform: "uppercase",
                  marginBottom: 10,
                  fontWeight: 500,
                  borderBottom: "1px solid var(--cyan)",
                  paddingBottom: 6,
                }}
              >
                Main Report
              </div>
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  fontSize: "11.5px",
                }}
              >
                <tbody>
                  <tr>
                    <td style={{ padding: "5px 0", color: "var(--ink-mid)" }}>
                      Cover
                    </td>
                    <td
                      style={{
                        textAlign: "right",
                        fontWeight: 500,
                        color: "var(--ink)",
                      }}
                    >
                      01
                    </td>
                  </tr>
                  <tr>
                    <td style={{ padding: "5px 0", color: "var(--ink)" }}>
                      <strong>Executive Summary</strong>
                    </td>
                    <td
                      style={{
                        textAlign: "right",
                        fontWeight: 500,
                        color: "var(--ink)",
                      }}
                    >
                      02
                    </td>
                  </tr>
                  <tr>
                    <td style={{ padding: "5px 0", color: "var(--ink-mid)" }}>
                      Table of Contents
                    </td>
                    <td
                      style={{
                        textAlign: "right",
                        fontWeight: 500,
                        color: "var(--ink)",
                      }}
                    >
                      03
                    </td>
                  </tr>
                  <tr style={{ borderTop: "1px solid var(--border)" }}>
                    <td style={{ padding: "8px 0 4px", color: "var(--ink)" }}>
                      <strong>1. Executive Briefing</strong>
                    </td>
                    <td
                      style={{
                        textAlign: "right",
                        fontWeight: 500,
                        color: "var(--ink)",
                      }}
                    >
                      04
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        padding: "2px 0 2px 14px",
                        color: "var(--ink-muted)",
                        fontSize: "10.5px",
                      }}
                    >
                      1.1 Business Impact Overview
                    </td>
                    <td
                      style={{
                        textAlign: "right",
                        color: "var(--ink-muted)",
                        fontSize: "10.5px",
                      }}
                    >
                      04
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        padding: "2px 0 2px 14px",
                        color: "var(--ink-muted)",
                        fontSize: "10.5px",
                      }}
                    >
                      1.2 Potential Attack Scenarios
                    </td>
                    <td
                      style={{
                        textAlign: "right",
                        color: "var(--ink-muted)",
                        fontSize: "10.5px",
                      }}
                    >
                      04
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        padding: "2px 0 2px 14px",
                        color: "var(--ink-muted)",
                        fontSize: "10.5px",
                      }}
                    >
                      1.3 Severity Scale (A–F)
                    </td>
                    <td
                      style={{
                        textAlign: "right",
                        color: "var(--ink-muted)",
                        fontSize: "10.5px",
                      }}
                    >
                      04
                    </td>
                  </tr>
                  <tr style={{ borderTop: "1px solid var(--border)" }}>
                    <td style={{ padding: "8px 0 4px", color: "var(--ink)" }}>
                      <strong>2. HORIZON Index</strong>
                    </td>
                    <td
                      style={{
                        textAlign: "right",
                        fontWeight: 500,
                        color: "var(--ink)",
                      }}
                    >
                      05
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        padding: "2px 0 2px 14px",
                        color: "var(--ink-muted)",
                        fontSize: "10.5px",
                      }}
                    >
                      2.1 Five-layer Decomposition
                    </td>
                    <td
                      style={{
                        textAlign: "right",
                        color: "var(--ink-muted)",
                        fontSize: "10.5px",
                      }}
                    >
                      05
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        padding: "2px 0 2px 14px",
                        color: "var(--ink-muted)",
                        fontSize: "10.5px",
                      }}
                    >
                      2.2 HIRR Formula
                    </td>
                    <td
                      style={{
                        textAlign: "right",
                        color: "var(--ink-muted)",
                        fontSize: "10.5px",
                      }}
                    >
                      05
                    </td>
                  </tr>
                  <tr style={{ borderTop: "1px solid var(--border)" }}>
                    <td style={{ padding: "8px 0 4px", color: "var(--ink)" }}>
                      <strong>3. Findings Register (58)</strong>
                    </td>
                    <td
                      style={{
                        textAlign: "right",
                        fontWeight: 500,
                        color: "var(--ink)",
                      }}
                    >
                      06
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        padding: "2px 0 2px 14px",
                        color: "var(--ink-muted)",
                        fontSize: "10.5px",
                      }}
                    >
                      3.1 Credential + Spoofed Domains
                    </td>
                    <td
                      style={{
                        textAlign: "right",
                        color: "var(--ink-muted)",
                        fontSize: "10.5px",
                      }}
                    >
                      06
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        padding: "2px 0 2px 14px",
                        color: "var(--ink-muted)",
                        fontSize: "10.5px",
                      }}
                    >
                      3.2 DNS &amp; Email
                    </td>
                    <td
                      style={{
                        textAlign: "right",
                        color: "var(--ink-muted)",
                        fontSize: "10.5px",
                      }}
                    >
                      07
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        padding: "2px 0 2px 14px",
                        color: "var(--ink-muted)",
                        fontSize: "10.5px",
                      }}
                    >
                      3.3 Infrastructure
                    </td>
                    <td
                      style={{
                        textAlign: "right",
                        color: "var(--ink-muted)",
                        fontSize: "10.5px",
                      }}
                    >
                      08
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        padding: "2px 0 2px 14px",
                        color: "var(--ink-muted)",
                        fontSize: "10.5px",
                      }}
                    >
                      3.4 MITRESight + Compliance
                    </td>
                    <td
                      style={{
                        textAlign: "right",
                        color: "var(--ink-muted)",
                        fontSize: "10.5px",
                      }}
                    >
                      09
                    </td>
                  </tr>
                  <tr style={{ borderTop: "1px solid var(--border)" }}>
                    <td style={{ padding: "8px 0 4px", color: "var(--ink)" }}>
                      <strong>4. Sector Threat Intelligence</strong>
                    </td>
                    <td
                      style={{
                        textAlign: "right",
                        fontWeight: 500,
                        color: "var(--ink)",
                      }}
                    >
                      10
                    </td>
                  </tr>
                  <tr style={{ borderTop: "1px solid var(--border)" }}>
                    <td style={{ padding: "8px 0 4px", color: "var(--ink)" }}>
                      <strong>5. 90-Day Action Roadmap</strong>
                    </td>
                    <td
                      style={{
                        textAlign: "right",
                        fontWeight: 500,
                        color: "var(--ink)",
                      }}
                    >
                      11
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        padding: "2px 0 2px 14px",
                        color: "var(--ink-muted)",
                        fontSize: "10.5px",
                      }}
                    >
                      5.1 Now · 0–72 hours
                    </td>
                    <td
                      style={{
                        textAlign: "right",
                        color: "var(--ink-muted)",
                        fontSize: "10.5px",
                      }}
                    >
                      11
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        padding: "2px 0 2px 14px",
                        color: "var(--ink-muted)",
                        fontSize: "10.5px",
                      }}
                    >
                      5.2 Short-term · 30 days
                    </td>
                    <td
                      style={{
                        textAlign: "right",
                        color: "var(--ink-muted)",
                        fontSize: "10.5px",
                      }}
                    >
                      11
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        padding: "2px 0 2px 14px",
                        color: "var(--ink-muted)",
                        fontSize: "10.5px",
                      }}
                    >
                      5.3 Strategic · 90 days
                    </td>
                    <td
                      style={{
                        textAlign: "right",
                        color: "var(--ink-muted)",
                        fontSize: "10.5px",
                      }}
                    >
                      11
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div>
              <div
                style={{
                  fontFamily: '"Manrope",sans-serif',
                  fontSize: "9.5px",
                  letterSpacing: "0.18em",
                  color: "var(--cyan-text)",
                  textTransform: "uppercase",
                  marginBottom: 10,
                  fontWeight: 500,
                  borderBottom: "1px solid var(--cyan)",
                  paddingBottom: 6,
                }}
              >
                Appendices
              </div>
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  fontSize: "11.5px",
                }}
              >
                <tbody>
                  <tr>
                    <td style={{ padding: "5px 0", color: "var(--ink-mid)" }}>
                      Technical Appendices Divider
                    </td>
                    <td
                      style={{
                        textAlign: "right",
                        fontWeight: 500,
                        color: "var(--ink)",
                      }}
                    >
                      12
                    </td>
                  </tr>
                  <tr style={{ borderTop: "1px solid var(--border)" }}>
                    <td style={{ padding: "8px 0 4px", color: "var(--ink)" }}>
                      <strong>A. HORIZON Sub-Factor Rubric</strong>
                    </td>
                    <td
                      style={{
                        textAlign: "right",
                        fontWeight: 500,
                        color: "var(--ink)",
                      }}
                    >
                      13
                    </td>
                  </tr>
                  <tr style={{ borderTop: "1px solid var(--border)" }}>
                    <td style={{ padding: "8px 0 4px", color: "var(--ink)" }}>
                      <strong>B. Credential Exposure</strong>
                    </td>
                    <td
                      style={{
                        textAlign: "right",
                        fontWeight: 500,
                        color: "var(--ink)",
                      }}
                    >
                      14
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        padding: "2px 0 2px 14px",
                        color: "var(--ink-muted)",
                        fontSize: "10.5px",
                      }}
                    >
                      B.1 Exposed Accounts (17)
                    </td>
                    <td
                      style={{
                        textAlign: "right",
                        color: "var(--ink-muted)",
                        fontSize: "10.5px",
                      }}
                    >
                      14
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        padding: "2px 0 2px 14px",
                        color: "var(--ink-muted)",
                        fontSize: "10.5px",
                      }}
                    >
                      B.2 Accounts with Passwords (11)
                    </td>
                    <td
                      style={{
                        textAlign: "right",
                        color: "var(--ink-muted)",
                        fontSize: "10.5px",
                      }}
                    >
                      15
                    </td>
                  </tr>
                  <tr style={{ borderTop: "1px solid var(--border)" }}>
                    <td style={{ padding: "8px 0 4px", color: "var(--ink)" }}>
                      <strong>C. Domain Intelligence</strong>
                    </td>
                    <td
                      style={{
                        textAlign: "right",
                        fontWeight: 500,
                        color: "var(--ink)",
                      }}
                    >
                      16
                    </td>
                  </tr>
                  <tr style={{ borderTop: "1px solid var(--border)" }}>
                    <td style={{ padding: "8px 0 4px", color: "var(--ink)" }}>
                      <strong>D. Infrastructure Evidence</strong>
                    </td>
                    <td
                      style={{
                        textAlign: "right",
                        fontWeight: 500,
                        color: "var(--ink)",
                      }}
                    >
                      17
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        padding: "2px 0 2px 14px",
                        color: "var(--ink-muted)",
                        fontSize: "10.5px",
                      }}
                    >
                      D.1 Subdomain Register 1/3
                    </td>
                    <td
                      style={{
                        textAlign: "right",
                        color: "var(--ink-muted)",
                        fontSize: "10.5px",
                      }}
                    >
                      18
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        padding: "2px 0 2px 14px",
                        color: "var(--ink-muted)",
                        fontSize: "10.5px",
                      }}
                    >
                      D.2 Subdomain Register 2/3
                    </td>
                    <td
                      style={{
                        textAlign: "right",
                        color: "var(--ink-muted)",
                        fontSize: "10.5px",
                      }}
                    >
                      19
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        padding: "2px 0 2px 14px",
                        color: "var(--ink-muted)",
                        fontSize: "10.5px",
                      }}
                    >
                      D.3 Subdomain Register 3/3
                    </td>
                    <td
                      style={{
                        textAlign: "right",
                        color: "var(--ink-muted)",
                        fontSize: "10.5px",
                      }}
                    >
                      20
                    </td>
                  </tr>
                  <tr style={{ borderTop: "1px solid var(--border)" }}>
                    <td style={{ padding: "8px 0 4px", color: "var(--ink)" }}>
                      <strong>E. DNS Security Audit</strong>
                    </td>
                    <td
                      style={{
                        textAlign: "right",
                        fontWeight: 500,
                        color: "var(--ink)",
                      }}
                    >
                      21
                    </td>
                  </tr>
                  <tr style={{ borderTop: "1px solid var(--border)" }}>
                    <td style={{ padding: "8px 0 4px", color: "var(--ink)" }}>
                      <strong>F. MITRESight (ATT&amp;CK / D3FEND)</strong>
                    </td>
                    <td
                      style={{
                        textAlign: "right",
                        fontWeight: 500,
                        color: "var(--ink)",
                      }}
                    >
                      22
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{
                        padding: "2px 0 2px 14px",
                        color: "var(--ink-muted)",
                        fontSize: "10.5px",
                      }}
                    >
                      F.3–F.5 Compliance Mapping
                    </td>
                    <td
                      style={{
                        textAlign: "right",
                        color: "var(--ink-muted)",
                        fontSize: "10.5px",
                      }}
                    >
                      23
                    </td>
                  </tr>
                  <tr style={{ borderTop: "1px solid var(--border)" }}>
                    <td style={{ padding: "8px 0 4px", color: "var(--ink)" }}>
                      <strong>G. Defensive Coverage Map (D3FEND)</strong>
                    </td>
                    <td
                      style={{
                        textAlign: "right",
                        fontWeight: 500,
                        color: "var(--ink)",
                      }}
                    >
                      24
                    </td>
                  </tr>
                  <tr style={{ borderTop: "1px solid var(--border)" }}>
                    <td style={{ padding: "8px 0 4px", color: "var(--ink)" }}>
                      <strong>H. Credential Exposure Timeline</strong>
                    </td>
                    <td
                      style={{
                        textAlign: "right",
                        fontWeight: 500,
                        color: "var(--ink)",
                      }}
                    >
                      25
                    </td>
                  </tr>
                  <tr style={{ borderTop: "1px solid var(--border)" }}>
                    <td style={{ padding: "8px 0 4px", color: "var(--ink)" }}>
                      <strong>I. Brand &amp; Identity Footprint</strong>
                    </td>
                    <td
                      style={{
                        textAlign: "right",
                        fontWeight: 500,
                        color: "var(--ink)",
                      }}
                    >
                      26
                    </td>
                  </tr>
                  <tr style={{ borderTop: "1px solid var(--border)" }}>
                    <td style={{ padding: "8px 0 4px", color: "var(--ink)" }}>
                      <strong>J. Source Confidence &amp; Coverage</strong>
                    </td>
                    <td
                      style={{
                        textAlign: "right",
                        fontWeight: 500,
                        color: "var(--ink)",
                      }}
                    >
                      27
                    </td>
                  </tr>
                  <tr style={{ borderTop: "1px solid var(--border)" }}>
                    <td style={{ padding: "8px 0 4px", color: "var(--ink)" }}>
                      <strong>K. Indicators of Compromise (IOC)</strong>
                    </td>
                    <td
                      style={{
                        textAlign: "right",
                        fontWeight: 500,
                        color: "var(--ink)",
                      }}
                    >
                      28
                    </td>
                  </tr>
                  <tr style={{ borderTop: "1px solid var(--border)" }}>
                    <td style={{ padding: "8px 0 4px", color: "var(--ink)" }}>
                      <strong>L. Glossary &amp; Acronyms</strong>
                    </td>
                    <td
                      style={{
                        textAlign: "right",
                        fontWeight: 500,
                        color: "var(--ink)",
                      }}
                    >
                      29
                    </td>
                  </tr>
                  <tr style={{ borderTop: "1px solid var(--border)" }}>
                    <td style={{ padding: "8px 0 4px", color: "var(--ink)" }}>
                      <strong>M. Methodology &amp; Limits</strong>
                    </td>
                    <td
                      style={{
                        textAlign: "right",
                        fontWeight: 500,
                        color: "var(--ink)",
                      }}
                    >
                      30
                    </td>
                  </tr>
                  <tr style={{ borderTop: "1px solid var(--border)" }}>
                    <td style={{ padding: "8px 0 4px", color: "var(--ink)" }}>
                      <strong>Legal Notices &amp; Use Restrictions</strong>
                    </td>
                    <td
                      style={{
                        textAlign: "right",
                        fontWeight: 500,
                        color: "var(--ink)",
                      }}
                    >
                      31
                    </td>
                  </tr>
                  <tr style={{ borderTop: "1px solid var(--border)" }}>
                    <td style={{ padding: "8px 0 4px", color: "var(--ink)" }}>
                      <strong>Contact &amp; Support</strong>
                    </td>
                    <td
                      style={{
                        textAlign: "right",
                        fontWeight: 500,
                        color: "var(--ink)",
                      }}
                    >
                      32
                    </td>
                  </tr>
                </tbody>
              </table>
              <div
                style={{
                  marginTop: 14,
                  padding: "10px 12px",
                  background: "var(--surface)",
                  borderLeft: "3px solid var(--cyan)",
                  fontSize: "10.5px",
                  color: "var(--ink-mid)",
                  lineHeight: "1.55",
                  borderRadius: "0 4px 4px 0",
                }}
              >
                <strong style={{ color: "var(--ink)" }}>Audit trail.</strong>{" "}
                Every HORIZON layer score and every finding ID can be traced
                to a sub-factor evidence row in Appendix A or to a raw record
                in Appendices B–F. If a number does not match the stated
                observation, the discrepancy is reviewable rather than hidden.
              </div>
            </div>
          </div>
        </div>
        {/* <div className="page-footer">
          <div>Table of Contents</div>
          <div>03 / 32</div>
        </div> */}
      </section>
      {/* ============ PAGE 2 · EXECUTIVE BRIEFING ============ */}
      <section className="page" data-screen-label="02 Executive Briefing">
        {/* <div className="page-header">
          <img
            src="/img/k2k-horizon-logo-dark.svg"
            className="logo-mini"
            alt="Infosec K2K"
          />
          <div className="hdr-meta">Westfalen · 2026.04.28</div>
        </div> */}
        <div className="page-body">
          <div className="sec-head">
            <div className="sec-num">
              <strong>01</strong>EXECUTIVE BRIEFING
            </div>
            <div>
              <div className="sec-title">
                Business Impact <em>Overview</em>
              </div>
              <div className="sec-lede">
                What the gathered intelligence means for westfalen.com, and
                the most plausible ways an attacker could turn it into harm.
              </div>
            </div>
          </div>
          <div className="verdict">
            <div className="verdict-l">▸ Insight</div>
            <div className="verdict-t">
              <strong>Public exposure is the dominant signal.</strong> Passive
              collection alone provides sufficient context to plan a targeted
              intrusion. Operability is elevated: internet-reachable services
              make the environment usable as-is. Bottom line:{" "}
              <strong>exposure outpaces controls.</strong> Immediate
              containment work is warranted.
            </div>
          </div>
          <div className="tile-grid col-4">
            <div className="tile semantic-poor">
              <div className="tile-num poor">{report?.kpis?.breachedAccounts}</div>
              <div className="tile-label">Breached Accounts</div>
            </div>
            <div className="tile semantic-med">
              <div className="tile-num med">{report?.kpis?.totalExposures}</div>
              <div className="tile-label">Total Exposures</div>
            </div>
            <div className="tile semantic-med">
              <div className="tile-num med">{report?.kpis?.lookalikeDomains}</div>
              <div className="tile-label">Lookalike Domains</div>
            </div>
            <div className="tile">
              <div className="tile-num cyan">{report?.kpis?.subdomains}</div>
              <div className="tile-label">Subdomains</div>
            </div>
          </div>
          <div className="subhead">▸ 1.2 Potential Attack Scenarios</div>
          <div className="scn-stack">
            {
              report?.executiveBriefing?.scenarios?.map((scenario: any, index: number) => (
                <div key={index} className={`scn-card ${scenario?.severity.toLowerCase() === "critical" ? "crit" : scenario?.severity.toLowerCase() === "high" ? "high" : scenario?.severity.toLowerCase() === "medium" ? "med" : "low"}`}>
                  <div className="scn-head">
                    <span
                      className={`pill 
                    ${scenario?.severity.toLowerCase() === "critical" ? "text-[--critical] bg-[--crit-bg]"
                          : scenario?.severity.toLowerCase() === "high" ? "text-[--high] bg-[--high-bg]"
                            : scenario?.severity.toLowerCase() === "medium" ? "text-[--medium] bg-[--medium-bg]"
                              : "text-[--low] bg-[--low-bg]"}`}>{scenario?.severity}</span>
                    <span className="scn-title">
                      {scenario?.title}
                    </span>
                    <span className="scn-refs">{scenario?.findingRefs?.join(" · ")}</span>
                  </div>
                  <div className="scn-body">
                    {scenario?.narrative}
                    <strong>Average loss: {scenario?.impactRange?.low} - {scenario?.impactRange?.high} {scenario?.impactRange?.currency}</strong>
                  </div>
                </div>
              ))
            }


          </div>
          <div className="subhead">
            ▸ Severity &amp; Performance Scale · How to read every grade in
            this report
          </div>
          <div className="grid grid-cols-6 gap-1">
            {
              report?.executiveBriefing?.scoringScale?.map((scale: any, index: number) => (
                <div key={index} className={`sev sev-${scale?.grade?.toLowerCase()}`}>
                  <div className="sev-letter">{scale?.grade}</div>
                  <div className="sev-name">{scale?.label}</div>
                  <div className="sev-def">{scale?.definition}</div>
                  <div className="sev-foot"><span className="sev-band">{scale?.band}</span></div>
                </div>
              ))
            }

          </div>
        </div>
        {/* <div className="page-footer">
          <div>1 · Executive Briefing</div>
          <div>04 / 32</div>
        </div> */}
      </section>
      {/* ============ PAGE 3 · EXECUTIVE VERDICT &amp; HORIZON INDEX ============ */}
      <section className="page" data-screen-label="03 HORIZON Index">
        {/* <div className="page-header">
          <img
            src="/img/k2k-horizon-logo-dark.svg"
            className="logo-mini"
            alt="Infosec K2K"
          />
          <div className="hdr-meta">Westfalen · 2026.04.28</div>
        </div> */}
        <div className="page-body">
          <div className="sec-head">
            <div className="sec-num">
              <strong>02</strong>EXECUTIVE VERDICT &amp; HORIZON INDEX
            </div>
            <div>
              <div className="sec-title">
                A scanner sees items. We see <em>chains</em>.
              </div>
              <div className="sec-lede">
                Five-layer decomposable model. Every number is auditable from
                the sub-factor evidence rows. Full rubric in Appendix A.
              </div>
            </div>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1.1fr 1fr",
              gap: 10,
              marginBottom: 12,
            }}
          >
            <div
              className="block"
              style={{
                background: "var(--navy)",
                color: "var(--white)",
                border: "none",
              }}
            >
              <div
                className="block-l"
                style={{ color: "rgba(255,255,255,0.55)" }}
              >
                HORIZON Index
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  gap: 14,
                  marginTop: 6,
                }}
              >
                <div
                  style={{
                    fontSize: 72,
                    fontWeight: 600,
                    color: "var(--cyan)",
                    letterSpacing: "-0.04em",
                    lineHeight: "0.9",
                  }}
                >
                  {report?.horizonIndex?.overallScore}
                </div>
                <div>
                  <div
                    style={{
                      fontSize: 13,
                      color: "var(--white)",
                      lineHeight: "1.4",
                      fontWeight: 500,
                    }}
                  >
                    Elevated
                  </div>
                  <div
                    style={{
                      fontFamily: '"Manrope", sans-serif',
                      fontSize: 10,
                      color: "rgba(255,255,255,0.6)",
                      letterSpacing: "0.15em",
                      textTransform: "uppercase",
                      marginTop: 2,
                    }}
                  >
                    Band {report?.horizonIndex?.band} / 100
                  </div>
                  <div
                    className="pill"
                    style={{
                      background: "rgba(0,181,226,0.2)",
                      color: "var(--cyan)",
                      marginTop: 8,
                    }}
                  >
                    Baseline · First scan
                  </div>
                </div>
              </div>
              <div
                style={{
                  marginTop: 12,
                  paddingTop: 10,
                  borderTop: "1px solid rgba(255,255,255,0.12)",
                  fontSize: 11,
                  color: "rgba(255,255,255,0.78)",
                  lineHeight: "1.55",
                }}
              >
                <strong style={{ color: "#fff" }}>Verdict:</strong> {report?.horizonIndex?.verdict}
              </div>
            </div>
            <div className="block" style={{ border: "2px solid var(--critical)" }}
            >
              <div className="block-l">
                Four of five layers score High or Critical (Pending)
              </div>
              <p
                style={{
                  fontSize: 11,
                  color: "var(--ink-mid)",
                  lineHeight: "1.6",
                }}
              >
                Harvestable (100) and Operable (90) are at or near maximum.
                Only Reproducible (50) is moderate: 4 lookalike domains
                registered, 0 confirmed phishing pages. This profile places
                Westfalen in the{" "}
                <strong style={{ color: "var(--ink)" }}>
                  initial-access broker target window
                </strong>{" "}
                for campaigns active in the German energy sector.
              </p>
              <div
                style={{
                  marginTop: 10,
                  paddingTop: 10,
                  borderTop: "1px solid var(--border)",
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 8,
                  fontSize: "10.5px",
                }}
              >
                <div>
                  <span className="pill crit">Critical</span>{" "}
                  <span style={{ color: "var(--ink-mid)", marginLeft: 4 }}>
                    2 layers
                  </span>
                </div>
                <div>
                  <span className="pill high">High</span>{" "}
                  <span style={{ color: "var(--ink-mid)", marginLeft: 4 }}>
                    2 layers
                  </span>
                </div>
                <div>
                  <span className="pill med">Moderate</span>{" "}
                  <span style={{ color: "var(--ink-mid)", marginLeft: 4 }}>
                    1 layer
                  </span>
                </div>
                <div>
                  <span className="pill low">Low</span>{" "}
                  <span style={{ color: "var(--ink-mid)", marginLeft: 4 }}>
                    0 layers
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="horizon-grid">
            {
              report?.horizonIndex?.layers?.map((layer: any, index: number) => (
                <div key={index} className="h-cell">
                  <h2 className="h-letter">{layer?.code}</h2>
                  <p className="h-word">{layer?.name}</p>
                  <p className="h-desc">
                    {layer?.whatItMeasures}
                  </p>
                  <p className="h-score">
                    <span className="n crit">{layer?.score}</span>
                    <span className="l">{layer?.status}</span>
                  </p>
                </div>))
            }

          </div>
          <table className="tbl">
            <thead>
              <tr>
                <th style={{ width: "18%" }}>Layer</th>
                <th>What it measures</th>
                <th style={{ width: "12%" }}>Score</th>
                <th style={{ width: "14%" }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {
                report?.horizonIndex?.layers?.map((layer: any, index: number) => (
                  <tr key={index}>
                    <td>{layer?.name}</td>
                    <td>{layer?.whatItMeasures}</td>
                    <td>{layer?.score} / 100</td>
                    <td><span className={`pill ${layer?.status.toLowerCase() === "critical" ? "text-[--critical] bg-[--crit-bg]"
                      : layer?.status.toLowerCase() === "high" ? "text-[--high] bg-[--high-bg]"
                        : layer?.status.toLowerCase() === "medium" ? "text-[--medium] bg-[--medium-bg]"
                          : "text-[--low] bg-[--low-bg]"}`}>{layer?.status}</span></td>
                  </tr>
                ))
              }

            </tbody>
          </table>
        </div>
        {/* <div className="page-footer">
          <div>2 · Executive Verdict &amp; HORIZON Index</div>
          <div>05 / 32</div>
        </div> */}
      </section>
      {/* ============ PAGE 4 · FINDINGS REGISTER (Credential + Spoofed) ============ */}
      <section className="page" data-screen-label="04 Findings Register I">
        {/* <div className="page-header">
          <img
            src="/img/k2k-horizon-logo-dark.svg"
            className="logo-mini"
            alt="Infosec K2K"
          />
          <div className="hdr-meta">Westfalen · 2026.04.28</div>
        </div> */}
        <div className="page-body">
          <div className="sec-head">
            <div className="sec-num">
              <strong>03</strong>MASTER FINDING REGISTER
            </div>
            <div>
              <div className="sec-title">
                Complete Finding Register: <em>58 Findings</em>
              </div>
              <div className="sec-lede">
                Every discrete finding from the assessment, numbered F-001
                through F-058, grouped by domain and ranked by
                HORIZON-weighted attack-chain proximity within each group.
                Cross-referenced to Appendix evidence.
              </div>
            </div>
          </div>
          {
            report?.findingsRegister?.credentialExposure?.length > 0 && (
              <>
                <div className="fr-group-head">
                  <div className="fr-group-title">3.1 Credential Exposure</div>
                  <div className="fr-group-count">{report?.findingsRegister?.credentialExposure?.length} findings · F-001 → F-{report?.findingsRegister?.credentialExposure?.length}</div>
                </div>
                <table className="fr-tbl">
                  <thead>
                    <tr>
                      <th style={{ width: 42 }}>#</th>
                      <th style={{ width: 75 }}>Severity</th>
                      <th>Finding</th>
                      <th style={{ width: 60 }}>Layer</th>
                      <th style={{ width: 55 }}>Admiralty</th>
                      <th style={{ width: 38 }}>Tier</th>
                    </tr>
                  </thead>
                  <tbody>
                    {
                      report?.findingsRegister?.credentialExposure?.map((finding: any, index: number) => (
                        <tr key={index}>
                          <td className="fr-id">{finding?.id}</td>
                          <td><span className={`pill ${finding?.severity.toLowerCase() === "critical" ? "text-[--critical] bg-[--crit-bg]"
                            : finding?.severity.toLowerCase() === "high" ? "text-[--high] bg-[--high-bg]"
                              : finding?.severity.toLowerCase() === "medium" ? "text-[--medium] bg-[--medium-bg]"
                                : "text-[--low] bg-[--low-bg]"}`}>{finding?.severity}</span></td>
                          <td className="fr-find">
                            <strong>{finding?.title}. </strong>
                            {finding?.description}</td>
                          <td className="fr-layer">{finding?.layer?.join(" + ")}</td>
                          <td className="fr-adm">{finding?.admiralty}</td>
                          <td className="fr-tier">{finding?.tier}</td>
                        </tr>
                      ))
                    }
                  </tbody>
                </table>
              </>
            )
          }
          {
            report?.findingsRegister?.spoofedDomainsSentiment?.length > 0 && (
              <>
                <div className="fr-group-head">
                  <div className="fr-group-title">3.2 Spoofed Domains &amp; Sentiment</div>
                  <div className="fr-group-count">
                    {report?.findingsRegister?.spoofedDomainsSentiment?.length} findings · F-{report?.findingsRegister?.credentialExposure.length + 1} → F-{report?.findingsRegister?.credentialExposure.length + report?.findingsRegister?.spoofedDomainsSentiment?.length}</div>
                </div>
                <table className="fr-tbl">
                  <thead>
                    <tr>
                      <th style={{ width: 42 }}>#</th>
                      <th style={{ width: 75 }}>Severity</th>
                      <th>Finding</th>
                      <th style={{ width: 60 }}>Layer</th>
                      <th style={{ width: 55 }}>Admiralty</th>
                      <th style={{ width: 38 }}>Tier</th>
                    </tr>
                  </thead>
                  <tbody>
                    {
                      report?.findingsRegister?.spoofedDomainsSentiment?.map((finding: any, index: number) => (
                        <tr key={index}>
                          <td className="fr-id">{finding?.id}</td>
                          <td><span className={`pill ${finding?.severity.toLowerCase() === "critical" ? "text-[--critical] bg-[--crit-bg]"
                            : finding?.severity.toLowerCase() === "high" ? "text-[--high] bg-[--high-bg]"
                              : finding?.severity.toLowerCase() === "medium" ? "text-[--medium] bg-[--medium-bg]"
                                : "text-[--low] bg-[--low-bg]"}`}>{finding?.severity}</span></td>
                          <td className="fr-find">
                            <strong>{finding?.title}. </strong>
                            {finding?.description}</td>
                          <td className="fr-layer">{finding?.layer?.join(" + ")}</td>
                          <td className="fr-adm">{finding?.admiralty}</td>
                          <td className="fr-tier">{finding?.tier}</td>
                        </tr>
                      ))
                    }
                  </tbody>
                </table>
              </>
            )
          }
          {
            report?.findingsRegister?.dnsEmailSecurity?.length > 0 && (
              <>
                <div className="fr-group-head">
                  <div className="fr-group-title">3.3 DNS &amp; Email Security</div>
                  <div className="fr-group-count">
                    {report?.findingsRegister?.dnsEmailSecurity?.length} findings · F-{report?.findingsRegister?.credentialExposure.length + report?.findingsRegister?.spoofedDomainsSentiment?.length + 1} → F-{report?.findingsRegister?.credentialExposure.length + report?.findingsRegister?.spoofedDomainsSentiment?.length + report?.findingsRegister?.dnsEmailSecurity?.length}</div>
                </div>
                <table className="fr-tbl">
                  <thead>
                    <tr>
                      <th style={{ width: 42 }}>#</th>
                      <th style={{ width: 75 }}>Severity</th>
                      <th>Finding</th>
                      <th style={{ width: 60 }}>Layer</th>
                      <th style={{ width: 55 }}>Admiralty</th>
                      <th style={{ width: 38 }}>Tier</th>
                    </tr>
                  </thead>
                  <tbody>
                    {
                      report?.findingsRegister?.dnsEmailSecurity?.map((finding: any, index: number) => (
                        <tr key={index}>
                          <td className="fr-id">{finding?.id}</td>
                          <td><span className={`pill ${finding?.severity.toLowerCase() === "critical" ? "text-[--critical] bg-[--crit-bg]"
                            : finding?.severity.toLowerCase() === "high" ? "text-[--high] bg-[--high-bg]"
                              : finding?.severity.toLowerCase() === "medium" ? "text-[--medium] bg-[--medium-bg]"
                                : "text-[--low] bg-[--low-bg]"}`}>{finding?.severity}</span></td>
                          <td className="fr-find">
                            <strong>{finding?.title}. </strong>
                            {finding?.description}</td>
                          <td className="fr-layer">{finding?.layer?.join(" + ")}</td>
                          <td className="fr-adm">{finding?.admiralty}</td>
                          <td className="fr-tier">{finding?.tier}</td>
                        </tr>
                      ))
                    }
                  </tbody>
                </table>
              </>
            )
          }
          {
            report?.findingsRegister?.infrastructure?.length > 0 && (
              <>
                <div className="fr-group-head">
                  <div className="fr-group-title">3.4 Infrastructure</div>
                  <div className="fr-group-count">
                    {report?.findingsRegister?.infrastructure?.length} findings · F-{report?.findingsRegister?.credentialExposure.length + report?.findingsRegister?.spoofedDomainsSentiment?.length + report?.findingsRegister?.dnsEmailSecurity?.length + 1} → F-{report?.findingsRegister?.credentialExposure.length + report?.findingsRegister?.spoofedDomainsSentiment?.length + report?.findingsRegister?.dnsEmailSecurity?.length + report?.findingsRegister?.infrastructure?.length}</div>
                </div>
                <table className="fr-tbl">
                  <thead>
                    <tr>
                      <th style={{ width: 42 }}>#</th>
                      <th style={{ width: 75 }}>Severity</th>
                      <th>Finding</th>
                      <th style={{ width: 60 }}>Layer</th>
                      <th style={{ width: 55 }}>Admiralty</th>
                      <th style={{ width: 38 }}>Tier</th>
                    </tr>
                  </thead>
                  <tbody>
                    {
                      report?.findingsRegister?.infrastructure?.map((finding: any, index: number) => (
                        <tr key={index}>
                          <td className="fr-id">{finding?.id}</td>
                          <td><span className={`pill ${finding?.severity.toLowerCase() === "critical" ? "text-[--critical] bg-[--crit-bg]"
                            : finding?.severity.toLowerCase() === "high" ? "text-[--high] bg-[--high-bg]"
                              : finding?.severity.toLowerCase() === "medium" ? "text-[--medium] bg-[--medium-bg]"
                                : "text-[--low] bg-[--low-bg]"}`}>{finding?.severity}</span></td>
                          <td className="fr-find">
                            <strong>{finding?.title}. </strong>
                            {finding?.description}</td>
                          <td className="fr-layer">{finding?.layer?.join(" + ")}</td>
                          <td className="fr-adm">{finding?.admiralty}</td>
                          <td className="fr-tier">{finding?.tier}</td>
                        </tr>
                      ))
                    }
                  </tbody>
                </table>
              </>
            )
          }
          {
            report?.findingsRegister?.mitreSightAttack?.length > 0 && (
              <>
                <div className="fr-group-head">
                  <div className="fr-group-title">3.5 MITRESight ATT&CK</div>
                  <div className="fr-group-count">
                    {report?.findingsRegister?.mitreSightAttack?.length} findings · F-{report?.findingsRegister?.credentialExposure.length + report?.findingsRegister?.spoofedDomainsSentiment?.length + report?.findingsRegister?.dnsEmailSecurity?.length + report?.findingsRegister?.infrastructure?.length + 1} → F-{report?.findingsRegister?.credentialExposure.length + report?.findingsRegister?.spoofedDomainsSentiment?.length + report?.findingsRegister?.dnsEmailSecurity?.length + report?.findingsRegister?.infrastructure?.length + report?.findingsRegister?.mitreSightAttack?.length}</div>
                </div>
                <table className="fr-tbl">
                  <thead>
                    <tr>
                      <th style={{ width: 42 }}>#</th>
                      <th style={{ width: 75 }}>Severity</th>
                      <th>Finding</th>
                      <th style={{ width: 60 }}>Layer</th>
                      <th style={{ width: 55 }}>Admiralty</th>
                      <th style={{ width: 38 }}>Tier</th>
                    </tr>
                  </thead>
                  <tbody>
                    {
                      report?.findingsRegister?.mitreSightAttack?.map((finding: any, index: number) => (
                        <tr key={index}>
                          <td className="fr-id">{finding?.id}</td>
                          <td><span className={`pill ${finding?.severity.toLowerCase() === "critical" ? "text-[--critical] bg-[--crit-bg]"
                            : finding?.severity.toLowerCase() === "high" ? "text-[--high] bg-[--high-bg]"
                              : finding?.severity.toLowerCase() === "medium" ? "text-[--medium] bg-[--medium-bg]"
                                : "text-[--low] bg-[--low-bg]"}`}>{finding?.severity}</span></td>
                          <td className="fr-find">
                            <strong>{finding?.title}. </strong>
                            {finding?.description}</td>
                          <td className="fr-layer">{finding?.layer?.join(" + ")}</td>
                          <td className="fr-adm">{finding?.admiralty}</td>
                          <td className="fr-tier">{finding?.tier}</td>
                        </tr>
                      ))
                    }
                  </tbody>
                </table>
              </>
            )
          }
          {
            report?.findingsRegister?.complianceAndReputation?.length > 0 && (
              <>
                <div className="fr-group-head">
                  <div className="fr-group-title">3.6 Compliance &amp; Reputation</div>
                  <div className="fr-group-count">
                    {report?.findingsRegister?.complianceAndReputation?.length} findings · F-{report?.findingsRegister?.credentialExposure.length + report?.findingsRegister?.spoofedDomainsSentiment?.length + report?.findingsRegister?.dnsEmailSecurity?.length + report?.findingsRegister?.infrastructure?.length + report?.findingsRegister?.mitreSightAttack?.length + 1} → F-{report?.findingsRegister?.credentialExposure.length + report?.findingsRegister?.spoofedDomainsSentiment?.length + report?.findingsRegister?.dnsEmailSecurity?.length + report?.findingsRegister?.infrastructure?.length + report?.findingsRegister?.mitreSightAttack?.length + report?.findingsRegister?.complianceAndReputation?.length}</div>
                </div>
                <table className="fr-tbl">
                  <thead>
                    <tr>
                      <th style={{ width: 42 }}>#</th>
                      <th style={{ width: 75 }}>Severity</th>
                      <th>Finding</th>
                      <th style={{ width: 60 }}>Layer</th>
                      <th style={{ width: 55 }}>Admiralty</th>
                      <th style={{ width: 38 }}>Tier</th>
                    </tr>
                  </thead>
                  <tbody>
                    {
                      report?.findingsRegister?.complianceAndReputation?.map((finding: any, index: number) => (
                        <tr key={index}>
                          <td className="fr-id">{finding?.id}</td>
                          <td><span className={`pill ${finding?.severity.toLowerCase() === "critical" ? "text-[--critical] bg-[--crit-bg]"
                            : finding?.severity.toLowerCase() === "high" ? "text-[--high] bg-[--high-bg]"
                              : finding?.severity.toLowerCase() === "medium" ? "text-[--medium] bg-[--medium-bg]"
                                : "text-[--low] bg-[--low-bg]"}`}>{finding?.severity}</span></td>
                          <td className="fr-find">
                            <strong>{finding?.title}. </strong>
                            {finding?.description}</td>
                          <td className="fr-layer">{finding?.layer?.join(" + ")}</td>
                          <td className="fr-adm">{finding?.admiralty}</td>
                          <td className="fr-tier">{finding?.tier}</td>
                        </tr>
                      ))
                    }
                  </tbody>
                </table>
              </>
            )
          }


        </div>
        {/* <div className="page-footer">
          <div>3 · Master Finding Register</div>
          <div>06 / 32</div>
        </div> */}
      </section>

      {/* ============ PAGE 8 · SECTOR THREAT INTELLIGENCE ============ */}
      <section className="page" data-screen-label="08 Sector Intelligence">
        {/* <div className="page-header">
          <img
            src="/img/k2k-horizon-logo-dark.svg"
            className="logo-mini"
            alt="Infosec K2K"
          />
          <div className="hdr-meta">Westfalen · 2026.04.28</div>
        </div> */}
        <div className="page-body">
          <div className="sec-head">
            <div className="sec-num">
              <strong>04</strong>SECTOR THREAT INTELLIGENCE
            </div>
            <div>
              <div className="sec-title">
                Active Campaigns Targeting <em>Westfalen's Sector Profile</em>
              </div>
              <div className="sec-lede">
                Each card maps to specific findings above. These are observed
                campaigns, not theoretical risks, drawn from BKA, BSI, ENISA,
                and partner reporting on European energy, industrial gas, and
                mobility operators.
              </div>
            </div>
          </div>
          <div className="peer-grid">
            {
              report?.sectorIntelligence?.campaigns?.map((campaign: any, index: number) => (
                <div className={`py-2 px-4 border-l-2 rounded-md
                ${campaign?.severity.toLowerCase() === "critical" ? "border-l-[var(--critical)]"
                    : campaign?.severity.toLowerCase() === "high" ? "border-l-[var(--high)]"
                      : campaign?.severity.toLowerCase() === "medium" ? "border-l-[var(--medium)]" : "border-l-[var(--table-border)]"
                  }`}
                  key={index}
                >
                  <div className="peer-tag">
                    <span className="peer-tag-l">{campaign?.category}</span>
                    <span className={`pill 
                      ${campaign?.severity.toLowerCase() === "critical" ? "text-[--critical] bg-[--crit-bg]"
                        : campaign?.severity.toLowerCase() === "high" ? "text-[--high] bg-[--high-bg]"
                          : campaign?.severity.toLowerCase() === "medium" ? "text-[--medium] bg-[--medium-bg]"
                            : "text-[--low] bg-[--low-bg]"}`}>{campaign?.severity}</span>
                  </div>
                  <div className="peer-title">
                    {campaign?.title}
                  </div>
                  <div className="peer-desc">
                    {campaign?.description}
                  </div>
                  <div className="peer-foot">
                    <span>
                      Maps to <strong>{campaign?.mappedFindingIds?.join(" · ")}</strong>
                    </span>
                    <span>
                      {campaign?.impactMetricLabel}: <strong>{campaign?.impactMetricValue}</strong>
                    </span>
                  </div>
                </div>))
            }

          </div>
        </div>
        {/* <div className="page-footer">
          <div>4 · Sector Threat Intelligence</div>
          <div>10 / 32</div>
        </div> */}
      </section>
      {/* ============ PAGE 9 · 90-DAY ROADMAP ============ */}
      <section className="page" data-screen-label="09 90-day Roadmap">
        {/* <div className="page-header">
          <img
            src="/img/k2k-horizon-logo-dark.svg"
            className="logo-mini"
            alt="Infosec K2K"
          />
          <div className="hdr-meta">Westfalen · 2026.04.28</div>
        </div> */}
        <div className="page-body">
          <div className="sec-head">
            <div className="sec-num">
              <strong>05</strong>90-DAY ACTION ROADMAP
            </div>
            <div>
              <div className="sec-title">
                Defender Actions by <em>Execution Horizon</em>
              </div>
              <div className="sec-lede">
                Every action is cross-referenced to a finding number. The
                0–72h column addresses Tier 1 findings directly; subsequent
                columns close out medium-severity gaps and move the program
                onto continuous monitoring.
              </div>
            </div>
          </div>
          <div className="roadmap-grid">
            {
              report?.roadmap?.columns?.map((column: any, index: number) => (
                <div key={index} className={`rm-col ${column?.phase.toLowerCase() === "immediate" ? "urgent" : column?.phase.toLowerCase() === "remediation" ? "soon" : "later"}`}>
                  <p className="rm-when">{column?.window}</p>
                  <p className="rm-title">{column?.phase}</p>
                  <ul className="rm-list">
                    {
                      column?.actions?.map((action: any, actionIndex: number) => (
                        <li key={actionIndex}>
                          <span className="n">{action?.id}</span>
                          <span>
                            <strong>{action?.title}</strong> {action?.desc}
                            <span className="ref">{action?.findingRefs?.join(" · ")}</span>
                            <span className="eff s">{action?.effort}</span>
                          </span>
                        </li>))
                    }

                  </ul>
                </div>
              ))
            }
          </div>
          <div className="block surface" style={{ marginTop: 14 }}>
            <div className="block-l">▸ Owner Map · Suggested</div>
            <div
              className="grid grid-cols-3 gap-4"
            >
              {
                report?.roadmap?.ownerMap?.map((owner: any, index: number) => (
                  <div key={index}>
                    <div
                      className="text-[9px] font-bold uppercase tracking-[0.18em] text-[--cyan]"
                    >
                      {owner?.label}
                    </div>
                    <div className="text-[--ink-mid] leading-[1.55] text-[12px]">
                      Actions {owner?.actions?.join(", ")}. <br /> Owner:{" "}
                      <strong className="text-[--ink]">
                        {owner?.owner}
                      </strong>
                      .
                    </div>
                  </div>
                ))
              }

            </div>
          </div>
        </div>
        {/* <div className="page-footer">
          <div>5 · 90-Day Action Roadmap</div>
          <div>11 / 32</div>
        </div> */}
      </section>
      {/* ============ PAGE 10 · TECHNICAL APPENDIX DIVIDER ============ */}
      <section
        className="page divider-page"
        data-screen-label="10 Technical Appendix"
      >
        {/* <div className="page-header">
          <img
            src="/img/k2k-horizon-logo-dark.svg"
            className="logo-mini"
            alt="Infosec K2K"
            style={{}}
          />
          <div className="hdr-meta">Westfalen · 2026.04.28</div>
        </div> */}
        <div className="page-body">
          <div className="divider-eyebrow">Appendices A–G</div>
          <div className="divider-title">
            Technical <em>Appendix</em>
          </div>
          <div className="divider-lede">
            Full evidence pack for security operations, IAM, DNS, and
            infrastructure teams. Cross-referenced to finding numbers in the
            main report. Every row in this section is auditable from the
            underlying collection partners.
          </div>
          <div className="divider-list">
            <div className="dl-cell">
              <div className="dl-l">Appendix A</div>
              <div className="dl-v">
                HORIZON Sub-Factor Rubric: Full Evidence
              </div>
            </div>
            <div className="dl-cell">
              <div className="dl-l">Appendix B</div>
              <div className="dl-v">Credential Exposure: Full Evidence</div>
            </div>
            <div className="dl-cell">
              <div className="dl-l">Appendix C</div>
              <div className="dl-v">
                Domain Intelligence: Spoofing &amp; Sentiment
              </div>
            </div>
            <div className="dl-cell">
              <div className="dl-l">Appendix D</div>
              <div className="dl-v">
                Infrastructure Evidence + Subdomain Register
              </div>
            </div>
            <div className="dl-cell">
              <div className="dl-l">Appendix E</div>
              <div className="dl-v">DNS Security Audit: Full Detail</div>
            </div>
            <div className="dl-cell">
              <div className="dl-l">Appendix F</div>
              <div className="dl-v">
                MITRESight ATT&amp;CK &amp; D3FEND Intelligence
              </div>
            </div>
            <div className="dl-cell" style={{ gridColumn: "span 2" }}>
              <div className="dl-l">Appendix G</div>
              <div className="dl-v">Methodology, Collection &amp; Limits</div>
            </div>
          </div>
        </div>
        {/* <div className="page-footer">
          <div>Technical Appendix</div>
          <div>12 / 32</div>
        </div> */}
      </section>
      {/* ============ PAGE 11 · APPENDIX A · HORIZON RUBRIC ============ */}
      <section
        className="page"
        data-screen-label="11 Appendix A · HORIZON Rubric"
      >
        {/* <div className="page-header">
          <img
            src="/img/k2k-horizon-logo-dark.svg"
            className="logo-mini"
            alt="Infosec K2K"
          />
          <div className="hdr-meta">Westfalen · 2026.04.28</div>
        </div> */}
        <div className="page-body">
          <div className="app-head">
            <div>
              <div className="app-eyebrow">Appendix A</div>
              <div className="app-title">
                HORIZON Sub-Factor Rubric: Full Evidence
              </div>
              <div className="app-sub">
                Complete decomposition of all 25 sub-factors across 5 layers.
                Each row is auditable from the underlying collection.
              </div>
            </div>
            <div className="app-no">A · 25 sub-factors</div>
          </div>
          <table className="rubric-tbl">
            <thead>
              <tr>
                <th style={{ width: 28 }}>Layer</th>
                <th>Sub-Factor</th>
                <th style={{ width: 50 }}>Score</th>
                <th>Evidence</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="layer-cell layer-h" rowSpan={5}>
                  H
                </td>
                <td className="sf-name">H1 · Named employee enumeration</td>
                <td className="sf-score">20/20</td>
                <td>17 identities in Apollo enrichment</td>
              </tr>
              <tr>
                <td className="sf-name">H2 · Org structure inference</td>
                <td className="sf-score">20/20</td>
                <td>
                  6 senior titles: Head of Legal, Head of Purchasing, Leiter
                  IT Services, IT Manager, Vorstand P&amp;E, Head of Digital
                </td>
              </tr>
              <tr>
                <td className="sf-name">H3 · Technology stack disclosure</td>
                <td className="sf-score">20/20</td>
                <td>
                  151 subdomains (SAP: sapb2b1.ms, s4cal; GPT: gpt, qas.gpt,
                  dev.gpt, alt.gpt; Salesforce: click/view/image.email;
                  WordPress: wordpress, blog, testblog)
                </td>
              </tr>
              <tr>
                <td className="sf-name">H4 · Counterparty / peer graph</td>
                <td className="sf-score">20/20</td>
                <td>
                  9 orgs: DELTA Qualitätsstahl, Thermotraffic, Vivawest,
                  Winkelmann Group, Westfalen Gassen Nederland BV, TOI TOI
                  &amp; DIXI, GVÖ, QHSE, Westfalen AG
                </td>
              </tr>
              <tr>
                <td className="sf-name">H5 · Event timeline exposure</td>
                <td className="sf-score">20/20</td>
                <td>
                  Amazon (17), Azure (2), Hetzner (1), OEDIV (1), Salesforce
                  (3). Domain registered 1996-10-17, expires 2027-10-16.
                </td>
              </tr>
              <tr>
                <td className="layer-cell layer-o" rowSpan={5}>
                  O
                </td>
                <td className="sf-name">O1 · Recent breach presence</td>
                <td className="sf-score">20/20</td>
                <td>
                  Under Armour (2025), Data Troll Stealer Logs (2025-06-20),
                  Odido (2025)
                </td>
              </tr>
              <tr>
                <td className="sf-name">O2 · Exposed credential volume</td>
                <td className="sf-score">20/20</td>
                <td>60 records across 25 breach sources</td>
              </tr>
              <tr>
                <td className="sf-name">O3 · Plaintext / weak passwords</td>
                <td className="sf-score partial">10/20</td>
                <td>
                  0 plaintext; 6 weak (66.7%); 3 medium (33.3%); 0 strong (0%)
                </td>
              </tr>
              <tr>
                <td className="sf-name">O4 · Password reuse</td>
                <td className="sf-score">20/20</td>
                <td>
                  h.beereboom: same password across 8 sources (2023–2025).
                  j.debnar: same across 2 sources (2019–2020).
                </td>
              </tr>
              <tr>
                <td className="sf-name">O5 · High severity categories</td>
                <td className="sf-score">20/20</td>
                <td>PII (89, Poor), Email (30, Poor), Password (5, Poor)</td>
              </tr>
              <tr>
                <td className="layer-cell layer-r" rowSpan={5}>
                  R
                </td>
                <td className="sf-name">R1 · Active lookalike domains</td>
                <td className="sf-score zero">0/20</td>
                <td>
                  0 confirmed phishing pages. 4 registered/resolving (HTTP
                  200). Visual analysis failed for all 4.
                </td>
              </tr>
              <tr>
                <td className="sf-name">
                  R2 · High risk spoof classification
                </td>
                <td className="sf-score zero">0/20</td>
                <td>
                  0 critical/high visual classification. Screenshots
                  unavailable.
                </td>
              </tr>
              <tr>
                <td className="sf-name">R3 · Spoofing techniques</td>
                <td className="sf-score partial">10/20</td>
                <td>
                  4 techniques: omission (westfale), repetition (westfallen),
                  subdomain (west.falen), vowel-swap (westfalon)
                </td>
              </tr>
              <tr>
                <td className="sf-name">R4 · DNS security posture</td>
                <td className="sf-score">20/20</td>
                <td>
                  Grade C, Score 60/100. 8 fail, 8 warn, 24 pass, 6 info
                  across 46 checks.
                </td>
              </tr>
              <tr>
                <td className="sf-name">
                  R5 · Externally reachable services
                </td>
                <td className="sf-score">20/20</td>
                <td>44 services across 43 hosts on 26 IPs</td>
              </tr>
              <tr>
                <td className="layer-cell layer-i" rowSpan={5}>
                  I
                </td>
                <td className="sf-name">I1 · Evidence corpus breadth</td>
                <td className="sf-score">20/20</td>
                <td>
                  331 evidence records (DNS: 151, DNS Record: 92, Service
                  Banner: 44, Identity: 17, SSL Cert: 17, Lookalike: 8, Legal:
                  2)
                </td>
              </tr>
              <tr>
                <td className="sf-name">I2 · Closed channel chatter</td>
                <td className="sf-score zero">0/20</td>
                <td>0 observations. Zero observed ≠ proof of absence.</td>
              </tr>
              <tr>
                <td className="sf-name">I3 · High confidence signals</td>
                <td className="sf-score">20/20</td>
                <td>
                  331 records at ≥0.7 confidence. Average confidence: 82%.
                </td>
              </tr>
              <tr>
                <td className="sf-name">I4 · Sentiment risks</td>
                <td className="sf-score">20/20</td>
                <td>
                  30 raw records → 5 validated after entity filtering (see
                  Appendix C.3)
                </td>
              </tr>
              <tr>
                <td className="sf-name">I5 · News volume</td>
                <td className="sf-score">20/20</td>
                <td>30 news articles surfaced</td>
              </tr>
              <tr>
                <td className="layer-cell layer-z" rowSpan={5}>
                  Z
                </td>
                <td className="sf-name">Z1 · Senior exec surface</td>
                <td className="sf-score">20/20</td>
                <td>
                  6 senior mailboxes: t.schmeink, t.monschau, c.wrobel,
                  e.boenisch, m.schaeffler, s.gersmeier
                </td>
              </tr>
              <tr>
                <td className="sf-name">Z2 · Active lookalike infra</td>
                <td className="sf-score zero">0/20</td>
                <td>0 confirmed phishing pages for pretext delivery</td>
              </tr>
              <tr>
                <td className="sf-name">Z3 · Freshness of leaked context</td>
                <td className="sf-score">20/20</td>
                <td>
                  Most recent: 2025-06-20 (Data Troll). h.beereboom
                  circulating across 8 sources.
                </td>
              </tr>
              <tr>
                <td className="sf-name">Z4 · Critical findings count</td>
                <td className="sf-score">20/20</td>
                <td>4 Tier 1 findings (F-001 through F-004)</td>
              </tr>
              <tr>
                <td className="sf-name">Z5 · Public narrative pressure</td>
                <td className="sf-score">20/20</td>
                <td>
                  EU cartel penalty (T-303/02), DUH v NRW climate case, energy
                  transition, hydrogen strategy, LPG pricing
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        {/* <div className="page-footer">
          <div>Appendix A · HORIZON Rubric</div>
          <div>13 / 32</div>
        </div> */}
      </section>
      {/* ============ PAGE 12 · APPENDIX B · CREDENTIAL EXPOSURE I ============ */}
      <section
        className="page"
        data-screen-label="12 Appendix B · Credentials I"
      >
        {/* <div className="page-header">
          <img
            src="/img/k2k-horizon-logo-dark.svg"
            className="logo-mini"
            alt="Infosec K2K"
          />
          <div className="hdr-meta">Westfalen · 2026.04.28</div>
        </div> */}
        <div className="page-body">
          <div className="app-head">
            <div>
              <div className="app-eyebrow">Appendix B</div>
              <div className="app-title">
                Credential Exposure: Full Evidence
              </div>
              <div className="app-sub">
                Complete identity, source and timeline evidence behind
                findings F-001 through F-012.
              </div>
            </div>
            <div className="app-no">B · {report?.appendixB?.exposedAccounts?.length} accounts · {report?.appendixB?.breachSources?.length} sources</div>
          </div>
          <div className="subhead">B.1 Exposed Accounts (all {report?.appendixB?.exposedAccounts?.length})</div>
          <table className="tbl">
            <thead>
              <tr>
                <th className="w-[24px]">#</th>
                <th>Name</th>
                <th>Title</th>
                <th>Email</th>
                <th>Organisation</th>
              </tr>
            </thead>
            <tbody>
              {
                report?.appendixB?.exposedAccounts?.map((account: any, index: number) => (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td>{account?.name}</td>
                    <td>{account?.title}</td>
                    <td className="mono-cell">
                      <a href={`mailto:${account?.email}`}>{account?.email}</a></td>
                    <td>{account?.organization}</td>
                  </tr>
                ))
              }

            </tbody>
          </table>
        </div>
        {/* <div className="page-footer">
          <div>Appendix B · Credential Exposure</div>
          <div>14 / 32</div>
        </div> */}
      </section>
      {/* ============ PAGE 13 · APPENDIX B · CREDENTIAL EXPOSURE II ============ */}
      <section
        className="page"
        data-screen-label="13 Appendix B · Credentials II"
      >
        {/* <div className="page-header">
          <img
            src="/img/k2k-horizon-logo-dark.svg"
            className="logo-mini"
            alt="Infosec K2K"
          />
          <div className="hdr-meta">Westfalen · 2026.04.28</div>
        </div> */}
        <div className="page-body">
          <div className="subhead">B.2 Breach Sources (all {report?.appendixB?.breachSources?.length})</div>
          <div
            className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-[#f5f5f5] rounded-md p-2"
          >
            <table className="tbl">
              <thead>
                <tr>
                  <th className="w-[24px]">#</th>
                  <th>Source</th>
                  <th className="w-[48px]">Count</th>
                  <th className="w-[46px]">Recent</th>
                </tr>
              </thead>
              <tbody>
                {
                  report?.appendixB?.breachSources?.slice(0, Math.ceil(report?.appendixB?.breachSources?.length / 2))?.map((source: any, index: number) => (
                    <tr key={index}>
                      <td>{index + 1}</td>
                      <td>{source?.name}</td>
                      <td>{source?.count}</td>
                      <td>
                        <span className={`pill ${source?.isRecent ? "high" : "info"}`}>{source?.isRecent ? "Yes" : "No"}</span>
                      </td>
                    </tr>
                  ))
                }
              </tbody>
            </table>
            <table className="tbl">
              <thead>
                <tr>
                  <th className="w-[24px]">#</th>
                  <th>Source</th>
                  <th className="w-[48px]">Count</th>
                  <th className="w-[46px]">Recent</th>
                </tr>
              </thead>
              <tbody>
                {
                  report?.appendixB?.breachSources?.slice(Math.ceil(report?.appendixB?.breachSources?.length / 2))?.map((source: any, index: number) => (
                    <tr key={index}>
                      <td>{Math.ceil(report?.appendixB?.breachSources?.length / 2) + index + 1}</td>
                      <td>{source?.name}</td>
                      <td>{source?.count}</td>
                      <td>
                        <span className={`pill ${source?.isRecent ? "high" : "info"}`}>{source?.isRecent ? "Yes" : "No"}</span>
                      </td>
                    </tr>
                  ))
                }
              </tbody>
            </table>
          </div>
          <div
            className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2"
          >
            <div>
              <div className="subhead" style={{ marginTop: 0 }}>
                B.3 Breach Timeline
              </div>
              <table className="tbl">
                <thead>
                  <tr>
                    <th style={{ width: 54 }}>Year</th>
                    <th style={{ width: 60 }}>Incidents</th>
                    <th>Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {
                    report?.appendixB?.timelineByYear?.map((timeline: any, index: number) => (
                      <tr key={index}>
                        <td>{timeline?.year}</td>
                        <td>{timeline?.incidents}</td>
                        <td>{timeline?.note}</td>
                      </tr>
                    ))
                  }

                </tbody>
              </table>
            </div>
            <div>
              <div className="subhead" style={{ marginTop: 0 }}>
                B.4 Exposure Categories
              </div>
              <table className="tbl">
                <thead>
                  <tr>
                    <th>Category</th>
                    <th style={{ width: 54 }}>Count</th>
                    <th style={{ width: 80 }}>Severity</th>
                  </tr>
                </thead>
                <tbody>
                  {
                    report?.appendixB?.exposureCategories?.map((category: any, index: number) => (
                      <tr key={index}>
                        <td>{category?.category}</td>
                        <td>{category?.count}</td>
                        <td>
                          <span className={`pill ${category?.severity?.toLowerCase() === "critical" ? "crit" : category?.severity?.toLowerCase() === "high" ? "high" : "med"}`}>{category?.severity}</span>
                        </td>
                      </tr>
                    ))
                  }

                </tbody>
              </table>
              <div className="subhead">
                B.5 Credential Risk Score Breakdown
              </div>
              <table className="tbl">
                <thead>
                  <tr>
                    <th>Factor</th>
                    <th style={{ width: 48 }}>Score</th>
                    <th style={{ width: 54 }}>Weight</th>
                    <th style={{ width: 74 }}>Contribution</th>
                  </tr>
                </thead>
                <tbody>
                  {
                    report?.appendixB?.riskScoreBreakdown?.map((row: any, index: number) => (
                      <tr key={index}>
                        <td>{row?.factor}</td>
                        <td>{row?.score}</td>
                        <td>{row?.weightPct}%</td>
                        <td>{row?.contribution}</td>
                      </tr>
                    ))
                  }

                </tbody>
              </table>
            </div>
          </div>
        </div>
        {/* <div className="page-footer">
            <div>Appendix B · Credential Exposure</div>
            <div>15 / 32</div>
          </div> */}
      </section>
      {/* ============ PAGE 14 · APPENDIX C · DOMAIN INTELLIGENCE ============ */}
      <section
        className="page"
        data-screen-label="14 Appendix C · Domain Intelligence"
      >
        {/* <div className="page-header">
          <img
            src="/img/k2k-horizon-logo-dark.svg"
            className="logo-mini"
            alt="Infosec K2K"
          />
          <div className="hdr-meta">Westfalen · 2026.04.28</div>
        </div> */}
        <div className="page-body">
          <div className="app-head">
            <div>
              <div className="app-eyebrow">Appendix C</div>
              <div className="app-title">
                Domain Intelligence: Spoofing &amp; Sentiment
              </div>
              <div className="app-sub">
                Lookalike domain detail, risk indicators, and sentiment
                validation behind findings F-013 through F-017.
              </div>
            </div>
            <div className="app-no">
              C · {report?.appendixC?.lookalikes?.length} lookalikes · {report?.appendixC?.sentimentRecords?.length} sentiment records
            </div>
          </div>
          <div className="subhead">C.1 Spoofed Domain Detail</div>
          <table className="tbl">
            <thead>
              <tr>
                <th>Domain</th>
                <th style={{ width: 50 }}>Score</th>
                <th style={{ width: 80 }}>Level</th>
                <th>Technique</th>
                <th style={{ width: 80 }}>Edit Dist.</th>
                <th style={{ width: 60 }}>A Record</th>
                <th style={{ width: 48 }}>MX</th>
                <th style={{ width: 52 }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {
                report?.appendixC?.lookalikes?.map((lookalike: any, index: number) => (
                  <tr key={index}>
                    <td className="mono-cell">{lookalike?.domain}</td>
                    <td>{lookalike?.score}</td>
                    <td><span className={`pill ${lookalike?.riskLevel?.toLowerCase() === "critical" ? "crit" : lookalike?.riskLevel?.toLowerCase() === "high" ? "high" : "med"}`}>{lookalike?.riskLevel}</span></td>
                    <td>{lookalike?.technique}</td>
                    <td>{lookalike?.editDistance}</td>
                    <td>{lookalike?.aRecord}</td>
                    <td>{lookalike?.mx}</td>
                    <td>{lookalike?.httpStatus}</td>
                  </tr>
                ))
              }

            </tbody>
          </table>
          <div className="subhead">C.2 Domain Risk Indicators</div>
          <table className="tbl">
            <thead>
              <tr>
                <th>Indicator</th>
                <th style={{ width: 80 }}>Risk</th>
                <th style={{ width: 130 }}>Value</th>
                <th>Focus</th>
              </tr>
            </thead>
            <tbody>
              {
                report?.appendixC?.domainRiskIndicators?.map((indicator: any, index: number) => (
                  <tr key={index}>
                    <td>{indicator?.indicator}</td>
                    <td><span className={`pill ${indicator?.severity?.toLowerCase() === "critical" ? "crit" : indicator?.severity?.toLowerCase() === "high" ? "high" : "med"}`}>{indicator?.severity}</span></td>
                    <td>{indicator?.value}</td>
                    <td>{indicator?.focus}</td>
                  </tr>
                ))
              }
            </tbody>
          </table>
          <div className="subhead">
            C.3 Sentiment Signals: Validated vs Excluded
          </div>
          <table className="tbl">
            <thead>
              <tr>
                <th style={{ width: 80 }}>Status</th>
                <th style={{ width: 80 }}>Level</th>
                <th>Title</th>
                <th>Reason</th>
              </tr>
            </thead>
            <tbody>
              {
                report?.appendixC?.sentimentRecords?.map((record: any, index: number) => (
                  <tr key={index}>
                    <td>
                      <span className={`pill ${record?.status?.toLowerCase() === "validated" ? "good" : "poor"}`}>{record?.status}</span>
                    </td>
                    <td>
                      <span className={`pill ${record?.level?.toLowerCase() === "critical" ? "crit" : record?.level?.toLowerCase() === "high" ? "high" : "med"}`}>{record?.level}</span>
                    </td>
                    <td>{record?.title}</td>
                    <td>{record?.reason}</td>
                  </tr>
                ))
              }

            </tbody>
          </table>
          <div className="note" style={{ marginTop: 8 }}>
            + {report?.appendixC?.excludedRecords?.length} additional excluded records: {report?.appendixC?.excludedRecords?.map((record: any, index: number) => (
              record?.title
            )).join(", ")}
          </div>
        </div>
        {/* <div className="page-footer">
          <div>Appendix C · Domain Intelligence</div>
          <div>16 / 32</div>
        </div> */}
      </section>
      {/* ============ PAGE 15 · APPENDIX D · INFRASTRUCTURE EVIDENCE ============ */}
      <section
        className="page"
        data-screen-label="15 Appendix D · Infrastructure Evidence"
      >
        {/* <div className="page-header">
          <img
            src="/img/k2k-horizon-logo-dark.svg"
            className="logo-mini"
            alt="Infosec K2K"
          />
          <div className="hdr-meta">Westfalen · 2026.04.28</div>
        </div> */}
        <div className="page-body">
          <div className="app-head">
            <div>
              <div className="app-eyebrow">Appendix D</div>
              <div className="app-title">Infrastructure Evidence</div>
              <div className="app-sub">
                Risk score breakdown, hosting concentration, geographic
                distribution, and the complete subdomain register (151
                entries).
              </div>
            </div>
            <div className="app-no">D · 151 subdomains</div>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1.4fr 1fr",
              gap: 10,
            }}
          >
            <div>
              <div className="subhead" style={{ marginTop: 0 }}>
                D.1 Infrastructure Risk Score Breakdown
              </div>
              <table className="tbl">
                <thead>
                  <tr>
                    <th>Factor</th>
                    <th style={{ width: 54 }}>Score</th>
                    <th style={{ width: 60 }}>Weight</th>
                    <th style={{ width: 80 }}>Contribution</th>
                  </tr>
                </thead>
                <tbody>
                  {
                    report?.appendixD?.riskScoreBreakdown?.map((row: any, index: number) => (
                      <tr key={index}>
                        <td>{row?.factor}</td>
                        <td>{row?.score}</td>
                        <td>{row?.weightPct}%</td>
                        <td>{row?.contribution}</td>
                      </tr>
                    ))
                  }
                </tbody>
              </table>
            </div>
            <div>
              <div className="subhead" style={{ marginTop: 0 }}>
                D.2 Hosting &amp; Cloud Providers
              </div>
              <table className="tbl">
                <thead>
                  <tr>
                    <th>Provider</th>
                    <th style={{ width: 54 }}>Count</th>
                    <th style={{ width: 74 }}>Share</th>
                  </tr>
                </thead>
                <tbody>
                  {
                    report?.appendixD?.providers?.map((provider: any, index: number) => (
                      <tr key={index}>
                        <td>{provider?.provider}</td>
                        <td>{provider?.count}</td>
                        <td>{provider?.sharePct}%</td>
                      </tr>
                    ))
                  }
                </tbody>
              </table>
              <div className="subhead">D.5 Website Reputation</div>
              <table className="tbl">
                <thead>
                  <tr>
                    <th>Metric</th>
                    <th style={{ width: 60 }}>Value</th>
                  </tr>
                </thead>
                <tbody>
                  {
                    report?.appendixD?.reputationMetrics?.map((metric: any, index: number) => (
                      <tr key={index}>
                        <td>{metric?.metric}</td>
                        <td>{metric?.value}</td>
                      </tr>
                    ))
                  }
                </tbody>
              </table>
            </div>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 10,
              marginTop: 10,
            }}
          >
            <div>
              <div className="subhead" style={{ marginTop: 0 }}>
                D.3 Geographic Distribution
              </div>
              <table className="tbl">
                <thead>
                  <tr>
                    <th>Country</th>
                    <th style={{ width: 60 }}>Count</th>
                  </tr>
                </thead>
                <tbody>
                  {
                    report?.appendixD?.geoDistribution?.map((row: any, index: number) => (
                      <tr key={index}>
                        <td>{row?.country}</td>
                        <td>{row?.count}</td>
                      </tr>
                    ))
                  }

                </tbody>
              </table>
            </div>
            <div>
              <div className="subhead" style={{ marginTop: 0 }}>
                D.4 Subdomain Categories
              </div>
              <table className="tbl">
                <thead>
                  <tr>
                    <th>Category</th>
                    <th style={{ width: 60 }}>Count</th>
                  </tr>
                </thead>
                <tbody>
                  {
                    report?.appendixD?.subdomainCategories?.map((category: any, index: number) => (
                      <tr key={index}>
                        <td>{category?.category}</td>
                        <td>{category?.count}</td>
                      </tr>
                    ))
                  }

                </tbody>
              </table>
            </div>
          </div>
          <div className="block surface" style={{ marginTop: 14 }}>
            <div className="block-l">
              ▸ D.6 Complete Subdomain Register (preview)
            </div>
            <p
              style={{
                fontSize: 11,
                color: "var(--ink-mid)",
                lineHeight: "1.55",
              }}
            >
              {report?.appendixD?.subdomainRegisterInfo}
            </p>
          </div>
        </div>
        {/* <div className="page-footer">
          <div>Appendix D · Infrastructure Evidence</div>
          <div>17 / 32</div>
        </div> */}
      </section>
      {/* ============ PAGE 16 · SUBDOMAIN REGISTER 1/3 ============ */}
      <section className="page" data-screen-label="16 Subdomain Register 1/3">
        {/* <div className="page-header">
          <img
            src="/img/k2k-horizon-logo-dark.svg"
            className="logo-mini"
            alt="Infosec K2K"
          />
          <div className="hdr-meta">Westfalen · 2026.04.28</div>
        </div> */}
        <div className="page-body">
          <div className="app-head">
            <div>
              <div className="app-eyebrow">Appendix D.6</div>
              <div className="app-title">
                Complete Subdomain Register
              </div>
              <div className="app-sub">
                total {report?.appendixD?.subdomainRegister?.length} subdomains. Cross-reference column for stage/test
                environments and exposed portals.
              </div>
            </div>
            {/* <div className="app-no">001 → 050</div> */}
          </div>
          <table className="sub-tbl">
            <thead>
              <tr>
                <th className="num">#</th>
                <th>Subdomain</th>
                <th style={{ width: 130 }}>IP</th>
                <th className="st">Status</th>
              </tr>
            </thead>
            <tbody id="sub-1">
              {
                report?.appendixD?.subdomainRegister?.map((subdomain: any, index: number) => (
                  <tr key={index}>
                    <td className="num">{index + 1}</td>
                    <td className="sub">{subdomain?.subdomain}</td>
                    <td className="ip">{subdomain?.ip || "----"}</td>
                    <td className="st"><span className={`pill ${subdomain?.statusCode?.toLowerCase() === "200" ? "good" : subdomain?.statusCode?.toLowerCase() === "401" ? "poor" : "med"}`}>{subdomain?.statusCode}</span></td>
                  </tr>
                ))
              }
            </tbody>
          </table>
        </div>
        {/* <div className="page-footer">
          <div>Appendix D.6 · Subdomain Register</div>
          <div>18 / 32</div>
        </div> */}
      </section>
      {/* <section className="page" data-screen-label="17 Subdomain Register 2/3">
        <div className="page-body">
          <div className="app-head">
            <div>
              <div className="app-eyebrow">Appendix D.6</div>
              <div className="app-title">
                Complete Subdomain Register · 2 of 3
              </div>
              <div className="app-sub">
                Subdomains 51–100 of 151. Continued from page 16.
              </div>
            </div>
            <div className="app-no">051 → 100</div>
          </div>
          <table className="sub-tbl">
            <thead>
              <tr>
                <th className="num">#</th>
                <th>Subdomain</th>
                <th style={{ width: 130 }}>IP</th>
                <th className="st">Status</th>
              </tr>
            </thead>
            <tbody id="sub-2">
              <tr>
                <td className="num">51</td>
                <td className="sub">innovision.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">52</td>
                <td className="sub">newsletterverwaltung.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">53</td>
                <td className="sub">q2.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">54</td>
                <td className="sub">v2.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">55</td>
                <td className="sub">shop.westfalen.com</td>
                <td className="ip">57.153.115.215</td>
                <td className="st ok">200 OK</td>
              </tr>
              <tr>
                <td className="num">56</td>
                <td className="sub">gaseshop.westfalen.com</td>
                <td className="ip">57.153.115.215</td>
                <td className="st ok">200 OK</td>
              </tr>
              <tr>
                <td className="num">57</td>
                <td className="sub">shop-dev.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">58</td>
                <td className="sub">charge.westfalen.com</td>
                <td className="ip">34.250.11.42</td>
                <td className="st fb">404 Not Found</td>
              </tr>
              <tr>
                <td className="num">59</td>
                <td className="sub">alt.gpt.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">60</td>
                <td className="sub">stage1.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">61</td>
                <td className="sub">www.ucc.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">62</td>
                <td className="sub">temp.blog.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">63</td>
                <td className="sub">gaas.westfalen.com</td>
                <td className="ip">18.65.214.55</td>
                <td className="st ok">200 OK</td>
              </tr>
              <tr>
                <td className="num">64</td>
                <td className="sub">launchpadtest.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">65</td>
                <td className="sub">tms-test.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">66</td>
                <td className="sub">view.email.westfalen.com</td>
                <td className="ip">13.111.37.21</td>
                <td className="st ok">200 OK</td>
              </tr>
              <tr>
                <td className="num">67</td>
                <td className="sub">ngc.westfalen.com</td>
                <td className="ip">57.153.115.215</td>
                <td className="st ok">200 OK</td>
              </tr>
              <tr>
                <td className="num">68</td>
                <td className="sub">www.tms.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">69</td>
                <td className="sub">webquest.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">70</td>
                <td className="sub">partner.westfalen.com</td>
                <td className="ip">13.228.64.84</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">71</td>
                <td className="sub">autodiscover.westfalen.com</td>
                <td className="ip">40.99.10.120</td>
                <td className="st ok">200 OK</td>
              </tr>
              <tr>
                <td className="num">72</td>
                <td className="sub">hub.westfalen.com</td>
                <td className="ip">18.193.39.222</td>
                <td className="st ok">200 OK</td>
              </tr>
              <tr>
                <td className="num">73</td>
                <td className="sub">docs-staging.westfalen.com</td>
                <td className="ip">46.183.45.131</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">74</td>
                <td className="sub">api.v2.westfalen.com</td>
                <td className="ip">20.103.122.195</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">75</td>
                <td className="sub">www.box-test.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">76</td>
                <td className="sub">www.safms.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">77</td>
                <td className="sub">www.westfalen.com</td>
                <td className="ip">57.153.115.215</td>
                <td className="st ok">200 OK</td>
              </tr>
              <tr>
                <td className="num">78</td>
                <td className="sub">www.ngc.westfalen.com</td>
                <td className="ip">57.153.115.215</td>
                <td className="st ok">200 OK</td>
              </tr>
              <tr>
                <td className="num">79</td>
                <td className="sub">www.shop-staging.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">80</td>
                <td className="sub">dox-api-test.westfalen.com</td>
                <td className="ip">46.183.45.131</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">81</td>
                <td className="sub">fluessiggas.westfalen.com</td>
                <td className="ip">57.153.115.215</td>
                <td className="st ok">200 OK</td>
              </tr>
              <tr>
                <td className="num">82</td>
                <td className="sub">info.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">83</td>
                <td className="sub">paste.westfalen.com</td>
                <td className="ip">139.28.245.30</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">84</td>
                <td className="sub">tms.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">85</td>
                <td className="sub">cards.westfalen.com</td>
                <td className="ip">57.153.115.215</td>
                <td className="st ok">200 OK</td>
              </tr>
              <tr>
                <td className="num">86</td>
                <td className="sub">www.extra.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">87</td>
                <td className="sub">datenschutz.westfalen.com</td>
                <td className="ip">57.153.115.215</td>
                <td className="st ok">200 OK</td>
              </tr>
              <tr>
                <td className="num">88</td>
                <td className="sub">www.info.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">89</td>
                <td className="sub">go.westfalen.com</td>
                <td className="ip">207.174.61.1</td>
                <td className="st ok">200 OK</td>
              </tr>
              <tr>
                <td className="num">90</td>
                <td className="sub">gase-shop.westfalen.com</td>
                <td className="ip">57.153.115.215</td>
                <td className="st ok">200 OK</td>
              </tr>
              <tr>
                <td className="num">91</td>
                <td className="sub">events.westfalen.com</td>
                <td className="ip">128.140.119.19</td>
                <td className="st ok">200 OK</td>
              </tr>
              <tr>
                <td className="num">92</td>
                <td className="sub">www.shop.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">93</td>
                <td className="sub">portal.es.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">94</td>
                <td className="sub">dox-api-prod.westfalen.com</td>
                <td className="ip">46.183.45.131</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">95</td>
                <td className="sub">ucc.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">96</td>
                <td className="sub">internalmail.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">97</td>
                <td className="sub">extranet.westfalen.com</td>
                <td className="ip">57.153.115.215</td>
                <td className="st ok">200 OK</td>
              </tr>
              <tr>
                <td className="num">98</td>
                <td className="sub">ms.westfalen.com</td>
                <td className="ip">3.77.89.109</td>
                <td className="st fb">404 Not Found</td>
              </tr>
              <tr>
                <td className="num">99</td>
                <td className="sub">dev.gpt.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">100</td>
                <td className="sub">westfalen.com.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      <section className="page" data-screen-label="18 Subdomain Register 3/3">
        <div className="page-body">
          <div className="app-head">
            <div>
              <div className="app-eyebrow">Appendix D.6</div>
              <div className="app-title">
                Complete Subdomain Register · 3 of 3
              </div>
              <div className="app-sub">
                Subdomains 101–151 of 151. Continued from page 17.
              </div>
            </div>
            <div className="app-no">101 → 151</div>
          </div>
          <table className="sub-tbl">
            <thead>
              <tr>
                <th className="num">#</th>
                <th>Subdomain</th>
                <th style={{ width: 130 }}>IP</th>
                <th className="st">Status</th>
              </tr>
            </thead>
            <tbody id="sub-3">
              <tr>
                <td className="num">101</td>
                <td className="sub">api.westfalen.com</td>
                <td className="ip">3.74.35.133</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">102</td>
                <td className="sub">www.portal.es.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">103</td>
                <td className="sub">gaas.dev.westfalen.com</td>
                <td className="ip">13.226.69.110</td>
                <td className="st ok">200 OK</td>
              </tr>
              <tr>
                <td className="num">104</td>
                <td className="sub">xn--flssiggasr9a.westfalen.com</td>
                <td className="ip">57.153.115.215</td>
                <td className="st ok">200 OK</td>
              </tr>
              <tr>
                <td className="num">105</td>
                <td className="sub">fluessiggas-dev.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">106</td>
                <td className="sub">dev.non-prod-api.westfalen.com</td>
                <td className="ip">18.199.33.238</td>
                <td className="st fb">404 Not Found</td>
              </tr>
              <tr>
                <td className="num">107</td>
                <td className="sub">piwik.blog.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">108</td>
                <td className="sub">www.tms-test.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">109</td>
                <td className="sub">be.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">110</td>
                <td className="sub">pages.westfalen.com</td>
                <td className="ip">34.49.73.66</td>
                <td className="st fb">404 Not Found</td>
              </tr>
              <tr>
                <td className="num">111</td>
                <td className="sub">www.fluessiggas.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">112</td>
                <td className="sub">alumini.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">113</td>
                <td className="sub">pas.westfalen.com</td>
                <td className="ip">54.230.70.65</td>
                <td className="st ok">200 OK</td>
              </tr>
              <tr>
                <td className="num">114</td>
                <td className="sub">ausbildung.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">115</td>
                <td className="sub">www.s4cal.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">116</td>
                <td className="sub">newbranddesign.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">117</td>
                <td className="sub">www.internalmail.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">118</td>
                <td className="sub">hostmaster.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">119</td>
                <td className="sub">smpq.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">120</td>
                <td className="sub">stellen-api.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">121</td>
                <td className="sub">www.gase-shop.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">122</td>
                <td className="sub">www.cavok.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">123</td>
                <td className="sub">shop-staging.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">124</td>
                <td className="sub">testblog.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">125</td>
                <td className="sub">www.blog.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">126</td>
                <td className="sub">ns2.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">127</td>
                <td className="sub">ssiggas.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">128</td>
                <td className="sub">tmsbulk.westfalen.com</td>
                <td className="ip">139.28.245.27</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">129</td>
                <td className="sub">webhosting.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">130</td>
                <td className="sub">tmsbulk-test.westfalen.com</td>
                <td className="ip">139.28.245.28</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">131</td>
                <td className="sub">wordpress.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">132</td>
                <td className="sub">anfahrschutz.westfalen.com</td>
                <td className="ip">57.153.115.215</td>
                <td className="st ok">200 OK</td>
              </tr>
              <tr>
                <td className="num">133</td>
                <td className="sub">corpadur.westfalen.com</td>
                <td className="ip">57.153.115.215</td>
                <td className="st ok">200 OK</td>
              </tr>
              <tr>
                <td className="num">134</td>
                <td className="sub">qas.non-prod-api.westfalen.com</td>
                <td className="ip">18.199.33.238</td>
                <td className="st fb">404 Not Found</td>
              </tr>
              <tr>
                <td className="num">135</td>
                <td className="sub">vp.westfalen.com</td>
                <td className="ip">157.133.205.199</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">136</td>
                <td className="sub">cag.westfalen.com</td>
                <td className="ip">139.28.245.25</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">137</td>
                <td className="sub">web.westfalen.com</td>
                <td className="ip">13.111.35.22</td>
                <td className="st fb">404 Not Found</td>
              </tr>
              <tr>
                <td className="num">138</td>
                <td className="sub">pas-defra1.westfalen.com</td>
                <td className="ip">98.67.183.229</td>
                <td className="st ok">200 OK</td>
              </tr>
              <tr>
                <td className="num">139</td>
                <td className="sub">newsletter.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">140</td>
                <td className="sub">event.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">141</td>
                <td className="sub">www.cards.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">142</td>
                <td className="sub">datafer.westfalen.com</td>
                <td className="ip">13.33.183.21</td>
                <td className="st ok">200 OK</td>
              </tr>
              <tr>
                <td className="num">143</td>
                <td className="sub">launchpad.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">144</td>
                <td className="sub">www.api.westfalen.com</td>
                <td className="ip">3.124.237.80</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">145</td>
                <td className="sub">click.email.westfalen.com</td>
                <td className="ip">13.111.36.21</td>
                <td className="st fb">403 Forbidden</td>
              </tr>
              <tr>
                <td className="num">146</td>
                <td className="sub">www.webcube-test.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">147</td>
                <td className="sub">gaz-france.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">148</td>
                <td className="sub">ms-staging.westfalen.com</td>
                <td className="ip">18.185.175.255</td>
                <td className="st fb">404 Not Found</td>
              </tr>
              <tr>
                <td className="num">149</td>
                <td className="sub">gpt.westfalen.com</td>
                <td className="ip">108.142.57.137</td>
                <td className="st ok">200 OK</td>
              </tr>
              <tr>
                <td className="num">150</td>
                <td className="sub">box-test.westfalen.com</td>
                <td className="ip">139.28.245.24</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">151</td>
                <td className="sub">extra.westfalen.com</td>
                <td className="ip">18.176.14.86</td>
                <td className="st ur">Unreachable</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section> */}
      {/* ============ PAGE 19 · APPENDIX E · DNS SECURITY AUDIT ============ */}
      <section
        className="page"
        data-screen-label="19 Appendix E · DNS Security Audit"
      >
        {/* <div className="page-header">
          <img
            src="/img/k2k-horizon-logo-dark.svg"
            className="logo-mini"
            alt="Infosec K2K"
          />
          <div className="hdr-meta">Westfalen · 2026.04.28</div>
        </div> */}
        <div className="page-body">
          <div className="app-head">
            <div>
              <div className="app-eyebrow">Appendix E</div>
              <div className="app-title">DNS Security Audit: Full Detail</div>
              <div className="app-sub">
                Section-wise scorecard from the 46-check DNS audit (Grade {report?.dnsSecurityAudit?.grade},
                {report?.dnsSecurityAudit?.score}/100). Maps directly to findings F-018 through F-031.
              </div>
            </div>
            <div className="app-no">{report?.dnsSecurityAudit?.grade} Grade  ·  {report?.dnsSecurityAudit?.score}/100</div>
          </div>
          <div className="subhead">E.1 Section-wise Scorecard</div>
          <table className="tbl">
            <thead>
              <tr>
                <th>Section</th>
                <th style={{ width: 60 }}>Pass</th>
                <th style={{ width: 60 }}>Fail</th>
                <th style={{ width: 60 }}>Warn</th>
                <th style={{ width: 60 }}>Info</th>
                <th style={{ width: 60 }}>Total</th>
              </tr>
            </thead>
            <tbody>
              {
                report?.dnsSecurityAudit?.sectionScorecard?.map((section: any, index: number) => (
                  <tr key={index}>
                    <td>{section?.section}</td>
                    <td>{section?.pass}</td>
                    <td>{section?.fail}</td>
                    <td>{section?.warn}</td>
                    <td>{section?.info}</td>
                    <td>{section?.total}</td>
                  </tr>
                ))
              }

            </tbody>
          </table>
          <div className="grid grid-cols-4 gap-2" style={{ marginTop: 14 }}>
            <div className="tile semantic-good">
              <div className="tile-num good">{report?.dnsSecurityAudit?.totals?.pass}</div>
              <div className="tile-label">Pass</div>
            </div>
            <div className="tile semantic-poor">
              <div className="tile-num poor">{report?.dnsSecurityAudit?.totals?.fail}</div>
              <div className="tile-label">Fail</div>
            </div>
            <div className="tile semantic-med">
              <div className="tile-num med">{report?.dnsSecurityAudit?.totals?.warn}</div>
              <div className="tile-label">Warn</div>
            </div>
            <div className="tile">
              <div className="tile-num navy">{report?.dnsSecurityAudit?.totals?.info}</div>
              <div className="tile-label">Info</div>
            </div>
          </div>
          <div className="block surface" style={{ marginTop: 12 }}>
            <div className="block-l">▸ Audit Summary</div>
            <p
              style={{
                fontSize: 11,
                color: "var(--ink-mid)",
                lineHeight: "1.6",
              }}
            >
              {report?.dnsSecurityAudit?.summaryNarrative}
            </p>
          </div>
        </div>
        {/* <div className="page-footer">
          <div>Appendix E · DNS Security Audit</div>
          <div>21 / 32</div>
        </div> */}
      </section>
      {/* ============ PAGE 20 · APPENDIX F · MITRESIGHT ============ */}
      <section
        className="page"
        data-screen-label="20 Appendix F · MITRESight"
      >
        {/* <div className="page-header">
          <img
            src="/img/k2k-horizon-logo-dark.svg"
            className="logo-mini"
            alt="Infosec K2K"
          />
          <div className="hdr-meta">Westfalen · 2026.04.28</div>
        </div> */}
        <div className="page-body">
          <div className="app-head">
            <div>
              <div className="app-eyebrow">Appendix F</div>
              <div className="app-title">
                MITRESight: ATT&amp;CK &amp; D3FEND Intelligence
              </div>
              <div className="app-sub">
                11 threat hypotheses, 8 ATT&amp;CK techniques mapped to 331
                evidence signals, with corresponding D3FEND defender actions.
              </div>
            </div>
            <div className="app-no border border-red-500 px-2 py-1">F · 82% avg confidence</div>
          </div>
          <div className="grid grid-cols-4 gap-2">
            <div className="tile bg-[--critical-bg] flex flex-col gap-1">
              <div className="tile-num poor">{report?.appendixF?.overallSeverity}</div>
              <div className="tile-label">Overall Severity</div>
            </div>
            <div className="tile bg-[--navy-bg] flex flex-col gap-1">
              <div className="tile-num navy">{report?.appendixF?.hypothesesCount}</div>
              <div className="tile-label">Hypotheses</div>
            </div>
            <div className="tile bg-[--navy-bg] flex flex-col gap-1">
              <div className="tile-num navy">{report?.appendixF?.defenderActionsCount}</div>
              <div className="tile-label">Defender Actions</div>
            </div>
            <div className="tile bg-[--cyan-bg] flex flex-col gap-1">
              <div className="tile-num cyan">{report?.appendixF?.evidenceSignals}</div>
              <div className="tile-label">Evidence Signals</div>
            </div>
          </div>
          <div className="subhead">
            F.1 Threat Hypotheses (ranked by confidence)
          </div>
          <table className="tbl">
            <thead>
              <tr>
                <th style={{ width: 24 }}>#</th>
                <th>Hypothesis</th>
                <th style={{ width: 74 }}>Severity</th>
                <th style={{ width: 78 }}>Technique</th>
                <th>Tactic</th>
                <th style={{ width: 60 }}>Conf.</th>
                <th>Actors</th>
              </tr>
            </thead>
            <tbody> {
              report?.appendixF?.hypotheses?.map((hypothesis: any, index: number) => (
                <tr key={index}>
                  <td>{hypothesis?.rank}</td>
                  <td>{hypothesis?.hypothesis}</td>
                  <td>
                    <span className={`pill ${hypothesis?.severity?.toLowerCase() === "high" ? "high" : hypothesis?.severity?.toLowerCase() === "medium" ? "med" : "low"}`}>{hypothesis?.severity}</span>
                  </td>
                  <td className="mono-cell">{hypothesis?.technique}</td>
                  <td>{hypothesis?.tactic}</td>
                  <td className="">{hypothesis?.confidencePct}%</td>
                  <td>{hypothesis?.actors?.join(", ")}</td>
                </tr>
              ))
            }</tbody>
          </table>
          <div className="subhead">F.2 ATT&amp;CK Technique Coverage</div>
          <table className="tbl">
            <thead>
              <tr>
                <th>Technique</th>
                <th style={{ width: 74 }}>Severity</th>
                <th>Evidence</th>
                <th>D3FEND Defenses</th>
              </tr>
            </thead>
            <tbody>
              {
                report?.appendixF?.techniqueCoverage?.map((technique: any, index: number) => (
                  <tr key={index}>
                    <td className="mono-cell">{technique?.techniqueId}</td>
                    <td>
                      <span className={`pill ${technique?.severity?.toLowerCase() === "high" ? "high" : technique?.severity?.toLowerCase() === "medium" ? "med" : "low"}`}>{technique?.severity}</span>
                    </td>
                    <td>{technique?.evidence}</td>
                    <td className="mono-cell">{technique?.d3fend?.join(", ")}</td>
                  </tr>
                ))
              }
            </tbody>
          </table>
        </div>
        {/* <div className="page-footer">
          <div>Appendix F · MITRESight</div>
          <div>22 / 32</div>
        </div> */}
      </section>
      {/* ============ PAGE 21 · APPENDIX F.3-F.5 · COMPLIANCE MAPPING ============ */}
      <section
        className="page"
        data-screen-label="21 Appendix F · Compliance"
      >
        {/* <div className="page-header">
          <img
            src="/img/k2k-horizon-logo-dark.svg"
            className="logo-mini"
            alt="Infosec K2K"
          />
          <div className="hdr-meta">Westfalen · 2026.04.28</div>
        </div> */}
        <div className="page-body">
          <div className="app-head">
            <div>
              <div className="app-eyebrow">Appendix F · continued</div>
              <div className="app-title">
                Compliance Mapping &amp; Provenance
              </div>
              <div className="app-sub">
                DORA, NIS2, NIST CSF and ISO 27001 controls mapped to the {report?.appendixF?.hypothesesCount} threat hypotheses; evidence provenance metadata.
              </div>
            </div>
            <div className="app-no">F.3–F.5</div>
          </div>
          <div className="subhead">F.3 Compliance Mapping</div>
          <table className="tbl">
            <thead>
              <tr>
                <th className="w-24">Framework</th>
                <th>Control</th>
                <th className="w-40">Mapped Hypotheses</th>
                <th className="w-24">Confidence</th>
              </tr>
            </thead>
            <tbody>
              {
                report?.appendixF?.complianceMappings?.map((complianceMapping: any, index: number) => (
                  <tr key={index}>
                    <td>
                      <span className="pill navy">{complianceMapping?.framework}</span>
                    </td>
                    <td>{complianceMapping?.control}</td>
                    <td>
                      <strong style={{ color: "var(--poor-text)" }}>{complianceMapping?.mappedHypothesesCount}</strong>
                    </td>
                    <td>
                      {complianceMapping?.confidencePct}%
                    </td>
                  </tr>
                ))
              }
            </tbody>
          </table>
          <div
            className="grid grid-cols-2 gap-2"
          >
            <div className="col-span-1">
              <div className="subhead">
                F.4 Evidence Provenance
              </div>
              <table className="tbl">
                <thead>
                  <tr>
                    <th>Metric</th>
                    <th>Value</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Average confidence</td>
                    <td>
                      <strong style={{ color: "var(--cyan)" }}>{report?.appendixF?.evidenceProvenance?.averageConfidencePct}%</strong>
                    </td>
                  </tr>
                  <tr>
                    <td>Restricted legal-note records</td>
                    <td>{report?.appendixF?.evidenceProvenance?.restrictedLegalNoteRecords}</td>
                  </tr>
                  <tr>
                    <td>Latest evidence observed</td>
                    <td className="mono-cell">{report?.appendixF?.evidenceProvenance?.latestEvidenceObserved}</td>
                  </tr>
                  <tr>
                    <td>Schema version</td>
                    <td>{report?.appendixF?.evidenceProvenance?.schemaVersion}</td>
                  </tr>
                  <tr>
                    <td>Payload version</td>
                    <td>{report?.appendixF?.evidenceProvenance?.payloadVersion}</td>
                  </tr>
                  <tr>
                    <td>Phase</td>
                    <td>{report?.appendixF?.evidenceProvenance?.phase}</td>
                  </tr>
                  <tr>
                    <td>Rationale fallback rate</td>
                    <td>{report?.appendixF?.evidenceProvenance?.rationaleFallbackRate}%</td>
                  </tr>
                  <tr>
                    <td>LLM model</td>
                    <td>{report?.appendixF?.evidenceProvenance?.llmModel}</td>
                  </tr>
                  <tr>
                    <td>Checksum</td>
                    <td className="mono-cell" style={{ fontSize: "8.5px" }}>
                      {report?.appendixF?.evidenceProvenance?.checksum}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="col-span-1">
              <div className="subhead" >
                F.5 Per-Use-Case Operational Matrix
              </div>
              <table className="tbl">
                <thead>
                  <tr>
                    <th>Use Case</th>
                    <th style={{ width: 90 }}>Mapped/Total</th>
                    <th style={{ width: 60 }}>Unmapped</th>
                    <th style={{ width: 60 }}>Hyp.</th>
                    <th style={{ width: 60 }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {
                    report?.appendixF?.useCaseMatrix?.map((useCase: any, index: number) => (
                      <tr key={index}>
                        <td>{useCase?.useCase}</td>
                        <td>
                          <strong style={{ color: "var(--good-text)" }}>{useCase?.mapped} / {useCase?.total}</strong>
                        </td>
                        <td>{useCase?.unmapped}</td>
                        <td>{useCase?.hypotheses}</td>
                        <td>{useCase?.actions}</td>
                      </tr>
                    ))
                  }
                </tbody>
              </table>
              <p
                className="mt-2 text-[var(--ink-muted)] text-xs border border-red-500 p-2"
              >
                Infrastructure mapping is intentionally partial. 152 records
                describe inventory rather than actor behaviour and are
                surfaced as evidence rather than mapped to a single
                hypothesis.
              </p>
            </div>
          </div>
        </div>
        {/* <div className="page-footer">
          <div>Appendix F · Compliance &amp; Provenance</div>
          <div>23 / 32</div>
        </div> */}
      </section>
      {/* ============ APPENDIX G2 · DEFENSIVE COVERAGE MAP (D3FEND) ============ */}
      <section className="page" data-screen-label="Defensive Coverage Map">
        {/* <div className="page-header">
          <img
            src="/img/k2k-horizon-logo-dark.svg"
            className="logo-mini"
            alt="Infosec K2K"
          />
          <div className="hdr-meta">
            Westfalen · 2026.04.28 · Confidential
          </div>
        </div> */}
        <div className="page-body">
          <div className="app-head">
            <div>
              <div className="app-eyebrow">Appendix G</div>
              <div className="app-title">Defensive Coverage Map (D3FEND)</div>
              <div className="app-sub">
                For each ATT&amp;CK technique observed in the credential and
                access surface, the MITRE D3FEND counter-technique that
                neutralises it. Use this page to map findings to controls
                already in your stack.
              </div>
            </div>
            <div className="app-no">G · D3FEND</div>
          </div>
          {
            report?.appendixG?.coverageSections?.map((coverageSection: any, index: number) => (

              <>
                <div className="subhead">G.2.{index + 1} {coverageSection?.tactic}</div>
                <table className="tbl">
                  <thead>
                    <tr>
                      <th style={{ width: "14%" }}>ATT&amp;CK</th>
                      <th>Technique</th>
                      <th style={{ width: "14%" }}>Severity</th>
                      <th style={{ width: "30%" }}>Evidence</th>
                      <th style={{ width: "28%" }}>D3FEND counter-techniques</th>
                    </tr>
                  </thead>
                  <tbody>
                    {
                      coverageSection?.rows?.map((row: any, index: number) => (

                        <tr key={index}>
                          <td className="mono-cell">{row?.techniqueId}</td>
                          <td>{row?.techniqueName}</td>
                          <td>
                            <span className={`pill ${row?.severity?.toLowerCase() === "high" ? "high" : row?.severity?.toLowerCase() === "medium" ? "med" : "low"}`}>{row?.severity}</span>
                          </td>
                          <td>{row?.evidence}</td>
                          <td>
                            {row?.d3fendControls?.join(", ")}
                          </td>
                        </tr>
                      ))
                    }
                  </tbody>
                </table>
              </>
            ))

          }

          <div
            className="block surface"
            style={{ borderLeft: "3px solid var(--cyan)", marginTop: 14 }}
          >
            <div className="block-l">▸ How to read this page</div>
            <p
              style={{
                fontSize: 11,
                color: "var(--ink-mid)",
                lineHeight: "1.6",
              }}
            >
              For each row, ask your security team which of the listed D3FEND
              defences are already deployed against the customer estate. Where
              the answer is "yes for some, no for others," that gap is the
              prioritisation target. Where the answer is "fully deployed," the
              finding is monitorable rather than urgent. The point is to
              convert attacker-side intelligence into a defender-side
              checklist.
            </p>
          </div>
        </div>
        {/* <div className="page-footer">
          <div>Appendix G · Defensive Coverage Map</div>
          <div>24 / 32</div>
        </div> */}
      </section>
      {/* ============ APPENDIX G3 · CREDENTIAL EXPOSURE TIMELINE ============ */}
      <section className="page" data-screen-label="Credential Timeline">
        {/* <div className="page-header">
          <img
            src="/img/k2k-horizon-logo-dark.svg"
            className="logo-mini"
            alt="Infosec K2K"
          />
          <div className="hdr-meta">
            Westfalen · 2026.04.28 · Confidential
          </div>
        </div> */}
        <div className="page-body">
          <div className="app-head">
            <div>
              <div className="app-eyebrow">Appendix H</div>
              <div className="app-title">Credential Exposure Timeline</div>
              <div className="app-sub">
                Year-by-year volume of breach incidents touching westfalen.com
                identities. Read left to right: legacy reuse risk on the left,
                infostealer-era exposure on the right.
              </div>
            </div>
            <div className="app-no">H · Timeline</div>
          </div>
          <div className="block" style={{ background: "var(--surface)" }}>
            <div
              style={{
                display: "flex",
                alignItems: "flex-end",
                gap: 10,
                height: 200,
                padding: "20px 8px 4px",
                borderBottom: "1px solid var(--border)",
              }}
            >
              {/* Bars sized proportional to incident counts; max = 19 */}
              <div
                style={{
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                }}
              >
                <div
                  style={{
                    width: "80%",
                    height: "5%",
                    background: "var(--ink-muted)",
                    borderRadius: "3px 3px 0 0",
                  }}
                />
                <div
                  style={{
                    fontSize: 11,
                    fontWeight: 600,
                    color: "var(--ink)",
                    marginTop: 6,
                  }}
                >
                  1
                </div>
                <div
                  style={{
                    fontSize: "9.5px",
                    color: "var(--ink-muted)",
                    fontWeight: 500,
                  }}
                >
                  2011
                </div>
              </div>
              <div
                style={{
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                }}
              >
                <div
                  style={{
                    width: "80%",
                    height: "5%",
                    background: "var(--ink-muted)",
                    borderRadius: "3px 3px 0 0",
                  }}
                />
                <div
                  style={{
                    fontSize: 11,
                    fontWeight: 600,
                    color: "var(--ink)",
                    marginTop: 6,
                  }}
                >
                  1
                </div>
                <div
                  style={{
                    fontSize: "9.5px",
                    color: "var(--ink-muted)",
                    fontWeight: 500,
                  }}
                >
                  2015
                </div>
              </div>
              <div
                style={{
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                }}
              >
                <div
                  style={{
                    width: "80%",
                    height: "5%",
                    background: "var(--ink-muted)",
                    borderRadius: "3px 3px 0 0",
                  }}
                />
                <div
                  style={{
                    fontSize: 11,
                    fontWeight: 600,
                    color: "var(--ink)",
                    marginTop: 6,
                  }}
                >
                  1
                </div>
                <div
                  style={{
                    fontSize: "9.5px",
                    color: "var(--ink-muted)",
                    fontWeight: 500,
                  }}
                >
                  2017
                </div>
              </div>
              <div
                style={{
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                }}
              >
                <div
                  style={{
                    width: "80%",
                    height: "47%",
                    background: "#7DC242",
                    borderRadius: "3px 3px 0 0",
                  }}
                />
                <div
                  style={{
                    fontSize: 11,
                    fontWeight: 600,
                    color: "var(--ink)",
                    marginTop: 6,
                  }}
                >
                  9
                </div>
                <div
                  style={{
                    fontSize: "9.5px",
                    color: "var(--ink-muted)",
                    fontWeight: 500,
                  }}
                >
                  2018
                </div>
              </div>
              <div
                style={{
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                }}
              >
                <div
                  style={{
                    width: "80%",
                    height: "42%",
                    background: "#7DC242",
                    borderRadius: "3px 3px 0 0",
                  }}
                />
                <div
                  style={{
                    fontSize: 11,
                    fontWeight: 600,
                    color: "var(--ink)",
                    marginTop: 6,
                  }}
                >
                  8
                </div>
                <div
                  style={{
                    fontSize: "9.5px",
                    color: "var(--ink-muted)",
                    fontWeight: 500,
                  }}
                >
                  2019
                </div>
              </div>
              <div
                style={{
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                }}
              >
                <div
                  style={{
                    width: "80%",
                    height: "21%",
                    background: "var(--cyan)",
                    borderRadius: "3px 3px 0 0",
                  }}
                />
                <div
                  style={{
                    fontSize: 11,
                    fontWeight: 600,
                    color: "var(--ink)",
                    marginTop: 6,
                  }}
                >
                  4
                </div>
                <div
                  style={{
                    fontSize: "9.5px",
                    color: "var(--ink-muted)",
                    fontWeight: 500,
                  }}
                >
                  2020
                </div>
              </div>
              <div
                style={{
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                }}
              >
                <div
                  style={{
                    width: "80%",
                    height: "32%",
                    background: "var(--cyan)",
                    borderRadius: "3px 3px 0 0",
                  }}
                />
                <div
                  style={{
                    fontSize: 11,
                    fontWeight: 600,
                    color: "var(--ink)",
                    marginTop: 6,
                  }}
                >
                  6
                </div>
                <div
                  style={{
                    fontSize: "9.5px",
                    color: "var(--ink-muted)",
                    fontWeight: 500,
                  }}
                >
                  2021
                </div>
              </div>
              <div
                style={{
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                }}
              >
                <div
                  style={{
                    width: "80%",
                    height: "5%",
                    background: "var(--cyan)",
                    borderRadius: "3px 3px 0 0",
                  }}
                />
                <div
                  style={{
                    fontSize: 11,
                    fontWeight: 600,
                    color: "var(--ink)",
                    marginTop: 6,
                  }}
                >
                  1
                </div>
                <div
                  style={{
                    fontSize: "9.5px",
                    color: "var(--ink-muted)",
                    fontWeight: 500,
                  }}
                >
                  2023
                </div>
              </div>
              <div
                style={{
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                }}
              >
                <div
                  style={{
                    width: "80%",
                    height: "100%",
                    background: "#C9303A",
                    borderRadius: "3px 3px 0 0",
                  }}
                />
                <div
                  style={{
                    fontSize: 11,
                    fontWeight: 600,
                    color: "var(--ink)",
                    marginTop: 6,
                  }}
                >
                  19
                </div>
                <div
                  style={{
                    fontSize: "9.5px",
                    color: "var(--ink-muted)",
                    fontWeight: 500,
                  }}
                >
                  2024
                </div>
              </div>
              <div
                style={{
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                }}
              >
                <div
                  style={{
                    width: "80%",
                    height: "47%",
                    background: "#C9303A",
                    borderRadius: "3px 3px 0 0",
                  }}
                />
                <div
                  style={{
                    fontSize: 11,
                    fontWeight: 600,
                    color: "var(--ink)",
                    marginTop: 6,
                  }}
                >
                  9
                </div>
                <div
                  style={{
                    fontSize: "9.5px",
                    color: "var(--ink-muted)",
                    fontWeight: 500,
                  }}
                >
                  2025
                </div>
              </div>
              <div
                style={{
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                }}
              >
                <div
                  style={{
                    width: "80%",
                    height: "5%",
                    background: "#C9303A",
                    borderRadius: "3px 3px 0 0",
                  }}
                />
                <div
                  style={{
                    fontSize: 11,
                    fontWeight: 600,
                    color: "var(--ink)",
                    marginTop: 6,
                  }}
                >
                  1
                </div>
                <div
                  style={{
                    fontSize: "9.5px",
                    color: "var(--ink-muted)",
                    fontWeight: 500,
                  }}
                >
                  2026
                </div>
              </div>
            </div>
            <div
              style={{
                display: "flex",
                gap: 18,
                fontSize: "10.5px",
                color: "var(--ink-mid)",
                marginTop: 14,
                padding: "0 8px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <span
                  style={{
                    width: 10,
                    height: 10,
                    background: "var(--ink-muted)",
                    borderRadius: 2,
                    display: "inline-block",
                  }}
                />
                Legacy data-broker era (2011–2017)
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <span
                  style={{
                    width: 10,
                    height: 10,
                    background: "#7DC242",
                    borderRadius: 2,
                    display: "inline-block",
                  }}
                />
                Mass-breach era (2018–2019)
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <span
                  style={{
                    width: 10,
                    height: 10,
                    background: "var(--cyan)",
                    borderRadius: 2,
                    display: "inline-block",
                  }}
                />
                Combolist era (2020–2023)
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <span
                  style={{
                    width: 10,
                    height: 10,
                    background: "#C9303A",
                    borderRadius: 2,
                    display: "inline-block",
                  }}
                />
                Infostealer era (2024–2026)
              </div>
            </div>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 14,
              marginTop: 14,
            }}
          >
            <div className="block">
              <div className="block-l">▸ Reading the curve</div>
              <p
                style={{
                  fontSize: 11,
                  color: "var(--ink-mid)",
                  lineHeight: "1.6",
                }}
              >
                The 2024 spike (19 incidents in a single year) reflects the
                wider European pivot to infostealer-derived credential trade.
                Three of Westfalen's exposed identities surface in stealer
                logs from 2024 to 2025, pointing at endpoint compromise rather
                than upstream breach. The 2018–2019 cluster represents legacy
                bulk dumps and is reuse risk only.
              </p>
            </div>
            <div className="block">
              <div className="block-l">▸ Implication for response</div>
              <p
                style={{
                  fontSize: 11,
                  color: "var(--ink-mid)",
                  lineHeight: "1.6",
                }}
              >
                Recent rows (2024 onward) demand EDR investigation on the
                source endpoint. Older rows demand credential rotation only.
                Splitting remediation along this line keeps incident-response
                capacity focused where it matters: the three identities that
                touched stealer-log sources from 2023 onward.
              </p>
            </div>
          </div>
          <div
            className="block surface"
            style={{ marginTop: 14, borderLeft: "3px solid var(--cyan)" }}
          >
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                fontSize: 11,
              }}
            >
              <thead>
                <tr>
                  <th
                    style={{
                      textAlign: "left",
                      padding: "6px 8px",
                      color: "var(--ink-muted)",
                      fontSize: 10,
                      letterSpacing: "0.10em",
                      textTransform: "uppercase",
                      fontWeight: 500,
                    }}
                  >
                    Era
                  </th>
                  <th
                    style={{
                      textAlign: "right",
                      padding: "6px 8px",
                      color: "var(--ink-muted)",
                      fontSize: 10,
                      letterSpacing: "0.10em",
                      textTransform: "uppercase",
                      fontWeight: 500,
                    }}
                  >
                    Incidents
                  </th>
                  <th
                    style={{
                      textAlign: "right",
                      padding: "6px 8px",
                      color: "var(--ink-muted)",
                      fontSize: 10,
                      letterSpacing: "0.10em",
                      textTransform: "uppercase",
                      fontWeight: 500,
                    }}
                  >
                    Share
                  </th>
                  <th
                    style={{
                      textAlign: "right",
                      padding: "6px 8px",
                      color: "var(--ink-muted)",
                      fontSize: 10,
                      letterSpacing: "0.10em",
                      textTransform: "uppercase",
                      fontWeight: 500,
                    }}
                  >
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderTop: "1px solid var(--border)" }}>
                  <td style={{ padding: "6px 8px" }}>
                    Legacy data-broker (2011–2017)
                  </td>
                  <td style={{ textAlign: "right", padding: "6px 8px" }}>
                    3
                  </td>
                  <td style={{ textAlign: "right", padding: "6px 8px" }}>
                    5%
                  </td>
                  <td
                    style={{
                      textAlign: "right",
                      padding: "6px 8px",
                      color: "var(--ink)",
                    }}
                  >
                    Rotate, monitor
                  </td>
                </tr>
                <tr style={{ borderTop: "1px solid var(--border)" }}>
                  <td style={{ padding: "6px 8px" }}>
                    Mass breach (2018–2019)
                  </td>
                  <td style={{ textAlign: "right", padding: "6px 8px" }}>
                    17
                  </td>
                  <td style={{ textAlign: "right", padding: "6px 8px" }}>
                    29%
                  </td>
                  <td
                    style={{
                      textAlign: "right",
                      padding: "6px 8px",
                      color: "var(--ink)",
                    }}
                  >
                    Rotate
                  </td>
                </tr>
                <tr style={{ borderTop: "1px solid var(--border)" }}>
                  <td style={{ padding: "6px 8px" }}>
                    Combolist (2020–2023)
                  </td>
                  <td style={{ textAlign: "right", padding: "6px 8px" }}>
                    11
                  </td>
                  <td style={{ textAlign: "right", padding: "6px 8px" }}>
                    19%
                  </td>
                  <td
                    style={{
                      textAlign: "right",
                      padding: "6px 8px",
                      color: "var(--ink)",
                    }}
                  >
                    Rotate, monitor
                  </td>
                </tr>
                <tr style={{ borderTop: "1px solid var(--border)" }}>
                  <td
                    style={{ padding: "6px 8px", color: "var(--poor-text)" }}
                  >
                    <strong>Infostealer (2024–2026)</strong>
                  </td>
                  <td
                    style={{
                      textAlign: "right",
                      padding: "6px 8px",
                      color: "var(--poor-text)",
                    }}
                  >
                    <strong>29</strong>
                  </td>
                  <td
                    style={{
                      textAlign: "right",
                      padding: "6px 8px",
                      color: "var(--poor-text)",
                    }}
                  >
                    <strong>49%</strong>
                  </td>
                  <td
                    style={{
                      textAlign: "right",
                      padding: "6px 8px",
                      color: "var(--poor-text)",
                    }}
                  >
                    <strong>EDR sweep + reset + FIDO2</strong>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        {/* <div className="page-footer">
          <div>Appendix H · Credential Exposure Timeline</div>
          <div>25 / 32</div>
        </div> */}
      </section>
      {/* ============ APPENDIX G4 · BRAND &amp; IDENTITY FOOTPRINT ============ */}
      <section
        className="page"
        data-screen-label="Brand & Identity Footprint"
      >
        {/* <div className="page-header">
          <img
            src="/img/k2k-horizon-logo-dark.svg"
            className="logo-mini"
            alt="Infosec K2K"
          />
          <div className="hdr-meta">
            Westfalen · 2026.04.28 · Confidential
          </div>
        </div> */}
        <div className="page-body">
          <div className="app-head">
            <div>
              <div className="app-eyebrow">Appendix I</div>
              <div className="app-title">
                Brand &amp; Identity Footprint Beyond DNS
              </div>
              <div className="app-sub">
                Public surfaces where the Westfalen brand can be impersonated
                or the narrative pretext can be primed. Coverage is broader
                than DNS lookalikes alone; each category is sourced from the
                open-collection corpus.
              </div>
            </div>
            <div className="app-no">I · Footprint</div>
          </div>
          <div className="subhead">G.4.1 Surfaces Observed</div>
          <table className="tbl">
            <thead>
              <tr>
                <th style={{ width: "18%" }}>Surface</th>
                <th style={{ width: "14%" }}>Records</th>
                <th style={{ width: "18%" }}>Risk Tag</th>
                <th>Sample observation</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Mobile App Stores</td>
                <td>1</td>
                <td>
                  <span className="pill med">Monitor</span>
                </td>
                <td>
                  "Westfalen Mobil" listed on Apple App Store; verify
                  publisher chain and review velocity
                </td>
              </tr>
              <tr>
                <td>Employer Review (Glassdoor)</td>
                <td>2</td>
                <td>
                  <span className="pill med">Pretext risk</span>
                </td>
                <td>
                  3.2 rating with 18 anonymous reviews; recruitment-themed
                  phishing pretext available
                </td>
              </tr>
              <tr>
                <td>Social (Facebook)</td>
                <td>1</td>
                <td>
                  <span className="pill info">Low</span>
                </td>
                <td>
                  "@westfalennorthamerica" page; likely legitimate, confirm
                  ownership and verification state
                </td>
              </tr>
              <tr>
                <td>Reddit Threads</td>
                <td>5</td>
                <td>
                  <span className="pill info">Low</span>
                </td>
                <td>
                  Discussions referencing Nordrhein-Westfalen and SMS
                  Westfalen; mostly off-topic noise
                </td>
              </tr>
              <tr>
                <td>Local Reviews (Yelp, TripAdvisor, Booking)</td>
                <td>4</td>
                <td>
                  <span className="pill info">Low</span>
                </td>
                <td>
                  Westfalenhof Rahden, Westfalen Hof Golden, Hotel
                  Westfalenhaus; not related to Westfalen AG
                </td>
              </tr>
              <tr>
                <td>Trustpilot (Westfalia EU)</td>
                <td>1</td>
                <td>
                  <span className="pill med">Disambiguation</span>
                </td>
                <td>
                  1410 reviews of westfalia.eu; brand-collision risk for
                  customers searching "Westfalen"
                </td>
              </tr>
              <tr>
                <td>Consumer Scam Alert (Polizei NRW)</td>
                <td>1</td>
                <td>
                  <span className="pill crit">Pretext risk</span>
                </td>
                <td>
                  Door-to-door cable-connection scam alert in NRW; usable by
                  attackers as a credibility hook
                </td>
              </tr>
              <tr>
                <td>
                  Litigation &amp; Regulatory (EUR-Lex, climate, antitrust)
                </td>
                <td>6</td>
                <td>
                  <span className="pill crit">Pretext risk</span>
                </td>
                <td>
                  Case T-303/02 cartel ruling; DUH v. NRW climate case; Court
                  of Justice class-action procedural files
                </td>
              </tr>
              <tr>
                <td>Domain Reputation (ScamAdviser)</td>
                <td>1</td>
                <td>
                  <span className="pill info">Low</span>
                </td>
                <td>
                  westfalen.com queried for legitimacy; routine monitoring
                  indicator
                </td>
              </tr>
              <tr>
                <td>Open-Web Reuse (West Elm, hotels in NRW)</td>
                <td>9</td>
                <td>
                  <span className="pill info">Noise</span>
                </td>
                <td>
                  Generic "Westfalen" mentions excluded from validated risk
                  after entity filtering
                </td>
              </tr>
            </tbody>
          </table>
          <p
            style={{
              fontSize: "10.5px",
              color: "var(--ink-muted)",
              lineHeight: "1.55",
              marginTop: 8,
            }}
          >
            30 raw records surfaced; 5 validated as relevant to Westfalen AG
            after entity disambiguation. Remaining 25 records carried but
            flagged as noise.
          </p>
          <div className="subhead">
            G.4.2 Surfaces NOT Yet Observed (collection gap)
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 12,
              fontSize: 11,
              color: "var(--ink-mid)",
              lineHeight: "1.6",
            }}
          >
            <div className="block">
              <div className="block-l" style={{ color: "var(--ink-mid)" }}>
                ▸ Recommend extending coverage to
              </div>
              <ul style={{ listStyle: "none", padding: 0, marginTop: 4 }}>
                <li style={{ padding: "3px 0" }}>
                  LinkedIn impersonation (fake recruiter accounts using
                  Westfalen identity)
                </li>
                <li style={{ padding: "3px 0" }}>
                  X / Twitter handles claiming Westfalen affiliation
                </li>
                <li style={{ padding: "3px 0" }}>
                  GitHub / GitLab repositories using @westfalen.com email
                  addresses
                </li>
                <li style={{ padding: "3px 0" }}>
                  Paste sites (Pastebin, GitHub Gists, Doxbin)
                </li>
                <li style={{ padding: "3px 0" }}>
                  Newly-issued TLS certificates referencing the brand (CT log
                  monitoring)
                </li>
              </ul>
            </div>
            <div className="block">
              <div className="block-l" style={{ color: "var(--ink-mid)" }}>
                ▸ What we did look at, no signal found
              </div>
              <ul style={{ listStyle: "none", padding: 0, marginTop: 4 }}>
                <li style={{ padding: "3px 0" }}>
                  Forum / Telegram / IAB-board chatter (Tier 2 closed
                  channels): 0 observations
                </li>
                <li style={{ padding: "3px 0" }}>
                  Threat-intelligence reputation feeds (VirusTotal, Talos): 0
                  malicious, 0 suspicious
                </li>
                <li style={{ padding: "3px 0" }}>
                  DNSBL listings for primary mail IP: clean
                </li>
                <li style={{ padding: "3px 0" }}>
                  DNSBL listings for primary A-record IP: clean
                </li>
              </ul>
            </div>
          </div>
        </div>
        {/* <div className="page-footer">
          <div>Appendix I · Brand &amp; Identity Footprint</div>
          <div>26 / 32</div>
        </div> */}
      </section>
      {/* ============ APPENDIX G5 · SOURCE CONFIDENCE &amp; COVERAGE ============ */}
      <section
        className="page"
        data-screen-label="Source Confidence & Coverage"
      >
        {/* <div className="page-header">
          <img
            src="/img/k2k-horizon-logo-dark.svg"
            className="logo-mini"
            alt="Infosec K2K"
          />
          <div className="hdr-meta">
            Westfalen · 2026.04.28 · Confidential
          </div>
        </div> */}
        <div className="page-body">
          <div className="app-head">
            <div>
              <div className="app-eyebrow">Appendix J</div>
              <div className="app-title">
                Source Confidence &amp; Coverage Decoder
              </div>
              <div className="app-sub">
                Every finding in this report carries an Admiralty rating. This
                page decodes the rating system and shows what was searched in
                each tier of source.
              </div>
            </div>
            <div className="app-no">J · Confidence</div>
          </div>
          <div className="subhead">
            G.5.1 Admiralty Code: Source Reliability (letter)
          </div>
          <table className="tbl">
            <thead>
              <tr>
                <th style={{ width: "6%" }}>Code</th>
                <th style={{ width: "24%" }}>Reliability</th>
                <th>Definition used in this report</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <strong style={{ color: "var(--green-text)" }}>A</strong>
                </td>
                <td>Completely reliable</td>
                <td>
                  Direct first-party source: DNS responses, CT logs, public
                  regulator filings, official customer-named records.
                </td>
              </tr>
              <tr>
                <td>
                  <strong style={{ color: "var(--green-text)" }}>B</strong>
                </td>
                <td>Usually reliable</td>
                <td>
                  Established commercial breach partners, mature OSINT tooling
                  vendors, recognised security-research bodies.
                </td>
              </tr>
              <tr>
                <td>
                  <strong style={{ color: "#9A6B00" }}>C</strong>
                </td>
                <td>Fairly reliable</td>
                <td>
                  Single-source media reports, Reddit/Glassdoor user content
                  with corroboration, OSINT aggregators.
                </td>
              </tr>
              <tr>
                <td>
                  <strong style={{ color: "var(--high-text)" }}>D</strong>
                </td>
                <td>Not usually reliable</td>
                <td>
                  Anonymous forums, unverified Telegram channels (carried for
                  context only).
                </td>
              </tr>
              <tr>
                <td>
                  <strong style={{ color: "var(--poor-text)" }}>E</strong>
                </td>
                <td>Unreliable</td>
                <td>
                  Known-poor sources retained for completeness; not used as
                  the basis of a critical finding.
                </td>
              </tr>
              <tr>
                <td>F</td>
                <td>Reliability cannot be judged</td>
                <td>
                  New or anonymous source with no track record; flagged for
                  human review before action.
                </td>
              </tr>
            </tbody>
          </table>
          <div className="subhead">
            G.5.2 Admiralty Code: Information Credibility (digit)
          </div>
          <table className="tbl">
            <thead>
              <tr>
                <th style={{ width: "6%" }}>Code</th>
                <th style={{ width: "24%" }}>Credibility</th>
                <th>Definition used in this report</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <strong style={{ color: "var(--green-text)" }}>1</strong>
                </td>
                <td>Confirmed</td>
                <td>
                  Independently confirmed by a separate, reliable source.
                </td>
              </tr>
              <tr>
                <td>
                  <strong style={{ color: "var(--green-text)" }}>2</strong>
                </td>
                <td>Probably true</td>
                <td>
                  Logical and consistent with other observations; likely true.
                </td>
              </tr>
              <tr>
                <td>
                  <strong style={{ color: "#9A6B00" }}>3</strong>
                </td>
                <td>Possibly true</td>
                <td>
                  Plausible but not corroborated; treat as a working
                  hypothesis.
                </td>
              </tr>
              <tr>
                <td>
                  <strong style={{ color: "var(--high-text)" }}>4</strong>
                </td>
                <td>Doubtful</td>
                <td>
                  Inconsistent with established facts; verify before action.
                </td>
              </tr>
              <tr>
                <td>
                  <strong style={{ color: "var(--poor-text)" }}>5</strong>
                </td>
                <td>Improbable</td>
                <td>Contradicted by other reliable evidence.</td>
              </tr>
              <tr>
                <td>6</td>
                <td>Cannot be judged</td>
                <td>No basis to evaluate; carried for completeness only.</td>
              </tr>
            </tbody>
          </table>
          <div className="subhead">G.5.3 Tier-2 Closed-Channel Coverage</div>
          <div
            className="block surface"
            style={{ borderLeft: "3px solid var(--cyan)" }}
          >
            <p
              style={{
                fontSize: 11,
                color: "var(--ink-mid)",
                lineHeight: "1.6",
                marginBottom: 10,
              }}
            >
              <strong style={{ color: "var(--ink)" }}>
                We searched. We found nothing. Here is what we searched.
              </strong>
            </p>
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                fontSize: "10.5px",
              }}
            >
              <thead>
                <tr>
                  <th
                    style={{
                      textAlign: "left",
                      padding: "5px 8px",
                      color: "var(--ink-muted)",
                      fontSize: 10,
                      letterSpacing: "0.10em",
                      textTransform: "uppercase",
                      fontWeight: 500,
                    }}
                  >
                    Channel class
                  </th>
                  <th
                    style={{
                      textAlign: "left",
                      padding: "5px 8px",
                      color: "var(--ink-muted)",
                      fontSize: 10,
                      letterSpacing: "0.10em",
                      textTransform: "uppercase",
                      fontWeight: 500,
                    }}
                  >
                    Coverage
                  </th>
                  <th
                    style={{
                      textAlign: "right",
                      padding: "5px 8px",
                      color: "var(--ink-muted)",
                      fontSize: 10,
                      letterSpacing: "0.10em",
                      textTransform: "uppercase",
                      fontWeight: 500,
                    }}
                  >
                    Observations
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderTop: "1px solid var(--border)" }}>
                  <td style={{ padding: "5px 8px" }}>
                    Invite-only forums (Russian / Western)
                  </td>
                  <td style={{ padding: "5px 8px" }}>
                    Continuous monitoring via partner
                  </td>
                  <td style={{ textAlign: "right", padding: "5px 8px" }}>
                    0
                  </td>
                </tr>
                <tr style={{ borderTop: "1px solid var(--border)" }}>
                  <td style={{ padding: "5px 8px" }}>
                    Telegram channels (Cl0p, ALPHV, BlackBasta affiliates)
                  </td>
                  <td style={{ padding: "5px 8px" }}>Crawled at scan time</td>
                  <td style={{ textAlign: "right", padding: "5px 8px" }}>
                    0
                  </td>
                </tr>
                <tr style={{ borderTop: "1px solid var(--border)" }}>
                  <td style={{ padding: "5px 8px" }}>
                    Initial Access Broker listing boards
                  </td>
                  <td style={{ padding: "5px 8px" }}>Sampled at scan time</td>
                  <td style={{ textAlign: "right", padding: "5px 8px" }}>
                    0
                  </td>
                </tr>
                <tr style={{ borderTop: "1px solid var(--border)" }}>
                  <td style={{ padding: "5px 8px" }}>
                    Paste / leak repositories
                  </td>
                  <td style={{ padding: "5px 8px" }}>Indexed corpus</td>
                  <td style={{ textAlign: "right", padding: "5px 8px" }}>
                    0
                  </td>
                </tr>
                <tr style={{ borderTop: "1px solid var(--border)" }}>
                  <td style={{ padding: "5px 8px" }}>
                    Threat-intel reputation feeds (VirusTotal, Talos)
                  </td>
                  <td style={{ padding: "5px 8px" }}>
                    Queried per IP and per domain
                  </td>
                  <td style={{ textAlign: "right", padding: "5px 8px" }}>
                    0 malicious, 0 suspicious
                  </td>
                </tr>
              </tbody>
            </table>
            <p
              style={{
                fontSize: "10.5px",
                color: "var(--ink-muted)",
                lineHeight: "1.55",
                marginTop: 10,
              }}
            >
              <strong>Important caveat:</strong> zero observations means zero
              observed in the channels above during the collection window. It
              does not prove absence. Westfalen-specific chatter may exist in
              channels not yet covered (private-trust forums, encrypted DMs);
              those become available under bespoke Tier-3 collection if scope
              allows.
            </p>
          </div>
          <div className="subhead">
            G.5.4 Evidence Volume by Confidence Level
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4,1fr)",
              gap: 8,
            }}
          >
            <div className="tile">
              <div className="tile-num cyan">334</div>
              <div className="tile-label">Total evidence records</div>
            </div>
            <div className="tile">
              <div className="tile-num cyan">334</div>
              <div className="tile-label">High-confidence (≥0.7)</div>
            </div>
            <div className="tile">
              <div className="tile-num cyan">30</div>
              <div className="tile-label">Sentiment risk records</div>
            </div>
            <div className="tile">
              <div className="tile-num cyan">30</div>
              <div className="tile-label">News articles</div>
            </div>
          </div>
        </div>
        {/* <div className="page-footer">
          <div>Appendix J · Source Confidence &amp; Coverage</div>
          <div>27 / 32</div>
        </div> */}
      </section>
      {/* ============ APPENDIX H · INDICATORS OF COMPROMISE (IOC) ============ */}
      <section className="page" data-screen-label="25 Appendix H · IOC">
        {/* <div className="page-header">
          <img
            src="/img/k2k-horizon-logo-dark.svg"
            className="logo-mini"
            alt="Infosec K2K"
          />
          <div className="hdr-meta">
            Westfalen · 2026.04.28 · Confidential
          </div>
        </div> */}
        <div className="page-body">
          <div className="app-head">
            <div>
              <div className="app-eyebrow">Appendix K</div>
              <div className="app-title">
                Indicators of Compromise (IOC) Pack
              </div>
              <div className="app-sub">
                Consolidated, machine-ingestible artefacts. Each row carries
                type, value, source, confidence, and recommended action.
                Suitable for SIEM/SOAR import.
              </div>
            </div>
            <div className="app-no">K · IOC</div>
          </div>
          <div className="subhead">
            H.1 Compromised Identities (passwords recovered)
          </div>
          <table className="tbl">
            <thead>
              <tr>
                <th style={{ width: "6%" }}>#</th>
                <th>Email</th>
                <th style={{ width: "18%" }}>Password (masked)</th>
                <th style={{ width: "18%" }}>Sources</th>
                <th style={{ width: "14%" }}>Most recent</th>
                <th style={{ width: "14%" }}>Action</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1</td>
                <td className="mono-cell">h.beereboom@westfalen.com</td>
                <td className="mono-cell">R8••••••%</td>
                <td>8 stealer + combolist sources</td>
                <td>2025-04-11</td>
                <td>
                  <span className="pill crit">Reset + FIDO2</span>
                </td>
              </tr>
              <tr>
                <td>2</td>
                <td className="mono-cell">j.debnar@westfalen.com</td>
                <td className="mono-cell">92••••••d</td>
                <td>Collection1, Cit0Day</td>
                <td>2020-11-04</td>
                <td>
                  <span className="pill crit">Reset + FIDO2</span>
                </td>
              </tr>
              <tr>
                <td>3</td>
                <td className="mono-cell">h.steenman@westfalen.com</td>
                <td className="mono-cell">lh•••••F</td>
                <td>Cit0Day</td>
                <td>2020-11-04</td>
                <td>
                  <span className="pill crit">Reset + FIDO2</span>
                </td>
              </tr>
            </tbody>
          </table>
          <div className="subhead">
            H.2 Lookalike Domains (defensive blocklist)
          </div>
          <table className="tbl">
            <thead>
              <tr>
                <th style={{ width: "24%" }}>Domain</th>
                <th style={{ width: "14%" }}>Technique</th>
                <th style={{ width: "10%" }}>Risk</th>
                <th style={{ width: "10%" }}>MX</th>
                <th>Notes</th>
                <th style={{ width: "14%" }}>Action</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="mono-cell">westfale.com</td>
                <td>Omission</td>
                <td>
                  <span className="pill high">66</span>
                </td>
                <td>Active</td>
                <td>Edit-distance 1, can send and receive email</td>
                <td>
                  <span className="pill crit">Block + watch</span>
                </td>
              </tr>
              <tr>
                <td className="mono-cell">westfallen.com</td>
                <td>Repetition</td>
                <td>
                  <span className="pill high">60</span>
                </td>
                <td>Active</td>
                <td>Edit-distance 1, double-L invisible to readers</td>
                <td>
                  <span className="pill crit">Block + watch</span>
                </td>
              </tr>
              <tr>
                <td className="mono-cell">westfalon.com</td>
                <td>Vowel-swap</td>
                <td>
                  <span className="pill med">58</span>
                </td>
                <td>Active</td>
                <td>Edit-distance 1, email-capable</td>
                <td>
                  <span className="pill med">Block</span>
                </td>
              </tr>
              <tr>
                <td className="mono-cell">west.falen.com</td>
                <td>Subdomain</td>
                <td>
                  <span className="pill low">21</span>
                </td>
                <td>None</td>
                <td>A record only, lower impersonation risk</td>
                <td>
                  <span className="pill info">Monitor</span>
                </td>
              </tr>
            </tbody>
          </table>
          <div className="subhead">
            H.3 Notable Exposed Services (login + admin surface)
          </div>
          <table className="tbl">
            <thead>
              <tr>
                <th style={{ width: "30%" }}>Subdomain</th>
                <th style={{ width: "18%" }}>IP</th>
                <th style={{ width: "18%" }}>Hosting</th>
                <th style={{ width: "10%" }}>Status</th>
                <th>Recommendation</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="mono-cell">mc.westfalen.com</td>
                <td className="mono-cell">20.86.48.136</td>
                <td>Azure (NL)</td>
                <td>
                  <span className="pill high">200</span>
                </td>
                <td>
                  "Westfalen AG Login" portal exposed; credential-stuffing
                  target
                </td>
              </tr>
              <tr>
                <td className="mono-cell">paste.westfalen.com</td>
                <td className="mono-cell">139.28.245.30</td>
                <td>OEDIV (DE)</td>
                <td>
                  <span className="pill med">Internal</span>
                </td>
                <td>
                  Paste service; validate purpose, can leak internal data
                </td>
              </tr>
              <tr>
                <td className="mono-cell">gpt.westfalen.com</td>
                <td className="mono-cell">108.142.57.137</td>
                <td>Azure (NL)</td>
                <td>
                  <span className="pill high">200</span>
                </td>
                <td>
                  AI/LLM service plus dev/qas/alt variants; review access
                  controls
                </td>
              </tr>
              <tr>
                <td className="mono-cell">id.westfalen.com</td>
                <td className="mono-cell">104.21.66.196</td>
                <td>Cloudflare</td>
                <td>
                  <span className="pill high">200</span>
                </td>
                <td>
                  Identity provider; ensure MFA and conditional access
                  enforced
                </td>
              </tr>
              <tr>
                <td className="mono-cell">hub.staging.westfalen.com</td>
                <td className="mono-cell">3.68.44.174</td>
                <td>AWS (DE)</td>
                <td>
                  <span className="pill med">200</span>
                </td>
                <td>
                  Staging environment publicly reachable; restrict to VPN
                </td>
              </tr>
            </tbody>
          </table>
          <div className="subhead">
            H.4 Breach Sources Observed (top 12 of 25)
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 14,
            }}
          >
            <table className="tbl">
              <thead>
                <tr>
                  <th>Source</th>
                  <th style={{ width: "18%" }}>Records</th>
                  <th style={{ width: "14%" }}>Recent</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>DemandScience</td>
                  <td>17</td>
                  <td>No</td>
                </tr>
                <tr>
                  <td>BVD</td>
                  <td>6</td>
                  <td>No</td>
                </tr>
                <tr>
                  <td>Apollo</td>
                  <td>4</td>
                  <td>No</td>
                </tr>
                <tr>
                  <td>MyFitnessPal</td>
                  <td>4</td>
                  <td>No</td>
                </tr>
                <tr>
                  <td>Synthient Credential Stuffing</td>
                  <td>3</td>
                  <td>No</td>
                </tr>
                <tr>
                  <td>Cit0Day</td>
                  <td>3</td>
                  <td>No</td>
                </tr>
              </tbody>
            </table>
            <table className="tbl">
              <thead>
                <tr>
                  <th>Source</th>
                  <th style={{ width: "18%" }}>Records</th>
                  <th style={{ width: "14%" }}>Recent</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Canva</td>
                  <td>3</td>
                  <td>No</td>
                </tr>
                <tr>
                  <td>Under Armour</td>
                  <td>2</td>
                  <td>
                    <span className="pill poor">Yes</span>
                  </td>
                </tr>
                <tr>
                  <td>Collection1</td>
                  <td>2</td>
                  <td>No</td>
                </tr>
                <tr>
                  <td>Data Troll Stealer Logs</td>
                  <td>1</td>
                  <td>
                    <span className="pill poor">Yes</span>
                  </td>
                </tr>
                <tr>
                  <td>Odido</td>
                  <td>1</td>
                  <td>
                    <span className="pill poor">Yes</span>
                  </td>
                </tr>
                <tr>
                  <td>Naz API</td>
                  <td>1</td>
                  <td>No</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p
            style={{
              fontSize: "10.5px",
              color: "var(--ink-muted)",
              lineHeight: "1.55",
              marginTop: 8,
            }}
          >
            Full list (25 sources) provided as CSV alongside this report.
            "Recent" flag indicates exposure within the prior 12 months.
          </p>
        </div>
        {/* <div className="page-footer">
          <div>Appendix K · Indicators of Compromise</div>
          <div>28 / 32</div>
        </div> */}
      </section>
      {/* ============ APPENDIX I · GLOSSARY &amp; ACRONYMS ============ */}
      <section className="page" data-screen-label="26 Appendix I · Glossary">
        {/* <div className="page-header">
          <img
            src="/img/k2k-horizon-logo-dark.svg"
            className="logo-mini"
            alt="Infosec K2K"
          />
          <div className="hdr-meta">
            Westfalen · 2026.04.28 · Confidential
          </div>
        </div> */}
        <div className="page-body">
          <div className="app-head">
            <div>
              <div className="app-eyebrow">Appendix L</div>
              <div className="app-title">Glossary &amp; Acronyms</div>
              <div className="app-sub">
                Definitions of every technical term used in this report. For
                wider sharing with non-technical stakeholders.
              </div>
            </div>
            <div className="app-no">L · Glossary</div>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 24,
              fontSize: 11,
              lineHeight: "1.55",
              color: "var(--ink-mid)",
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: '"Manrope",sans-serif',
                  fontSize: "9.5px",
                  letterSpacing: "0.18em",
                  color: "var(--cyan-text)",
                  textTransform: "uppercase",
                  marginBottom: 8,
                  fontWeight: 500,
                  borderBottom: "1px solid var(--cyan)",
                  paddingBottom: 5,
                }}
              >
                A–F
              </div>
              <p
                style={{
                  padding: "5px 0",
                  borderBottom: "1px solid var(--border)",
                  margin: 0,
                }}
              >
                <strong style={{ color: "var(--ink)" }}>
                  Admiralty Code.
                </strong>{" "}
                NATO-style confidence rating combining source reliability
                (A–F) with information credibility (1–6). A1 is the highest
                grade.
              </p>
              <p
                style={{
                  padding: "5px 0",
                  borderBottom: "1px solid var(--border)",
                  margin: 0,
                }}
              >
                <strong style={{ color: "var(--ink)" }}>ATT&amp;CK.</strong>{" "}
                MITRE knowledge base of adversary tactics and techniques
                observed in the wild. Used to map findings to specific
                techniques (e.g. T1078 Valid Accounts).
              </p>
              <p
                style={{
                  padding: "5px 0",
                  borderBottom: "1px solid var(--border)",
                  margin: 0,
                }}
              >
                <strong style={{ color: "var(--ink)" }}>BEC.</strong> Business
                Email Compromise. Fraud carried out by impersonating a trusted
                internal or external party in email.
              </p>
              <p
                style={{
                  padding: "5px 0",
                  borderBottom: "1px solid var(--border)",
                  margin: 0,
                }}
              >
                <strong style={{ color: "var(--ink)" }}>BIMI.</strong> Brand
                Indicators for Message Identification. DNS-published logo
                policy that displays a brand logo next to authenticated email;
                requires DMARC at p=quarantine or stricter.
              </p>
              <p
                style={{
                  padding: "5px 0",
                  borderBottom: "1px solid var(--border)",
                  margin: 0,
                }}
              >
                <strong style={{ color: "var(--ink)" }}>BKA.</strong>{" "}
                Bundeskriminalamt. The German Federal Criminal Police Office.
              </p>
              <p
                style={{
                  padding: "5px 0",
                  borderBottom: "1px solid var(--border)",
                  margin: 0,
                }}
              >
                <strong style={{ color: "var(--ink)" }}>BSI.</strong>{" "}
                Bundesamt fur Sicherheit in der Informationstechnik. The
                German Federal Office for Information Security.
              </p>
              <p
                style={{
                  padding: "5px 0",
                  borderBottom: "1px solid var(--border)",
                  margin: 0,
                }}
              >
                <strong style={{ color: "var(--ink)" }}>CAA.</strong>{" "}
                Certification Authority Authorization. DNS record that
                restricts which CAs are permitted to issue TLS certificates
                for a domain.
              </p>
              <p
                style={{
                  padding: "5px 0",
                  borderBottom: "1px solid var(--border)",
                  margin: 0,
                }}
              >
                <strong style={{ color: "var(--ink)" }}>CT logs.</strong>{" "}
                Certificate Transparency logs. Append-only public records of
                every issued TLS certificate; useful for discovering
                subdomains and impersonation.
              </p>
              <p
                style={{
                  padding: "5px 0",
                  borderBottom: "1px solid var(--border)",
                  margin: 0,
                }}
              >
                <strong style={{ color: "var(--ink)" }}>D3FEND.</strong> MITRE
                knowledge graph of defensive techniques. Counterpart to
                ATT&amp;CK; each defence is mapped to the offensive techniques
                it neutralises.
              </p>
              <p
                style={{
                  padding: "5px 0",
                  borderBottom: "1px solid var(--border)",
                  margin: 0,
                }}
              >
                <strong style={{ color: "var(--ink)" }}>DKIM.</strong>{" "}
                DomainKeys Identified Mail. Cryptographic signature attached
                to outbound mail, validated against a DNS-published public
                key.
              </p>
              <p
                style={{
                  padding: "5px 0",
                  borderBottom: "1px solid var(--border)",
                  margin: 0,
                }}
              >
                <strong style={{ color: "var(--ink)" }}>DMARC.</strong>{" "}
                Domain-based Message Authentication, Reporting, and
                Conformance. Email policy combining SPF and DKIM;{" "}
                <code className="mono">p=none</code> reports only,{" "}
                <code className="mono">p=quarantine</code> sends suspicious
                mail to spam, <code className="mono">p=reject</code> blocks
                it.
              </p>
              <p
                style={{
                  padding: "5px 0",
                  borderBottom: "1px solid var(--border)",
                  margin: 0,
                }}
              >
                <strong style={{ color: "var(--ink)" }}>DNSSEC.</strong> DNS
                Security Extensions. Cryptographic chain (DS, DNSKEY, RRSIG
                records) that proves DNS responses have not been tampered
                with.
              </p>
              <p
                style={{
                  padding: "5px 0",
                  borderBottom: "1px solid var(--border)",
                  margin: 0,
                }}
              >
                <strong style={{ color: "var(--ink)" }}>DORA.</strong> Digital
                Operational Resilience Act. EU regulation on ICT risk
                management for financial entities; effective January 2025.
              </p>
              <p style={{ padding: "5px 0", margin: 0 }}>
                <strong style={{ color: "var(--ink)" }}>EDR.</strong> Endpoint
                Detection and Response. Agent-based defensive software running
                on workstations and servers.
              </p>
            </div>
            <div>
              <div
                style={{
                  fontFamily: '"Manrope",sans-serif',
                  fontSize: "9.5px",
                  letterSpacing: "0.18em",
                  color: "var(--cyan-text)",
                  textTransform: "uppercase",
                  marginBottom: 8,
                  fontWeight: 500,
                  borderBottom: "1px solid var(--cyan)",
                  paddingBottom: 5,
                }}
              >
                G–Z
              </div>
              <p
                style={{
                  padding: "5px 0",
                  borderBottom: "1px solid var(--border)",
                  margin: 0,
                }}
              >
                <strong style={{ color: "var(--ink)" }}>FIDO2.</strong> Open
                authentication standard combining a hardware security key with
                the WebAuthn browser API; resistant to phishing and credential
                stuffing.
              </p>
              <p
                style={{
                  padding: "5px 0",
                  borderBottom: "1px solid var(--border)",
                  margin: 0,
                }}
              >
                <strong style={{ color: "var(--ink)" }}>HIRR.</strong> HORIZON
                Index Reproducibility and Risk formula. Weighted combination
                of the five HORIZON layers:{" "}
                <code className="mono">
                  Hx0.10 + Ox0.25 + Rx0.30 + Ix0.20 + Zx0.15
                </code>
                .
              </p>
              <p
                style={{
                  padding: "5px 0",
                  borderBottom: "1px solid var(--border)",
                  margin: 0,
                }}
              >
                <strong style={{ color: "var(--ink)" }}>HORIZON.</strong>{" "}
                K2K-proprietary five-layer attack-chain decomposition:
                Harvestable, Operable, Reproducible, Intent-signal,
                Zero-friction pretext. Each layer scored 0–100.
              </p>
              <p
                style={{
                  padding: "5px 0",
                  borderBottom: "1px solid var(--border)",
                  margin: 0,
                }}
              >
                <strong style={{ color: "var(--ink)" }}>IAB.</strong> Initial
                Access Broker. Threat actor that sells access to compromised
                networks rather than exploiting them directly.
              </p>
              <p
                style={{
                  padding: "5px 0",
                  borderBottom: "1px solid var(--border)",
                  margin: 0,
                }}
              >
                <strong style={{ color: "var(--ink)" }}>IOC.</strong>{" "}
                Indicator of Compromise. Discrete artefact (IP, domain, hash,
                email) that signals adversary activity. See Appendix H.
              </p>
              <p
                style={{
                  padding: "5px 0",
                  borderBottom: "1px solid var(--border)",
                  margin: 0,
                }}
              >
                <strong style={{ color: "var(--ink)" }}>KRITIS.</strong>{" "}
                Kritische Infrastrukturen. German classification of critical
                infrastructure operators subject to heightened cybersecurity
                obligations under the BSI-Gesetz.
              </p>
              <p
                style={{
                  padding: "5px 0",
                  borderBottom: "1px solid var(--border)",
                  margin: 0,
                }}
              >
                <strong style={{ color: "var(--ink)" }}>LPG.</strong>{" "}
                Liquefied Petroleum Gas. Propane and butane delivered in
                tanks; a Westfalen product line.
              </p>
              <p
                style={{
                  padding: "5px 0",
                  borderBottom: "1px solid var(--border)",
                  margin: 0,
                }}
              >
                <strong style={{ color: "var(--ink)" }}>MFA.</strong>{" "}
                Multi-Factor Authentication. Login requirement combining
                something you know, have, and/or are.
              </p>
              <p
                style={{
                  padding: "5px 0",
                  borderBottom: "1px solid var(--border)",
                  margin: 0,
                }}
              >
                <strong style={{ color: "var(--ink)" }}>MTA-STS.</strong> Mail
                Transfer Agent Strict Transport Security. Policy declaring
                that inbound mail must be delivered over authenticated TLS.
              </p>
              <p
                style={{
                  padding: "5px 0",
                  borderBottom: "1px solid var(--border)",
                  margin: 0,
                }}
              >
                <strong style={{ color: "var(--ink)" }}>MX record.</strong>{" "}
                DNS record listing the mail servers that accept email for a
                domain. Presence indicates the domain is email-capable.
              </p>
              <p
                style={{
                  padding: "5px 0",
                  borderBottom: "1px solid var(--border)",
                  margin: 0,
                }}
              >
                <strong style={{ color: "var(--ink)" }}>NIS2.</strong> Network
                and Information Security Directive 2. EU directive on
                cybersecurity for essential and important entities; transposed
                into national law in 2024.
              </p>
              <p
                style={{
                  padding: "5px 0",
                  borderBottom: "1px solid var(--border)",
                  margin: 0,
                }}
              >
                <strong style={{ color: "var(--ink)" }}>OWA.</strong> Outlook
                Web Access. The browser interface for Microsoft Exchange
                mailboxes; a frequent credential-stuffing target.
              </p>
              <p
                style={{
                  padding: "5px 0",
                  borderBottom: "1px solid var(--border)",
                  margin: 0,
                }}
              >
                <strong style={{ color: "var(--ink)" }}>RRSIG.</strong>{" "}
                Resource Record Signature. Cryptographic signature record in
                DNSSEC. Absence means zone responses can be forged.
              </p>
              <p
                style={{
                  padding: "5px 0",
                  borderBottom: "1px solid var(--border)",
                  margin: 0,
                }}
              >
                <strong style={{ color: "var(--ink)" }}>
                  Shodan / Censys.
                </strong>{" "}
                Internet-wide scanning services that index every reachable
                host on the public internet; used here to enumerate exposed
                services.
              </p>
              <p
                style={{
                  padding: "5px 0",
                  borderBottom: "1px solid var(--border)",
                  margin: 0,
                }}
              >
                <strong style={{ color: "var(--ink)" }}>SOAR.</strong>{" "}
                Security Orchestration, Automation, and Response. Tooling that
                consumes IOC feeds and triggers automated containment.
              </p>
              <p
                style={{
                  padding: "5px 0",
                  borderBottom: "1px solid var(--border)",
                  margin: 0,
                }}
              >
                <strong style={{ color: "var(--ink)" }}>SPF.</strong> Sender
                Policy Framework. DNS record listing IPs authorised to send
                mail for a domain.
              </p>
              <p style={{ padding: "5px 0", margin: 0 }}>
                <strong style={{ color: "var(--ink)" }}>Stealer log.</strong>{" "}
                Output from infostealer malware (RedLine, Raccoon, Vidar,
                etc.) sold on criminal markets; contains saved-browser
                credentials, cookies, and session tokens harvested from
                infected endpoints.
              </p>
            </div>
          </div>
        </div>
        {/* <div className="page-footer">
          <div>Appendix L · Glossary &amp; Acronyms</div>
          <div>29 / 32</div>
        </div> */}
      </section>
      {/* ============ PAGE 22 · APPENDIX G · METHODOLOGY ============ */}
      <section
        className="page"
        data-screen-label="22 Appendix G · Methodology"
      >
        {/* <div className="page-header">
          <img
            src="/img/k2k-horizon-logo-dark.svg"
            className="logo-mini"
            alt="Infosec K2K"
          />
          <div className="hdr-meta">Westfalen · 2026.04.28</div>
        </div> */}
        <div className="page-body">
          <div className="app-head">
            <div>
              <div className="app-eyebrow">Appendix M</div>
              <div className="app-title">
                Methodology, Collection &amp; Limits
              </div>
              <div className="app-sub">
                How HORIZON collects, scores, and what it does not claim. Read
                alongside the rubric in Appendix A.
              </div>
            </div>
            <div className="app-no">M · Methodology</div>
          </div>
          <div className="tile-grid col-2">
            <div className="tile">
              <div className="tile-label" style={{ color: "var(--cyan)" }}>
                ▸ What we collect
              </div>
              <p
                style={{
                  fontSize: 11,
                  color: "var(--ink-mid)",
                  lineHeight: "1.6",
                  marginTop: 8,
                }}
              >
                <strong style={{ color: "var(--ink)" }}>Tier 1:</strong> DNS,
                WHOIS, CT logs, Shodan/Censys exposure, public news,
                breach/stealer-log partners.
                <br />
                <strong style={{ color: "var(--ink)" }}>Tier 2:</strong>{" "}
                Invite-only forums, Telegram, IAB boards (0 observations this
                scan).
                <br />
                <strong style={{ color: "var(--ink)" }}>Tier 3:</strong>{" "}
                Bespoke collection when scope permits.
              </p>
            </div>
            <div className="tile">
              <div className="tile-label" style={{ color: "var(--cyan)" }}>
                ▸ How we score
              </div>
              <p
                style={{
                  fontSize: 11,
                  color: "var(--ink-mid)",
                  lineHeight: "1.6",
                  marginTop: 8,
                }}
              >
                Each HORIZON layer scores{" "}
                <strong style={{ color: "var(--ink)" }}>0–100</strong> across
                5 sub-factors (20 pts each). HIRR formula weighted by attack
                utility. Findings carry{" "}
                <strong style={{ color: "var(--ink)" }}>
                  Admiralty confidence
                </strong>
                : source reliability A–F, information credibility 1–6.
              </p>
            </div>
            <div className="tile">
              <div className="tile-label" style={{ color: "var(--cyan)" }}>
                ▸ What we don't claim
              </div>
              <p
                style={{
                  fontSize: 11,
                  color: "var(--ink-mid)",
                  lineHeight: "1.6",
                  marginTop: 8,
                }}
              >
                No tenant logins. No credential purchases. No attribution
                without corroboration.{" "}
                <strong style={{ color: "var(--ink)" }}>
                  External attack-chain intelligence only.
                </strong>{" "}
                Not a replacement for SOC telemetry, EDR, pen testing, or
                legal advice.
              </p>
            </div>
            <div className="tile">
              <div className="tile-label" style={{ color: "var(--cyan)" }}>
                ▸ Known limits
              </div>
              <p
                style={{
                  fontSize: 11,
                  color: "var(--ink-mid)",
                  lineHeight: "1.6",
                  marginTop: 8,
                }}
              >
                H/Z penalise public-facing firms. I-layer: 0 closed-channel =
                0 observed, not absence. Sentiment needs entity
                disambiguation. O-layer inferred where tenant data
                unavailable. Peer normalisation requires comparison set.
              </p>
            </div>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 1,
              background: "var(--border)",
              border: "1px solid var(--border)",
              borderRadius: 7,
              overflow: "hidden",
              marginTop: 14,
            }}
          >
            <div className="tile">
              <div
                className="tile-label"
                style={{ color: "var(--ink-muted)" }}
              >
                ▸ Prepared by
              </div>
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: "var(--ink)",
                  marginTop: 6,
                }}
              >
                K2K Labs / Infosec K2K
              </div>
              <div
                style={{
                  fontSize: 11,
                  color: "var(--ink-mid)",
                  lineHeight: "1.55",
                  marginTop: 4,
                }}
              >
                Horizon Intelligence Unit
                <br />
                Hyderabad · London · Singapore
              </div>
            </div>
            <div className="tile">
              <div
                className="tile-label"
                style={{ color: "var(--ink-muted)" }}
              >
                ▸ Prepared for
              </div>
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: "var(--ink)",
                  marginTop: 6,
                }}
              >
                Westfalen AG
              </div>
              <div
                style={{
                  fontSize: 11,
                  color: "var(--ink-mid)",
                  lineHeight: "1.55",
                  marginTop: 4,
                }}
              >
                CISO / CIO / IT Director
                <br />
                Classification:{" "}
                <strong style={{ color: "var(--ink)" }}>Confidential</strong>
              </div>
            </div>
          </div>
          <div
            className="block surface"
            style={{ marginTop: 14, borderLeft: "3px solid var(--navy)" }}
          >
            <div className="block-l">▸ Disclaimer</div>
            <p
              style={{
                fontSize: 11,
                color: "var(--ink-mid)",
                lineHeight: "1.6",
              }}
            >
              Passive, non-intrusive intelligence only. Findings should be
              validated internally before action.{" "}
              <strong style={{ color: "var(--ink)" }}>
                HORIZON™ is K2K-proprietary.
              </strong>{" "}
              Weights calibrated quarterly. This report is prepared for the
              named recipient and authorised internal staff; redistribution
              requires written consent from K2K Labs.
            </p>
          </div>
          <div
            style={{
              marginTop: "auto",
              paddingTop: 14,
              borderTop: "1px solid var(--border)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "baseline",
            }}
          >
            <div
              style={{
                fontFamily: '"Manrope", sans-serif',
                fontSize: 9,
                letterSpacing: "0.22em",
                color: "var(--ink-muted)",
                textTransform: "uppercase",
              }}
            >
              © 2026 INFOSEC K2K · K2K HORIZON™
            </div>
            <div
              style={{
                fontFamily: '"Manrope", sans-serif',
                fontSize: 9,
                letterSpacing: "0.18em",
                color: "var(--ink-muted)",
              }}
            >
              K2K-HZR-WESTFALEN-0428-V1 · 2026.04.28
            </div>
          </div>
        </div>
        {/* <div className="page-footer">
          <div>Appendix M · Methodology</div>
          <div>30 / 32</div>
        </div> */}
      </section>
      {/* ============ LEGAL NOTICES ============ */}
      <section className="page" data-screen-label="31 Legal Notices">
        {/* <div className="page-header">
          <img
            src="/img/k2k-horizon-logo-dark.svg"
            className="logo-mini"
            alt="Infosec K2K"
          />
          <div className="hdr-meta">
            Westfalen · 2026.04.28 · Confidential
          </div>
        </div> */}
        <div className="page-body">
          <div className="app-head">
            <div>
              <div className="app-eyebrow">Back-matter</div>
              <div className="app-title">
                Legal Notices, Liability &amp; Use Restrictions
              </div>
              <div className="app-sub">
                Read before acting on any finding in this report.
              </div>
            </div>
            <div className="app-no">Legal</div>
          </div>
          <div className="subhead">
            L.1 Confidentiality &amp; Distribution
          </div>
          <div
            className="block surface"
            style={{ borderLeft: "3px solid var(--navy)" }}
          >
            <p
              style={{
                fontSize: "11.5px",
                color: "var(--ink)",
                lineHeight: "1.65",
              }}
            >
              This report is the confidential property of Infosec K2K and is
              prepared exclusively for the addressed recipient (Westfalen AG).
              It is shared under the engagement contract executed between the
              parties.{" "}
              <strong>
                Redistribution, public posting, sharing with third parties, or
                use beyond the named recipient organisation requires prior
                written consent from Infosec K2K Ltd.
              </strong>{" "}
              Internal sharing is permitted to authorised employees, advisers,
              and auditors of the recipient on a need-to-know basis.
            </p>
          </div>
          <div className="subhead">L.2 Intellectual Property</div>
          <p
            style={{
              fontSize: "11.5px",
              color: "var(--ink-mid)",
              lineHeight: "1.65",
            }}
          >
            The HORIZON™ framework, the HIRR weighted-layer formula, the
            Admiralty calibration model, and the K2K HORIZON sub-factor rubric
            are proprietary intellectual property of Infosec K2K Ltd.
            Sub-factor weights, scoring constants, and methodology are
            reviewed and recalibrated quarterly. The MITRE ATT&amp;CK® and
            MITRE D3FEND™ references are property of the MITRE Corporation and
            are used here under MITRE's terms of use. Third-party brand names
            appearing in this report (Encevo, Creos, ALPHV/BlackCat, Killnet,
            etc.) are the property of their respective owners and are
            referenced for analytical context only.
          </p>
          <div className="subhead">
            L.3 Nature of Findings &amp; Limitation of Liability
          </div>
          <table className="tbl">
            <thead>
              <tr>
                <th style={{ width: "30%" }}>Topic</th>
                <th>Stated position</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <strong>Passive intelligence only.</strong>
                </td>
                <td>
                  All findings are derived from passive collection against
                  publicly available, commercially licensed, or partner-shared
                  sources. No tenant logins were attempted, no credentials
                  were purchased, and no penetration testing was performed.
                </td>
              </tr>
              <tr>
                <td>
                  <strong>Point-in-time snapshot.</strong>
                </td>
                <td>
                  Findings reflect the state of public information at the
                  collection window stated on the cover. External exposure
                  changes continuously; this report does not warrant accuracy
                  after the generation timestamp.
                </td>
              </tr>
              <tr>
                <td>
                  <strong>No guarantee of completeness.</strong>
                </td>
                <td>
                  The report does not claim full visibility into closed
                  channels, encrypted channels, or sources outside the
                  disclosed Tier&nbsp;1 / Tier&nbsp;2 collection scope. Zero
                  observations in a category means zero observed in the
                  channels searched, not proof of absence.
                </td>
              </tr>
              <tr>
                <td>
                  <strong>Not a substitute for internal controls.</strong>
                </td>
                <td>
                  This report is external attack-chain intelligence. It is not
                  a replacement for SOC telemetry, EDR alerting, penetration
                  testing, vulnerability scanning, or formal legal advice.
                  Findings should be validated against internal data before
                  remediation.
                </td>
              </tr>
              <tr>
                <td>
                  <strong>Attribution caveats.</strong>
                </td>
                <td>
                  Threat-actor names, campaign references, and
                  observed-pattern matches are analytical hypotheses, not
                  legal attributions. Naming a group as a likely actor does
                  not constitute a finding of fact.
                </td>
              </tr>
              <tr>
                <td>
                  <strong>Limitation of liability.</strong>
                </td>
                <td>
                  To the maximum extent permitted by law, Infosec K2K's
                  liability arising from the use of this report is limited to
                  the fees paid for the engagement under which it was
                  produced. Infosec K2K shall not be liable for any indirect,
                  consequential, or special damages arising from action or
                  inaction taken on the basis of this report.
                </td>
              </tr>
            </tbody>
          </table>
          <div className="subhead">
            L.4 Data Protection &amp; Personal Data
          </div>
          <p
            style={{
              fontSize: "11.5px",
              color: "var(--ink-mid)",
              lineHeight: "1.65",
            }}
          >
            This report references personal data of identified employees
            (names, work email addresses, professional titles) sourced from
            public OSINT and breach-data providers operating under their own
            legal bases. Processing of this data by Infosec K2K is conducted
            under <strong>legitimate-interest</strong> grounds (GDPR Article
            6(1)(f)) for the purpose of cybersecurity intelligence, with
            appropriate technical safeguards. Recipient is responsible for any
            onward processing in line with its own data-protection
            obligations, including any obligation to notify data subjects
            under GDPR Articles 33 and 34 where applicable.
          </p>
          <div className="subhead">L.5 Governing Law &amp; Jurisdiction</div>
          <p
            style={{
              fontSize: "11.5px",
              color: "var(--ink-mid)",
              lineHeight: "1.65",
            }}
          >
            This report is delivered under the master services agreement
            between the parties. Where no such agreement exists, the standard
            Infosec K2K terms apply. Any dispute arising out of or in
            connection with this report shall be governed by the laws of
            England and Wales, with exclusive jurisdiction of the courts of
            London, unless an alternative forum is specified in the underlying
            engagement contract.
          </p>
          <div
            className="block"
            style={{
              background: "var(--surface)",
              borderLeft: "3px solid var(--cyan)",
              marginTop: 14,
            }}
          >
            <div className="block-l">▸ Quick recipient checklist</div>
            <ul
              style={{
                fontSize: 11,
                color: "var(--ink-mid)",
                lineHeight: "1.6",
                paddingLeft: 18,
                marginTop: 6,
              }}
            >
              <li>Restrict file access to authorised internal personnel.</li>
              <li>
                Validate findings against internal telemetry before
                remediation.
              </li>
              <li>
                Do not forward to external parties without written consent
                from Infosec K2K.
              </li>
              <li>
                Consult internal counsel before any data-subject notification
                or third-party disclosure.
              </li>
              <li>
                Treat threat-actor references as analytical context, not legal
                attribution.
              </li>
            </ul>
          </div>
        </div>
        {/* <div className="page-footer">
          <div>Legal Notices &amp; Use Restrictions</div>
          <div>31 / 32</div>
        </div> */}
      </section>
      {/* ============ CONTACT &amp; SUPPORT ============ */}
      <section className="page" data-screen-label="32 Contact & Support">
        {/* <div className="page-header">
          <img
            src="/img/k2k-horizon-logo-dark.svg"
            className="logo-mini"
            alt="Infosec K2K"
          />
          <div className="hdr-meta">
            Westfalen · 2026.04.28 · Confidential
          </div>
        </div> */}
        <div className="page-body">
          <div className="app-head">
            <div>
              <div className="app-eyebrow">Back-matter</div>
              <div className="app-title">Contact &amp; Support</div>
              <div className="app-sub">
                For questions on this report, validation requests, or to
                escalate findings, reach the K2K HORIZON team via the channels
                below.
              </div>
            </div>
            <div className="app-no">Contact</div>
          </div>
          <div className="subhead">C.1 Primary Contact (24/7 Support)</div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 14,
            }}
          >
            <div className="block">
              <div className="block-l">▸ Direct line</div>
              <div
                style={{
                  fontSize: 18,
                  fontWeight: 600,
                  color: "var(--navy)",
                  marginTop: 6,
                  letterSpacing: "-0.01em",
                }}
              >
                <a className="contact-link" href="tel:+442045835454">
                  +44 (0)20 4583 5454
                </a>
              </div>
              <div
                style={{
                  fontSize: 11,
                  color: "var(--ink-mid)",
                  marginTop: 4,
                  lineHeight: "1.55",
                }}
              >
                Available 24/7 for active-incident escalation. Quote
                engagement reference{" "}
                <code className="mono">K2K-HZR-WESTFALEN-V1</code>.
              </div>
            </div>
            <div className="block">
              <div className="block-l">▸ Email</div>
              <div
                style={{
                  fontSize: 15,
                  fontWeight: 600,
                  color: "var(--navy)",
                  marginTop: 6,
                  letterSpacing: 0,
                }}
              >
                <a
                  className="contact-link"
                  href="mailto:info@infoseck2k.com?subject=K2K-HZR-WESTFALEN-V1"
                >
                  info@infoseck2k.com
                </a>
              </div>
              <div
                style={{
                  fontSize: 11,
                  color: "var(--ink-mid)",
                  marginTop: 4,
                  lineHeight: "1.55",
                }}
              >
                Routed to the named engagement lead during business hours;
                out-of-hours messages trigger a 24/7 on-call rotation.
              </div>
            </div>
          </div>
          <div className="subhead">C.2 Web</div>
          <div
            className="block surface"
            style={{ borderLeft: "3px solid var(--cyan)" }}
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 14,
                fontSize: "11.5px",
                color: "var(--ink)",
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: '"Manrope",sans-serif',
                    fontSize: 9,
                    letterSpacing: "0.18em",
                    color: "var(--cyan-text)",
                    textTransform: "uppercase",
                    fontWeight: 500,
                    marginBottom: 4,
                  }}
                >
                  Website
                </div>
                <div style={{ color: "var(--navy)", fontWeight: 500 }}>
                  <a
                    className="contact-link"
                    href="https://www.infoseck2k.com"
                    target="_blank"
                    rel="noopener"
                  >
                    www.infoseck2k.com
                  </a>
                </div>
              </div>
              <div>
                <div
                  style={{
                    fontFamily: '"Manrope",sans-serif',
                    fontSize: 9,
                    letterSpacing: "0.18em",
                    color: "var(--cyan-text)",
                    textTransform: "uppercase",
                    fontWeight: 500,
                    marginBottom: 4,
                  }}
                >
                  Contact form
                </div>
                <div style={{ color: "var(--navy)", fontWeight: 500 }}>
                  <a
                    className="contact-link"
                    href="https://www.infoseck2k.com/contact-us/"
                    target="_blank"
                    rel="noopener"
                  >
                    www.infoseck2k.com/contact-us
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="subhead">C.3 Registered Offices</div>
          <table className="tbl">
            <thead>
              <tr>
                <th style={{ width: "18%" }}>Region</th>
                <th style={{ width: "32%" }}>Legal Entity</th>
                <th>Registered Office</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <strong>United Kingdom</strong>
                </td>
                <td>Infosec K2K Ltd</td>
                <td>71–75 Shelton Street, Covent Garden, London WC2H 9JQ</td>
              </tr>
              <tr>
                <td>
                  <strong>Germany (DACH)</strong>
                </td>
                <td>Infosec K2K (DACH) GmbH</td>
                <td>
                  c/o HQ SAP Partnerport, Altrottstrasse 31, 69190 Walldorf,
                  Deutschland
                </td>
              </tr>
              <tr>
                <td>
                  <strong>India</strong>
                </td>
                <td>Infosec K2K (Ind) Pvt Ltd</td>
                <td>
                  6-B, 6th Floor, B.D. Patel House, Naranpura Road, Ahmedabad,
                  Gujarat 380014
                </td>
              </tr>
            </tbody>
          </table>
          <div className="subhead">
            C.4 Escalation Path for This Engagement
          </div>
          <table className="tbl">
            <thead>
              <tr>
                <th style={{ width: "24%" }}>Tier</th>
                <th style={{ width: "24%" }}>Channel</th>
                <th>Use for</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <strong>Tier 1.</strong> Routine
                </td>
                <td>
                  <a
                    className="contact-link"
                    href="mailto:info@infoseck2k.com?subject=K2K-HZR-WESTFALEN-V1"
                  >
                    Engagement lead via email
                  </a>
                </td>
                <td>
                  Clarifications, additional evidence requests, scheduling.
                </td>
              </tr>
              <tr>
                <td>
                  <strong>Tier 2.</strong> Priority
                </td>
                <td>
                  <a className="contact-link" href="tel:+442045835454">
                    +44 (0)20 4583 5454
                  </a>
                </td>
                <td>
                  New finding observed by recipient, urgent verification,
                  time-sensitive validation.
                </td>
              </tr>
              <tr>
                <td>
                  <strong>Tier 3.</strong> Active incident
                </td>
                <td>
                  <a className="contact-link" href="tel:+442045835454">
                    24/7 hotline
                  </a>
                </td>
                <td>
                  Suspected active compromise, ransom note, leak-site listing
                  referencing recipient brand.
                </td>
              </tr>
            </tbody>
          </table>
          <div className="subhead">C.5 Follow Us</div>
          <div
            style={{
              display: "flex",
              gap: 10,
              flexWrap: "wrap",
              fontSize: 11,
            }}
          >
            <a
              className="contact-pill"
              href="https://www.linkedin.com/company/infosec-k2k"
              target="_blank"
              rel="noopener"
            >
              <span className="pill info">LinkedIn: infosec-k2k</span>
            </a>
            <a
              className="contact-pill"
              href="https://x.com/InfosecK2K"
              target="_blank"
              rel="noopener"
            >
              <span className="pill info">X: @InfosecK2K</span>
            </a>
            <a
              className="contact-pill"
              href="https://www.instagram.com/infoseck2k"
              target="_blank"
              rel="noopener"
            >
              <span className="pill info">Instagram: @infoseck2k</span>
            </a>
            <a
              className="contact-pill"
              href="https://www.facebook.com/Infosec-K2K-106655591484385"
              target="_blank"
              rel="noopener"
            >
              <span className="pill info">Facebook: Infosec K2K</span>
            </a>
          </div>
          <div
            style={{
              marginTop: "auto",
              paddingTop: 18,
              borderTop: "1px solid var(--border)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "baseline",
              fontSize: 10,
              color: "var(--ink-mid)",
              fontWeight: 500,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
            }}
          >
            <div>© 2026 Infosec K2K · K2K HORIZON™</div>
            <div>K2K-HZR-WESTFALEN-V1 · 2026.04.28</div>
          </div>
        </div>
        {/* <div className="page-footer">
          <div>Contact &amp; Support</div>
          <div>32 / 32</div>
        </div> */}
      </section>
    </>
  );
};

export default Page;

