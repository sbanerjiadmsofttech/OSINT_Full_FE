"use client";
import { showToast } from "@/components/customComponents/toast";
import { signOut } from "next-auth/react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";
import React, { Suspense, useEffect, useState } from "react";
import { IoCloseCircleOutline } from "react-icons/io5";

const Results = () => {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("sessionId");
  const useCases = searchParams.get("useCases");
  const [report, setReport] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const router = useRouter();
  const fetchHorizonReportJson = async () => {
    try {
      setLoading(true);
      const payload = {
        sessionId: sessionId,
        usecases: useCases?.split(",") || []
      }
      const response = await fetch("/api/fetchHorizonReportJson", {
        method: "POST",
        body: JSON.stringify(payload),
      });
      if (response.ok) {
        const data = await response.json();
        setReport(data);
      } else {
        const errorData = await response.json();
        console.error(errorData?.error?.code, errorData?.error?.error);
        if (errorData?.error?.code === "TOKEN_EXPIRED") {
          signOut({ redirect: false });
          router.push("/login");
        }
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHorizonReportJson();
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!loading && report) {
      // Signal to PDF generator (Puppeteer) that the report is fully populated.
      (window as any).__REPORT_READY__ = true;
      document.documentElement.setAttribute("data-report-ready", "true");
    } else {
      (window as any).__REPORT_READY__ = false;
      document.documentElement.setAttribute("data-report-ready", "false");
    }
  }, [loading, report]);



  return (
    <>
      <section className="page cover" data-screen-label="01 Cover">
        {/* <div className="page-header">
          <Image src="/img/k2k-horizon-logo-dark.svg" alt="K2K" width={60} height={100} />
          <div className="hdr-meta">Threat Intelligence · Confidential</div>
        </div> */}
        <div className="page-body">
          {/* "meta": {
    "domain": "sclowy.com",
    "inputType": "domain",
    "scanDate": "2026-05-07T10:21:44.880147",
    "generatedAt": "2026-05-08T07:14:32.172356+00:00",
    "engagementRef": "K2K-HZR-SCLOWY-20260507",
    "clientName": "Purna sri jayachandra",
    "clientEmail": "chandra4204@gmail.com",
    "clientLogoUrl": "https://img.logo.dev/sclowy.com?token=pk_TSdhf4CaQqavXK4uq6O4_A&size=64&format=webp&retina=true",
    "classification": "Confidential",
    "schemaVersion": null,
    "payloadVersion": null,
    "checksum": null,
    "llmModel": null,
    "avgConfidence": null,
    "observedAt": null
  }, */}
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
              <div className="cmg-v featured">{report?.meta?.domain}</div>
            </div>
            <div className="cmg-cell">
              <div className="cmg-l">Assessment Type</div>
              <div className="cmg-v">Passive External Intelligence</div>
            </div>
            <div className="cmg-cell">
              <div className="cmg-l">Generated</div>
              <div className="cmg-v">{report?.meta?.scanDate} · {report?.meta?.generatedAt}</div>
            </div>
            <div className="cmg-cell">
              <div className="cmg-l">Classification</div>
              <div className="cmg-v">{report?.meta?.classification}</div>
            </div>
            <div className="cmg-cell">
              <div className="cmg-l">Prepared By</div>
              <div className="cmg-v">K2K Labs / Infosec K2K</div>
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
                Westfalen AG · CISO / CIO / IT Director
              </div>
            </div>
            <div>
              <div className="cm-l">Document reference</div>
              <div
                className="cm-v"
                style={{ fontFamily: '"Manrope", sans-serif', fontSize: 11 }}
              >
                K2K-HZR-WESTFALEN-0428-V1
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
                  75.5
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
                    Band 65–79 / 100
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
                <strong style={{ color: "#fff" }}>Verdict:</strong> Public
                exposure outpaces controls. Passive collection alone provides
                sufficient context to plan a targeted intrusion.
                Internet-reachable services make the environment usable as-is.
                Immediate containment work is warranted.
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
                  <tr style={{ borderBottom: "1px solid var(--border)" }}>
                    <td style={{ padding: "5px 0" }}>Harvestable</td>
                    <td
                      style={{
                        textAlign: "right",
                        fontWeight: 600,
                        color: "var(--ink)",
                      }}
                    >
                      100/100
                    </td>
                    <td style={{ textAlign: "right", width: 70 }}>
                      <span className="pill crit">Critical</span>
                    </td>
                  </tr>
                  <tr style={{ borderBottom: "1px solid var(--border)" }}>
                    <td style={{ padding: "5px 0" }}>Operable</td>
                    <td
                      style={{
                        textAlign: "right",
                        fontWeight: 600,
                        color: "var(--ink)",
                      }}
                    >
                      90/100
                    </td>
                    <td style={{ textAlign: "right" }}>
                      <span className="pill crit">Critical</span>
                    </td>
                  </tr>
                  <tr style={{ borderBottom: "1px solid var(--border)" }}>
                    <td style={{ padding: "5px 0" }}>Reproducible</td>
                    <td
                      style={{
                        textAlign: "right",
                        fontWeight: 600,
                        color: "var(--ink)",
                      }}
                    >
                      50/100
                    </td>
                    <td style={{ textAlign: "right" }}>
                      <span className="pill med">Moderate</span>
                    </td>
                  </tr>
                  <tr style={{ borderBottom: "1px solid var(--border)" }}>
                    <td style={{ padding: "5px 0" }}>Intent-signal</td>
                    <td
                      style={{
                        textAlign: "right",
                        fontWeight: 600,
                        color: "var(--ink)",
                      }}
                    >
                      80/100
                    </td>
                    <td style={{ textAlign: "right" }}>
                      <span className="pill high">High</span>
                    </td>
                  </tr>
                  <tr>
                    <td style={{ padding: "5px 0" }}>
                      Zero-friction pretext
                    </td>
                    <td
                      style={{
                        textAlign: "right",
                        fontWeight: 600,
                        color: "var(--ink)",
                      }}
                    >
                      80/100
                    </td>
                    <td style={{ textAlign: "right" }}>
                      <span className="pill high">High</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <div className="tile-grid col-4" style={{ marginBottom: 14 }}>
            <div className="tile semantic-poor">
              <div className="tile-num poor">33</div>
              <div className="tile-label">Breached Accounts</div>
            </div>
            <div className="tile semantic-med">
              <div className="tile-num med">60</div>
              <div className="tile-label">Total Exposures</div>
            </div>
            <div className="tile semantic-med">
              <div className="tile-num med">4</div>
              <div className="tile-label">Lookalike Domains</div>
            </div>
            <div className="tile">
              <div className="tile-num cyan">151</div>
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
                <li
                  style={{
                    padding: "4px 0",
                    borderBottom: "1px solid var(--border)",
                  }}
                >
                  <strong style={{ color: "var(--ink)" }}>
                    1. Stealer-derived credentials in active circulation.
                  </strong>{" "}
                  3 senior accounts; 1 reused across 8 sources from 2023 to
                  2025.
                </li>
                <li
                  style={{
                    padding: "4px 0",
                    borderBottom: "1px solid var(--border)",
                  }}
                >
                  <strong style={{ color: "var(--ink)" }}>
                    2. Email authentication weak.
                  </strong>{" "}
                  DMARC at p=none; DKIM/CAA/MTA-STS/DNSSEC absent. Spoofing
                  trivial.
                </li>
                <li
                  style={{
                    padding: "4px 0",
                    borderBottom: "1px solid var(--border)",
                  }}
                >
                  <strong style={{ color: "var(--ink)" }}>
                    3. Two email-capable lookalike domains live.
                  </strong>{" "}
                  westfale.com and westfallen.com both have MX records.
                </li>
                <li
                  style={{
                    padding: "4px 0",
                    borderBottom: "1px solid var(--border)",
                  }}
                >
                  <strong style={{ color: "var(--ink)" }}>
                    4. 151-subdomain attack surface.
                  </strong>{" "}
                  Staging, test, and admin portals reachable on the public
                  internet.
                </li>
                <li style={{ padding: "4px 0" }}>
                  <strong style={{ color: "var(--ink)" }}>
                    5. Public narrative pretext.
                  </strong>{" "}
                  EU cartel case, climate litigation, and consumer scam alerts
                  give attackers a real story to attach fraud to.
                </li>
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
                <li
                  style={{
                    padding: "4px 0",
                    borderBottom: "1px solid var(--border)",
                  }}
                >
                  <strong style={{ color: "var(--ink)" }}>
                    A. Force reset
                  </strong>{" "}
                  the 3 accounts with recovered passwords. Deploy FIDO2 MFA
                  for the same identities.
                </li>
                <li
                  style={{
                    padding: "4px 0",
                    borderBottom: "1px solid var(--border)",
                  }}
                >
                  <strong style={{ color: "var(--ink)" }}>
                    B. EDR sweep
                  </strong>{" "}
                  the 3 endpoints whose credentials surfaced in stealer logs.
                </li>
                <li
                  style={{
                    padding: "4px 0",
                    borderBottom: "1px solid var(--border)",
                  }}
                >
                  <strong style={{ color: "var(--ink)" }}>C. Block</strong>{" "}
                  all 4 lookalike domains at the email gateway and DNS
                  resolver.
                </li>
                <li
                  style={{
                    padding: "4px 0",
                    borderBottom: "1px solid var(--border)",
                  }}
                >
                  <strong style={{ color: "var(--ink)" }}>
                    D. Customer advisory
                  </strong>{" "}
                  requiring callback verification on any payment-detail
                  change.
                </li>
                <li style={{ padding: "4px 0" }}>
                  <strong style={{ color: "var(--ink)" }}>
                    E. Audit auth logs
                  </strong>{" "}
                  for the 6 senior identities, October 2024 to present.
                </li>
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
                  334 evidence records collected; Admiralty-graded per
                  finding. Closed-channel chatter: 0 observed.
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
                  Closing DNSSEC, DMARC enforcement, and DKIM signing alone
                  lifts the grade from C to B.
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
                  Profile matches Encevo/Creos (ALPHV) and German Mittelstand
                  BEC patterns active in 2024–2025.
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
              <div className="tile-num poor">33</div>
              <div className="tile-label">Breached Accounts</div>
            </div>
            <div className="tile semantic-med">
              <div className="tile-num med">60</div>
              <div className="tile-label">Total Exposures</div>
            </div>
            <div className="tile semantic-med">
              <div className="tile-num med">4</div>
              <div className="tile-label">Lookalike Domains</div>
            </div>
            <div className="tile">
              <div className="tile-num cyan">151</div>
              <div className="tile-label">Subdomains</div>
            </div>
          </div>
          <div className="subhead">▸ 1.2 Potential Attack Scenarios</div>
          <div className="scn-stack">
            <div className="scn-card high">
              <div className="scn-head">
                <span className="pill high">High</span>
                <span className="scn-title">
                  Scenario 1: Invoice-Thread Hijack via Credential Reuse
                </span>
                <span className="scn-refs">F-001 · F-003</span>
              </div>
              <div className="scn-body">
                Attacker acquires stealer-derived credentials → tests against
                VPN/OWA → gains mailbox access → monitors LPG invoicing
                threads → substitutes bank details during real payment cycle.
                Matches BKA-reported German energy BEC pattern.{" "}
                <strong>Average loss: €340K–€3.4M per incident.</strong>
              </div>
            </div>
            <div className="scn-card high">
              <div className="scn-head">
                <span className="pill high">High</span>
                <span className="scn-title">
                  Scenario 2: Spoofed Supplier Email via DMARC p=none
                </span>
                <span className="scn-refs">F-002 · F-003</span>
              </div>
              <div className="scn-body">
                DMARC{" "}
                <span className="mono" style={{ color: "var(--cyan)" }}>
                  p=none
                </span>{" "}
                allows spoofed emails from westfalen.com to deliver.
                Alternatively, attacker uses{" "}
                <span className="mono" style={{ color: "var(--cyan)" }}>
                  westfallen.com
                </span>{" "}
                (double-L). Matches Encevo/ALPHV initial access pattern where
                email auth gaps preceded full ransomware deployment.
              </div>
            </div>
            <div className="scn-card med">
              <div className="scn-head">
                <span className="pill med">Medium</span>
                <span className="scn-title">
                  Scenario 3: Reconnaissance-Led DDoS or Service Exploitation
                </span>
                <span className="scn-refs">F-006</span>
              </div>
              <div className="scn-body">
                151 subdomains and 44 services provide extensive surface.
                Hacktivist groups (Killnet/NoName057) target German energy
                companies based on narrative.{" "}
                <strong>Staging/test environments publicly exposed.</strong>
              </div>
            </div>
          </div>
          <div className="subhead">
            ▸ Severity &amp; Performance Scale · How to read every grade in
            this report
          </div>
          <div className="sev-scale">
            <div className="sev sev-a">
              <div className="sev-letter">A</div>
              <div className="sev-name">Optimal</div>
              <div className="sev-def">
                Controls fully effective. No external risk material to
                attacker readiness; continue routine monitoring.
              </div>
              <div className="sev-foot">
                <span className="sev-band">90–100</span>
              </div>
            </div>
            <div className="sev sev-b">
              <div className="sev-letter">B</div>
              <div className="sev-name">Resilient</div>
              <div className="sev-def">
                Strong baseline with minor hygiene gaps. Address
                opportunistically; no immediate exposure.
              </div>
              <div className="sev-foot">
                <span className="sev-band">80–89</span>
              </div>
            </div>
            <div className="sev sev-c">
              <div className="sev-letter">C</div>
              <div className="sev-name">Elevated Risk</div>
              <div className="sev-def">
                Several controls below baseline. Adversary can chain
                weaknesses; remediate within 30 days.
              </div>
              <div className="sev-foot">
                <span className="sev-band">60–79</span>
              </div>
            </div>
            <div className="sev sev-d">
              <div className="sev-letter">D</div>
              <div className="sev-name">High Exposure</div>
              <div className="sev-def">
                Material gaps. Credible attack paths exist today; remediate
                within 14 days, document for audit.
              </div>
              <div className="sev-foot">
                <span className="sev-band">40–59</span>
              </div>
            </div>
            <div className="sev sev-e">
              <div className="sev-letter">E</div>
              <div className="sev-name">Severe</div>
              <div className="sev-def">
                Multiple controls failing. Active targeting likely; engage
                incident response and remediate in 72 hours.
              </div>
              <div className="sev-foot">
                <span className="sev-band">20–39</span>
              </div>
            </div>
            <div className="sev sev-f">
              <div className="sev-letter">F</div>
              <div className="sev-name">Critical</div>
              <div className="sev-def">
                Compromise plausible or imminent. Treat as live incident;
                executive escalation and 24-hour action.
              </div>
              <div className="sev-foot">
                <span className="sev-band">0–19</span>
              </div>
            </div>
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
                  75.5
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
                    Band 65–79 / 100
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
            </div>
            <div className="block">
              <div className="block-l">
                Four of five layers score High or Critical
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
            <div className="h-cell">
              <div className="h-letter">H</div>
              <div className="h-word">Harvestable</div>
              <div className="h-desc">
                What an adversary collects passively: people, domains,
                technologies, public context. 151 subdomains, 43 hosts, 26
                IPs.
              </div>
              <div className="h-score">
                <span className="n crit">100</span>
                <span className="l">Critical</span>
              </div>
            </div>
            <div className="h-cell">
              <div className="h-letter">O</div>
              <div className="h-word">Operable</div>
              <div className="h-desc">
                What an adversary can log into or send from. Credential
                exposure, malware-derived creds, DMARC at p=none.
              </div>
              <div className="h-score">
                <span className="n crit">90</span>
                <span className="l">Critical</span>
              </div>
            </div>
            <div className="h-cell">
              <div className="h-letter">R</div>
              <div className="h-word">Reproducible</div>
              <div className="h-desc">
                What an adversary has already built. 4 lookalikes (2
                email-capable), no CAA, DNS weaknesses lower setup cost.
              </div>
              <div className="h-score">
                <span className="n med">50</span>
                <span className="l">Moderate</span>
              </div>
            </div>
            <div className="h-cell">
              <div className="h-letter">I</div>
              <div className="h-word">Intent-signal</div>
              <div className="h-desc">
                Where the adversary is talking about you. Evidence records and
                breach indicators present; 2024 cluster (19 incidents) is
                largest.
              </div>
              <div className="h-score">
                <span className="n poor">80</span>
                <span className="l">High</span>
              </div>
            </div>
            <div className="h-cell">
              <div className="h-letter">Z</div>
              <div className="h-word">Zero-friction pretext</div>
              <div className="h-desc">
                The story the adversary can tell. Energy transition, hydrogen
                strategy, supply-chain dependency, pricing.
              </div>
              <div className="h-score">
                <span className="n poor">80</span>
                <span className="l">High</span>
              </div>
            </div>
            <div className="h-cell">
              <div className="h-letter">O</div>
              <div className="h-word">Organisational Leverage</div>
              <div className="h-desc">
                How exposed data can be used to pressure operations: executive
                identities, finance flows, partner links, urgency, and org
                structure.
              </div>
              <div className="h-score">
                <span className="n poor">85</span>
                <span className="l">High</span>
              </div>
            </div>
            <div className="h-cell">
              <div className="h-letter">N</div>
              <div className="h-word">Network Reachability</div>
              <div className="h-desc">
                How easily external attackers can reach internet-facing assets:
                subdomains, staging/auth/mail endpoints, edge controls, and
                cloud concentration.
              </div>
              <div className="h-score">
                <span className="n high">75</span>
                <span className="l">High</span>
              </div>
            </div>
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
              <tr>
                <td>Harvestable</td>
                <td>
                  External footprint, public context, passively collectable
                  signal
                </td>
                <td>100 / 100</td>
                <td>
                  <span className="pill crit">Critical</span>
                </td>
              </tr>
              <tr>
                <td>Operable</td>
                <td>
                  Credentials, mail authentication, account access potential
                </td>
                <td>90 / 100</td>
                <td>
                  <span className="pill crit">Critical</span>
                </td>
              </tr>
              <tr>
                <td>Reproducible</td>
                <td>
                  Infrastructure already built or trivially built by an
                  adversary
                </td>
                <td>50 / 100</td>
                <td>
                  <span className="pill med">Moderate</span>
                </td>
              </tr>
              <tr>
                <td>Intent-signal</td>
                <td>Public chatter, breach context, recency of exposure</td>
                <td>80 / 100</td>
                <td>
                  <span className="pill high">High</span>
                </td>
              </tr>
              <tr>
                <td>Zero-friction pretext</td>
                <td>
                  Real public narrative attackers can attach a fraudulent ask
                  to
                </td>
                <td>80 / 100</td>
                <td>
                  <span className="pill high">High</span>
                </td>
              </tr>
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
          <div className="fr-group-head">
            <div className="fr-group-title">3.1 Credential Exposure</div>
            <div className="fr-group-count">12 findings · F-001 → F-012</div>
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
              <tr>
                <td className="fr-id">F-001</td>
                <td>
                  <span className="pill crit">Critical</span>
                </td>
                <td className="fr-find">
                  <strong>
                    <a
                      href="/cdn-cgi/l/email-protection"
                      className="__cf_email__"
                      data-cfemail="c5adeba7a0a0b7a0a7aaaaa885b2a0b6b1a3a4a9a0abeba6aaa8"
                    >
                      [email&nbsp;protected]
                    </a>
                    : password exposed in 8 stealer/combolist sources
                    (2023–2025).
                  </strong>{" "}
                  Same masked password (R8••••••%) across Data Troll Stealer
                  Logs, Naz API, Telegram Combolists, Telegram Stealer Logs,
                  Stealer Logs Jan2025, Alien Stealer Logs, Synthient Stealer
                  Log, Synthient Credential Stuffing. Never rotated. Most
                  recent: 2025-04-11.
                </td>
                <td className="fr-layer">O</td>
                <td className="fr-adm">A1</td>
                <td className="fr-tier">1</td>
              </tr>
              <tr>
                <td className="fr-id">F-002</td>
                <td>
                  <span className="pill crit">Critical</span>
                </td>
                <td className="fr-find">
                  <strong>
                    <a
                      href="/cdn-cgi/l/email-protection"
                      className="__cf_email__"
                      data-cfemail="2e44004a4b4c404f5c6e594b5d5a484f424b40004d4143"
                    >
                      [email&nbsp;protected]
                    </a>
                    : password exposed in Collection1 + Cit0Day.
                  </strong>{" "}
                  Same masked password (92••••••d) across 2 sources
                  (2019-01-07, 2020-11-04). Legacy exposure but password may
                  still be in use.
                </td>
                <td className="fr-layer">O</td>
                <td className="fr-adm">A1</td>
                <td className="fr-tier">1</td>
              </tr>
              <tr>
                <td className="fr-id">F-003</td>
                <td>
                  <span className="pill crit">Critical</span>
                </td>
                <td className="fr-find">
                  <strong>
                    <a
                      href="/cdn-cgi/l/email-protection"
                      className="__cf_email__"
                      data-cfemail="b7df99c4c3d2d2d9dad6d9f7c0d2c4c3d1d6dbd2d999d4d8da"
                    >
                      [email&nbsp;protected]
                    </a>
                    : password exposed in Cit0Day.
                  </strong>{" "}
                  Masked password (lh•••••F) from 2020-11-04. Westfalen Gassen
                  Nederland BV employee (Koudemiddelspecialist Sales).
                </td>
                <td className="fr-layer">O</td>
                <td className="fr-adm">A1</td>
                <td className="fr-tier">1</td>
              </tr>
              <tr>
                <td className="fr-id">F-004</td>
                <td>
                  <span className="pill crit">Critical</span>
                </td>
                <td className="fr-find">
                  <strong>
                    Critical risk: email + password exposure within last 12
                    months.
                  </strong>{" "}
                  1 account with both email and password exposed in the most
                  recent window. Immediate credential-reuse risk.
                </td>
                <td className="fr-layer">O</td>
                <td className="fr-adm">A1</td>
                <td className="fr-tier">1</td>
              </tr>
              <tr>
                <td className="fr-id">F-005</td>
                <td>
                  <span className="pill high">High</span>
                </td>
                <td className="fr-find">
                  <strong>3 malware-derived credentials confirmed.</strong>{" "}
                  Stealer-log sources indicate endpoint compromise. Browser
                  session data (passwords, cookies, autofill, VPN tokens) was
                  exfiltrated. Requires incident response and endpoint
                  investigation.
                </td>
                <td className="fr-layer">O + I</td>
                <td className="fr-adm">A1</td>
                <td className="fr-tier">1</td>
              </tr>
              <tr>
                <td className="fr-id">F-006</td>
                <td>
                  <span className="pill high">High</span>
                </td>
                <td className="fr-find">
                  <strong>
                    Password quality: 6 weak (66.7%), 3 medium (33.3%), 0
                    strong (0%).
                  </strong>{" "}
                  Of 9 recovered password records with quality assessment,
                  zero meet strong-password criteria. Credential-stuffing and
                  brute-force probability is elevated.
                </td>
                <td className="fr-layer">O</td>
                <td className="fr-adm">A1</td>
                <td className="fr-tier">1</td>
              </tr>
              <tr>
                <td className="fr-id">F-007</td>
                <td>
                  <span className="pill high">High</span>
                </td>
                <td className="fr-find">
                  <strong>6 senior identities exposed in breach data.</strong>{" "}
                  t.schmeink (Head of Legal &amp; Compliance), t.monschau
                  (Head of Purchasing), c.wrobel (Leiter IT Services),
                  e.boenisch (IT Manager), m.schaeffler (Vorstand P&amp;E),
                  s.gersmeier (Head of Digital). Executive impersonation
                  surface fully mapped.
                </td>
                <td className="fr-layer">H + Z</td>
                <td className="fr-adm">B2</td>
                <td className="fr-tier">1</td>
              </tr>
              <tr>
                <td className="fr-id">F-008</td>
                <td>
                  <span className="pill high">High</span>
                </td>
                <td className="fr-find">
                  <strong>
                    33 accounts with repeated breaches across multiple
                    sources.
                  </strong>{" "}
                  Multi-source exposure indicator rated POOR. Each additional
                  source increases the probability that credentials are in
                  active circulation on broker marketplaces.
                </td>
                <td className="fr-layer">O + I</td>
                <td className="fr-adm">A1</td>
                <td className="fr-tier">1</td>
              </tr>
              <tr>
                <td className="fr-id">F-009</td>
                <td>
                  <span className="pill med">Medium</span>
                </td>
                <td className="fr-find">
                  <strong>4 recent exposures in the last 12 months.</strong>{" "}
                  Active credential circulation in current window. Monitoring
                  required for new additions.
                </td>
                <td className="fr-layer">I</td>
                <td className="fr-adm">A1</td>
                <td className="fr-tier">2</td>
              </tr>
              <tr>
                <td className="fr-id">F-010</td>
                <td>
                  <span className="pill med">Medium</span>
                </td>
                <td className="fr-find">
                  <strong>
                    Privileged identity exposure: 1 privileged account.
                  </strong>{" "}
                  Should be checked against active privilege and
                  administrative access status. If still privileged, priority
                  escalation required.
                </td>
                <td className="fr-layer">O</td>
                <td className="fr-adm">A1</td>
                <td className="fr-tier">2</td>
              </tr>
              <tr>
                <td className="fr-id">F-011</td>
                <td>
                  <span className="pill med">Medium</span>
                </td>
                <td className="fr-find">
                  <strong>
                    Legacy breach reuse: 57 legacy records still circulating.
                  </strong>{" "}
                  Accounts appearing in breach datasets from 2011–2021 are
                  still in circulation. Long-term credential rotation required
                  across all legacy accounts.
                </td>
                <td className="fr-layer">I</td>
                <td className="fr-adm">A1</td>
                <td className="fr-tier">2</td>
              </tr>
              <tr>
                <td className="fr-id">F-012</td>
                <td>
                  <span className="pill med">Medium</span>
                </td>
                <td className="fr-find">
                  <strong>89 PII exposure records.</strong> Personal
                  information across 33 accounts: PII (89), Email (30),
                  Username (12), Password (5). GDPR notification assessment
                  may be required under Art. 33/34.
                </td>
                <td className="fr-layer">I</td>
                <td className="fr-adm">A1</td>
                <td className="fr-tier">2</td>
              </tr>
            </tbody>
          </table>
          <div className="fr-group-head">
            <div className="fr-group-title">
              3.2 Spoofed Domains &amp; Sentiment
            </div>
            <div className="fr-group-count">5 findings · F-013 → F-017</div>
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
              <tr>
                <td className="fr-id">F-013</td>
                <td>
                  <span className="pill high">High</span>
                </td>
                <td className="fr-find">
                  <strong>
                    westfale.com: omission technique, risk score 66, MX
                    active.
                  </strong>{" "}
                  Edit distance 1. Has A record + MX record. Can send and
                  receive email. Visual classification: unknown (screenshot
                  failed).
                </td>
                <td className="fr-layer">R + Z</td>
                <td className="fr-adm">A1</td>
                <td className="fr-tier">1</td>
              </tr>
              <tr>
                <td className="fr-id">F-014</td>
                <td>
                  <span className="pill high">High</span>
                </td>
                <td className="fr-find">
                  <strong>
                    westfallen.com: repetition technique, risk score 60, MX
                    active.
                  </strong>{" "}
                  Edit distance 1. Double-L nearly invisible in email clients.
                  Has A record + MX record. Email-capable.
                </td>
                <td className="fr-layer">R + Z</td>
                <td className="fr-adm">A1</td>
                <td className="fr-tier">1</td>
              </tr>
              <tr>
                <td className="fr-id">F-015</td>
                <td>
                  <span className="pill med">Medium</span>
                </td>
                <td className="fr-find">
                  <strong>
                    westfalon.com: vowel-swap technique, risk score 58, MX
                    active.
                  </strong>{" "}
                  Edit distance 1. Has A record + MX record. Email-capable.
                </td>
                <td className="fr-layer">R</td>
                <td className="fr-adm">A1</td>
                <td className="fr-tier">2</td>
              </tr>
              <tr>
                <td className="fr-id">F-016</td>
                <td>
                  <span className="pill low">Low</span>
                </td>
                <td className="fr-find">
                  <strong>
                    west.falen.com: subdomain technique, risk score 21.
                  </strong>{" "}
                  Has A record only. No MX. Lower impersonation risk but
                  should be monitored.
                </td>
                <td className="fr-layer">R</td>
                <td className="fr-adm">A1</td>
                <td className="fr-tier">Info</td>
              </tr>
              <tr>
                <td className="fr-id">F-017</td>
                <td>
                  <span className="pill med">Medium</span>
                </td>
                <td className="fr-find">
                  <strong>
                    Sentiment score 0.15 / CRITICAL: negative sentiment
                    dominance.
                  </strong>{" "}
                  30 raw records surfaced; 5 validated as relevant to
                  Westfalen AG after entity filtering. EU cartel case
                  (T-303/02), DUH v NRW climate case, ScamAdviser check,
                  Competition Commission, Glassdoor (3.2 rating). 25 excluded
                  as noise.
                </td>
                <td className="fr-layer">Z</td>
                <td className="fr-adm">C3</td>
                <td className="fr-tier">2</td>
              </tr>
            </tbody>
          </table>
        </div>
        {/* <div className="page-footer">
          <div>3 · Master Finding Register</div>
          <div>06 / 32</div>
        </div> */}
      </section>
      {/* ============ PAGE 5 · FINDINGS REGISTER (DNS &amp; Email) ============ */}
      <section className="page" data-screen-label="05 Findings Register II">
        {/* <div className="page-header">
          <img
            src="/img/k2k-horizon-logo-dark.svg"
            className="logo-mini"
            alt="Infosec K2K"
          />
          <div className="hdr-meta">Westfalen · 2026.04.28</div>
        </div> */}
        <div className="page-body">
          <div className="fr-group-head">
            <div className="fr-group-title">3.3 DNS &amp; Email Security</div>
            <div className="fr-group-count">14 findings · F-018 → F-031</div>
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
              <tr>
                <td className="fr-id">F-018</td>
                <td>
                  <span className="pill crit">Critical</span>
                </td>
                <td className="fr-find">
                  <strong>DMARC policy p=none.</strong> Monitor-only mode.
                  Spoofed emails from westfalen.com will be delivered by
                  receiving mail servers. DMARC record exists and pct=100, but
                  enforcement is absent.
                </td>
                <td className="fr-layer">O + R</td>
                <td className="fr-adm">A1</td>
                <td className="fr-tier">1</td>
              </tr>
              <tr>
                <td className="fr-id">F-019</td>
                <td>
                  <span className="pill high">High</span>
                </td>
                <td className="fr-find">
                  <strong>No DKIM common selectors responded.</strong> DKIM
                  signing not configured or keys not published. Email
                  authentication chain is incomplete.
                </td>
                <td className="fr-layer">O</td>
                <td className="fr-adm">A1</td>
                <td className="fr-tier">1</td>
              </tr>
              <tr>
                <td className="fr-id">F-020</td>
                <td>
                  <span className="pill high">High</span>
                </td>
                <td className="fr-find">
                  <strong>No MTA-STS.</strong> SMTP downgrade and MITM attacks
                  are possible on mail transport. No policy file published.
                </td>
                <td className="fr-layer">R</td>
                <td className="fr-adm">A1</td>
                <td className="fr-tier">1</td>
              </tr>
              <tr>
                <td className="fr-id">F-021</td>
                <td>
                  <span className="pill high">High</span>
                </td>
                <td className="fr-find">
                  <strong>No CAA record.</strong> Any certificate authority
                  can issue TLS certificates for westfalen.com. No restriction
                  on who can obtain certs for the domain.
                </td>
                <td className="fr-layer">R</td>
                <td className="fr-adm">A1</td>
                <td className="fr-tier">1</td>
              </tr>
              <tr>
                <td className="fr-id">F-022</td>
                <td>
                  <span className="pill med">Medium</span>
                </td>
                <td className="fr-find">
                  <strong>No DNSSEC DS record at parent.</strong> Zone
                  responses can be forged. DNS cache poisoning attacks are
                  possible.
                </td>
                <td className="fr-layer">R</td>
                <td className="fr-adm">A1</td>
                <td className="fr-tier">2</td>
              </tr>
              <tr>
                <td className="fr-id">F-023</td>
                <td>
                  <span className="pill med">Medium</span>
                </td>
                <td className="fr-find">
                  <strong>No DNSKEY present in zone.</strong> DNSSEC signing
                  not enabled.
                </td>
                <td className="fr-layer">R</td>
                <td className="fr-adm">A1</td>
                <td className="fr-tier">2</td>
              </tr>
              <tr>
                <td className="fr-id">F-024</td>
                <td>
                  <span className="pill med">Medium</span>
                </td>
                <td className="fr-find">
                  <strong>No RRSIG: records unsigned.</strong> Zone signing
                  not enabled. Completes the DNSSEC gap (F-022, F-023, F-024).
                </td>
                <td className="fr-layer">R</td>
                <td className="fr-adm">A1</td>
                <td className="fr-tier">2</td>
              </tr>
              <tr>
                <td className="fr-id">F-025</td>
                <td>
                  <span className="pill med">Medium</span>
                </td>
                <td className="fr-find">
                  <strong>
                    Lame nameservers: ns1.dts-online.net, ns4.icsmedia.de,
                    ns3.icsmedia.de.
                  </strong>{" "}
                  Delegated nameservers not responding authoritatively. DNS
                  hygiene finding.
                </td>
                <td className="fr-layer">R</td>
                <td className="fr-adm">A1</td>
                <td className="fr-tier">2</td>
              </tr>
              <tr>
                <td className="fr-id">F-026</td>
                <td>
                  <span className="pill med">Medium</span>
                </td>
                <td className="fr-find">
                  <strong>No TLS-RPT.</strong> SMTP TLS failures are
                  unreported. No _smtp._tls TXT record. Transport-layer issues
                  may go undetected.
                </td>
                <td className="fr-layer">R</td>
                <td className="fr-adm">A1</td>
                <td className="fr-tier">2</td>
              </tr>
              <tr>
                <td className="fr-id">F-027</td>
                <td>
                  <span className="pill low">Low</span>
                </td>
                <td className="fr-find">
                  <strong>
                    SPF policy set to softfail (~all) instead of hardfail
                    (-all).
                  </strong>{" "}
                  Reduced enforcement of sender verification.
                </td>
                <td className="fr-layer">O</td>
                <td className="fr-adm">A1</td>
                <td className="fr-tier">2</td>
              </tr>
              <tr>
                <td className="fr-id">F-028</td>
                <td>
                  <span className="pill low">Low</span>
                </td>
                <td className="fr-find">
                  <strong>
                    DMARC subdomain policy inherited (sp= not set).
                  </strong>{" "}
                  Subdomains inherit the parent p=none policy. Should be set
                  to sp=reject independently.
                </td>
                <td className="fr-layer">O</td>
                <td className="fr-adm">A1</td>
                <td className="fr-tier">2</td>
              </tr>
              <tr>
                <td className="fr-id">F-029</td>
                <td>
                  <span className="pill low">Low</span>
                </td>
                <td className="fr-find">
                  <strong>
                    autodiscover.westfalen.com resolves (40.99.10.120).
                  </strong>{" "}
                  Exchange Autodiscover endpoint is publicly accessible.
                  Should be intentional and secured.
                </td>
                <td className="fr-layer">H</td>
                <td className="fr-adm">A1</td>
                <td className="fr-tier">Info</td>
              </tr>
              <tr>
                <td className="fr-id">F-030</td>
                <td>
                  <span className="pill info">Info</span>
                </td>
                <td className="fr-find">
                  <strong>No security.txt.</strong> No public vulnerability
                  disclosure path configured via DNS or
                  /.well-known/security.txt.
                </td>
                <td className="fr-layer">–</td>
                <td className="fr-adm">A1</td>
                <td className="fr-tier">Info</td>
              </tr>
              <tr>
                <td className="fr-id">F-031</td>
                <td>
                  <span className="pill info">Info</span>
                </td>
                <td className="fr-find">
                  <strong>No BIMI.</strong> Brand Indicators for Message
                  Identification not configured. Requires DMARC p=reject first
                  (F-018).
                </td>
                <td className="fr-layer">–</td>
                <td className="fr-adm">A1</td>
                <td className="fr-tier">Info</td>
              </tr>
            </tbody>
          </table>
        </div>
        {/* <div className="page-footer">
          <div>3 · Master Finding Register</div>
          <div>07 / 32</div>
        </div> */}
      </section>
      {/* ============ PAGE 6 · FINDINGS REGISTER (Infrastructure) ============ */}
      <section className="page" data-screen-label="06 Findings Register III">
        {/* <div className="page-header">
          <img
            src="/img/k2k-horizon-logo-dark.svg"
            className="logo-mini"
            alt="Infosec K2K"
          />
          <div className="hdr-meta">Westfalen · 2026.04.28</div>
        </div> */}
        <div className="page-body">
          <div className="fr-group-head">
            <div className="fr-group-title">3.4 Infrastructure</div>
            <div className="fr-group-count">13 findings · F-032 → F-044</div>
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
              <tr>
                <td className="fr-id">F-032</td>
                <td>
                  <span className="pill med">Medium</span>
                </td>
                <td className="fr-find">
                  <strong>151 subdomains externally discoverable.</strong>{" "}
                  Full subdomain register in Appendix D.6. Registrar: COREhub
                  S.R.L. Domain registered 1996, expires 2027.
                </td>
                <td className="fr-layer">H</td>
                <td className="fr-adm">A1</td>
                <td className="fr-tier">2</td>
              </tr>
              <tr>
                <td className="fr-id">F-033</td>
                <td>
                  <span className="pill med">Medium</span>
                </td>
                <td className="fr-find">
                  <strong>43 reachable hosts detected.</strong> Hosts
                  responding to probes across 26 public IPs. Full host table
                  in Appendix D.
                </td>
                <td className="fr-layer">H</td>
                <td className="fr-adm">A1</td>
                <td className="fr-tier">2</td>
              </tr>
              <tr>
                <td className="fr-id">F-034</td>
                <td>
                  <span className="pill med">Medium</span>
                </td>
                <td className="fr-find">
                  <strong>44 services discovered.</strong> Potential attack
                  paths across HTTP (80), HTTPS (443), SMTP (25), and
                  high-port services (50000). Full service table in Appendix
                  D.
                </td>
                <td className="fr-layer">H</td>
                <td className="fr-adm">A1</td>
                <td className="fr-tier">2</td>
              </tr>
              <tr>
                <td className="fr-id">F-035</td>
                <td>
                  <span className="pill low">Low</span>
                </td>
                <td className="fr-find">
                  <strong>16 SSL certificates found.</strong> Issuers: Amazon
                  RSA 2048, DigiCert Global G2, Let's Encrypt R12/R13,
                  GeoTrust TLS RSA. Trust boundary indicators. None expired.
                </td>
                <td className="fr-layer">R</td>
                <td className="fr-adm">A1</td>
                <td className="fr-tier">Info</td>
              </tr>
              <tr>
                <td className="fr-id">F-036</td>
                <td>
                  <span className="pill low">Low</span>
                </td>
                <td className="fr-find">
                  <strong>26 public IPs discovered.</strong> Track public IP
                  footprint and unexpected movement weekly.
                </td>
                <td className="fr-layer">H</td>
                <td className="fr-adm">A1</td>
                <td className="fr-tier">Info</td>
              </tr>
              <tr>
                <td className="fr-id">F-037</td>
                <td>
                  <span className="pill high">High</span>
                </td>
                <td className="fr-find">
                  <strong>
                    Sensitive subdomains publicly resolving: autodiscover,
                    api.
                  </strong>{" "}
                  These should be validated as intentional. Autodiscover
                  exposes Exchange configuration. API endpoints may accept
                  unauthenticated requests.
                </td>
                <td className="fr-layer">H</td>
                <td className="fr-adm">A1</td>
                <td className="fr-tier">1</td>
              </tr>
              <tr>
                <td className="fr-id">F-038</td>
                <td>
                  <span className="pill high">High</span>
                </td>
                <td className="fr-find">
                  <strong>Staging environments publicly accessible.</strong>{" "}
                  hub.staging.westfalen.com (3.68.44.174, 200 OK),
                  gaas.staging.westfalen.com (3.170.3.129, 200 OK),
                  ms-staging.westfalen.com (18.185.175.255, 404),
                  id.staging.westfalen.com (172.67.172.106, 200 OK). Staging
                  should not be internet-facing.
                </td>
                <td className="fr-layer">H</td>
                <td className="fr-adm">A1</td>
                <td className="fr-tier">1</td>
              </tr>
              <tr>
                <td className="fr-id">F-039</td>
                <td>
                  <span className="pill med">Medium</span>
                </td>
                <td className="fr-find">
                  <strong>Test environments publicly accessible.</strong>{" "}
                  webcube-test, box-test, tms-test, safms-test, launchpadtest,
                  tmsbulk-test, dox-api-test. Test environments may have
                  weaker security controls.
                </td>
                <td className="fr-layer">H</td>
                <td className="fr-adm">A1</td>
                <td className="fr-tier">2</td>
              </tr>
              <tr>
                <td className="fr-id">F-040</td>
                <td>
                  <span className="pill high">High</span>
                </td>
                <td className="fr-find">
                  <strong>
                    mc.westfalen.com: "Westfalen AG Login" portal exposed.
                  </strong>{" "}
                  Authenticated portal at 20.86.48.136 (Azure, Amsterdam).
                  Login page visible on public internet. Credential-stuffing
                  target using F-001 through F-003 credentials.
                </td>
                <td className="fr-layer">O + H</td>
                <td className="fr-adm">A1</td>
                <td className="fr-tier">1</td>
              </tr>
              <tr>
                <td className="fr-id">F-041</td>
                <td>
                  <span className="pill med">Medium</span>
                </td>
                <td className="fr-find">
                  <strong>paste.westfalen.com exposed.</strong> Paste service
                  at 139.28.245.30 (OEDIV). Validate purpose; paste services
                  can leak sensitive internal data.
                </td>
                <td className="fr-layer">H</td>
                <td className="fr-adm">A1</td>
                <td className="fr-tier">2</td>
              </tr>
              <tr>
                <td className="fr-id">F-042</td>
                <td>
                  <span className="pill med">Medium</span>
                </td>
                <td className="fr-find">
                  <strong>gpt.westfalen.com: AI/GPT service exposed.</strong>{" "}
                  At 108.142.57.137 (Azure), 200 OK. Also dev.gpt, alt.gpt,
                  qas.gpt subdomains present. Validate access controls and
                  data exposure.
                </td>
                <td className="fr-layer">H</td>
                <td className="fr-adm">A1</td>
                <td className="fr-tier">2</td>
              </tr>
              <tr>
                <td className="fr-id">F-043</td>
                <td>
                  <span className="pill low">Low</span>
                </td>
                <td className="fr-find">
                  <strong>
                    WordPress instance detected (wordpress.westfalen.com).
                  </strong>{" "}
                  Currently unreachable (500). If reactivated, WordPress
                  requires continuous patching and plugin security review.
                </td>
                <td className="fr-layer">H</td>
                <td className="fr-adm">A1</td>
                <td className="fr-tier">Info</td>
              </tr>
              <tr>
                <td className="fr-id">F-044</td>
                <td>
                  <span className="pill low">Low</span>
                </td>
                <td className="fr-find">
                  <strong>
                    SAP B2B instance detected (sapb2b1.ms.westfalen.com).
                  </strong>{" "}
                  Currently unreachable (500). SAP-facing subdomains indicate
                  ERP exposure if reactivated.
                </td>
                <td className="fr-layer">H</td>
                <td className="fr-adm">A1</td>
                <td className="fr-tier">Info</td>
              </tr>
            </tbody>
          </table>
        </div>
        {/* <div className="page-footer">
          <div>3 · Master Finding Register</div>
          <div>08 / 32</div>
        </div> */}
      </section>
      {/* ============ PAGE 7 · FINDINGS REGISTER (MITRESight + Compliance) ============ */}
      <section className="page" data-screen-label="07 Findings Register IV">
        {/* <div className="page-header">
          <img
            src="/img/k2k-horizon-logo-dark.svg"
            className="logo-mini"
            alt="Infosec K2K"
          />
          <div className="hdr-meta">Westfalen · 2026.04.28</div>
        </div> */}
        <div className="page-body">
          <div className="fr-group-head">
            <div className="fr-group-title">3.5 MITRESight ATT&amp;CK</div>
            <div className="fr-group-count">11 findings · F-045 → F-055</div>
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
              <tr>
                <td className="fr-id">F-045</td>
                <td>
                  <span className="pill crit">Critical</span>
                </td>
                <td className="fr-find">
                  <strong>T1078 Valid Accounts.</strong> 7 exposed passwords
                  enable direct authentication. Likely actors: FIN7, APT29,
                  LAPSUS$. D3FEND: MFA, Account Locking, Auth Cache
                  Invalidation.
                </td>
                <td className="fr-layer">O</td>
                <td className="fr-adm">A1</td>
                <td className="fr-tier">1</td>
              </tr>
              <tr>
                <td className="fr-id">F-046</td>
                <td>
                  <span className="pill crit">Critical</span>
                </td>
                <td className="fr-find">
                  <strong>T1555 Credentials from Password Stores.</strong>{" "}
                  Evidence from 25 breach sources. Likely actors: LAPSUS$,
                  Scattered Spider, Infostealer affiliates. D3FEND: Credential
                  Rotation, Credential Hardening.
                </td>
                <td className="fr-layer">O</td>
                <td className="fr-adm">A1</td>
                <td className="fr-tier">1</td>
              </tr>
              <tr>
                <td className="fr-id">F-047</td>
                <td>
                  <span className="pill high">High</span>
                </td>
                <td className="fr-find">
                  <strong>T1110 Brute Force.</strong> 7 evidence records of
                  cracking using password collections. Likely actors: FIN6,
                  APT28, credential-stuffing operators. D3FEND: Account
                  Locking, Auth Event Thresholding.
                </td>
                <td className="fr-layer">O</td>
                <td className="fr-adm">A1</td>
                <td className="fr-tier">1</td>
              </tr>
              <tr>
                <td className="fr-id">F-048</td>
                <td>
                  <span className="pill med">Medium</span>
                </td>
                <td className="fr-find">
                  <strong>T1566 Phishing.</strong> 25 breach sources indicate
                  probability of phishing operations. Likely actors: TA505,
                  APT29, FIN7. D3FEND: Message Authentication, User Awareness.
                </td>
                <td className="fr-layer">O + R</td>
                <td className="fr-adm">B2</td>
                <td className="fr-tier">2</td>
              </tr>
              <tr>
                <td className="fr-id">F-049</td>
                <td>
                  <span className="pill med">Medium</span>
                </td>
                <td className="fr-find">
                  <strong>T1005 Data from Local System.</strong> 70 accounts
                  with personal information. Likely actors: APT41, FIN7.
                  D3FEND: File Encryption, File Access Monitoring.
                </td>
                <td className="fr-layer">I</td>
                <td className="fr-adm">B2</td>
                <td className="fr-tier">2</td>
              </tr>
              <tr>
                <td className="fr-id">F-050</td>
                <td>
                  <span className="pill med">Medium</span>
                </td>
                <td className="fr-find">
                  <strong>T1583.001 Acquire Infrastructure: Domains.</strong>{" "}
                  4 lookalike domains registered. Likely actors: APT29,
                  Storm-0558. D3FEND: DNS Allowlisting, Homoglyph Detection.
                </td>
                <td className="fr-layer">R</td>
                <td className="fr-adm">A1</td>
                <td className="fr-tier">2</td>
              </tr>
              <tr>
                <td className="fr-id">F-051</td>
                <td>
                  <span className="pill med">Medium</span>
                </td>
                <td className="fr-find">
                  <strong>
                    T1608.003 Stage Capabilities: Digital Certificate.
                  </strong>{" "}
                  Lookalike domains may issue TLS certs to appear legitimate.
                  D3FEND: Certificate Transparency Logging, Certificate
                  Analysis.
                </td>
                <td className="fr-layer">R</td>
                <td className="fr-adm">B2</td>
                <td className="fr-tier">2</td>
              </tr>
              <tr>
                <td className="fr-id">F-052</td>
                <td>
                  <span className="pill med">Medium</span>
                </td>
                <td className="fr-find">
                  <strong>T1566.002 Spearphishing Link.</strong> 4
                  attacker-controlled domains usable as phishing landing
                  pages. Likely actors: FIN7, Storm-0558. D3FEND: Email
                  Hyperlink Pattern Validation.
                </td>
                <td className="fr-layer">R + Z</td>
                <td className="fr-adm">B2</td>
                <td className="fr-tier">2</td>
              </tr>
              <tr>
                <td className="fr-id">F-053</td>
                <td>
                  <span className="pill high">High</span>
                </td>
                <td className="fr-find">
                  <strong>
                    Hypothesis: Credential Phishing Preparation.
                  </strong>{" "}
                  76% confidence. Attributed to BlackTech, MuddyWater.
                  Technique T1566.002 (Spearphishing Link). Tactic: Initial
                  Access.
                </td>
                <td className="fr-layer">All</td>
                <td className="fr-adm">B2</td>
                <td className="fr-tier">1</td>
              </tr>
              <tr>
                <td className="fr-id">F-054</td>
                <td>
                  <span className="pill high">High</span>
                </td>
                <td className="fr-find">
                  <strong>Hypothesis: Exposed Portal.</strong> 71% confidence.
                  Attributed to Lazarus Group, Volt Typhoon. Technique
                  T1584.004 (Server). Tactic: Resource Development.
                </td>
                <td className="fr-layer">R + H</td>
                <td className="fr-adm">B2</td>
                <td className="fr-tier">1</td>
              </tr>
              <tr>
                <td className="fr-id">F-055</td>
                <td>
                  <span className="pill med">Medium</span>
                </td>
                <td className="fr-find">
                  <strong>Hypothesis: Valid Accounts Follow-on.</strong> 61%
                  confidence. Attributed to APT29, APT5. Technique T1078.004
                  (Cloud Accounts). Tactic: Initial Access.
                </td>
                <td className="fr-layer">O</td>
                <td className="fr-adm">B2</td>
                <td className="fr-tier">2</td>
              </tr>
            </tbody>
          </table>
          <div className="fr-group-head">
            <div className="fr-group-title">
              3.6 Compliance &amp; Reputation
            </div>
            <div className="fr-group-count">3 findings · F-056 → F-058</div>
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
              <tr>
                <td className="fr-id">F-056</td>
                <td>
                  <span className="pill med">Medium</span>
                </td>
                <td className="fr-find">
                  <strong>
                    DORA Art.9 ICT risk management framework: Material Gap.
                  </strong>{" "}
                  85% mapping confidence. Mapped to all 11 threat hypotheses.
                  EU jurisdiction.
                </td>
                <td className="fr-layer">All</td>
                <td className="fr-adm">B2</td>
                <td className="fr-tier">2</td>
              </tr>
              <tr>
                <td className="fr-id">F-057</td>
                <td>
                  <span className="pill med">Medium</span>
                </td>
                <td className="fr-find">
                  <strong>
                    NIS2 Art.21(2)(g) Human Factor Controls &amp; MFA.
                  </strong>{" "}
                  Mapped to 6 threat hypotheses. 85% confidence. Credential
                  exposure and password quality findings create direct
                  compliance gap.
                </td>
                <td className="fr-layer">O</td>
                <td className="fr-adm">B2</td>
                <td className="fr-tier">2</td>
              </tr>
              <tr>
                <td className="fr-id">F-058</td>
                <td>
                  <span className="pill info">Info</span>
                </td>
                <td className="fr-find">
                  <strong>Website reputation clean.</strong> 0 malicious, 0
                  suspicious, 57 harmless, 34 undetected across threat
                  intelligence sources. No reputation deterioration detected.
                </td>
                <td className="fr-layer">–</td>
                <td className="fr-adm">A1</td>
                <td className="fr-tier">Info</td>
              </tr>
            </tbody>
          </table>
          <div className="block surface" style={{ marginTop: 12 }}>
            <div className="block-l">▸ Finding Register Summary</div>
            <p
              style={{
                fontSize: 11,
                color: "var(--ink-mid)",
                lineHeight: "1.6",
              }}
            >
              <strong style={{ color: "var(--ink)" }}>
                58 total findings.
              </strong>{" "}
              By severity: 7 Critical, 14 High, 22 Medium, 8 Low, 7 Info. By
              tier: 18 Tier 1 (0–72h action), 25 Tier 2 (30-day remediation),
              15 Info (monitor/validate). By domain: Credentials (12), Spoofed
              Domains (5), DNS &amp; Email (14), Infrastructure (13),
              MITRESight (11), Compliance (3).
            </p>
          </div>
        </div>
        {/* <div className="page-footer">
          <div>3 · Master Finding Register</div>
          <div>09 / 32</div>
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
            <div className="peer-card crit">
              <div className="peer-tag">
                <span className="peer-tag-l">Ransomware · Energy</span>
                <span className="pill crit">Critical</span>
              </div>
              <div className="peer-title">
                Encevo / Creos Luxembourg, ALPHV/BlackCat
              </div>
              <div className="peer-desc">
                Gas pipeline operator, same profile as Westfalen. 150GB+
                exfiltrated. Multi-week disruption. Pattern: VPN-credential
                entry → AD compromise → mass deployment.
              </div>
              <div className="peer-foot">
                <span>
                  Maps to <strong>F-001 · F-002</strong>
                </span>
                <span>
                  Cost: <strong>€15–25M</strong>
                </span>
              </div>
            </div>
            <div className="peer-card crit">
              <div className="peer-tag">
                <span className="peer-tag-l">Invoice Fraud · Energy</span>
                <span className="pill crit">Critical</span>
              </div>
              <div className="peer-title">
                German Mittelstand BEC: BKA 2025
              </div>
              <div className="peer-desc">
                47% increase in BEC targeting energy Mittelstand. LPG/gas
                distributors specifically named. Invoice substitution via
                mailbox-resident attacker on real payment threads.
              </div>
              <div className="peer-foot">
                <span>
                  Maps to <strong>F-001 · F-002 · F-003</strong>
                </span>
                <span>
                  Avg loss: <strong>€340K–€3.4M</strong>
                </span>
              </div>
            </div>
            <div className="peer-card high">
              <div className="peer-tag">
                <span className="peer-tag-l">
                  Stealer Campaigns · BSI 2025
                </span>
                <span className="pill high">High</span>
              </div>
              <div className="peer-title">
                Raccoon / RedLine / Vidar: German Corporate
              </div>
              <div className="peer-desc">
                62% increase in infostealer infections. 3 of Westfalen's
                exposed credentials are malware-derived, a direct match with
                this campaign cluster.
              </div>
              <div className="peer-foot">
                <span>
                  Maps to <strong>F-001</strong>
                </span>
                <span>
                  BSI:{" "}
                  <strong>Infection→sale: 48h · Sale→login: 5 days</strong>
                </span>
              </div>
            </div>
            <div className="peer-card high">
              <div className="peer-tag">
                <span className="peer-tag-l">
                  Hacktivism · European Energy
                </span>
                <span className="pill high">High</span>
              </div>
              <div className="peer-title">Killnet / NoName057(16) DDoS</div>
              <div className="peer-desc">
                Narrative-driven DDoS against German energy. Hydrogen/LPG role
                matches targeting criteria. 151 subdomains create wide DDoS
                surface.
              </div>
              <div className="peer-foot">
                <span>
                  Maps to <strong>F-006</strong> (151 subdomains)
                </span>
                <span>
                  Trigger: <strong>Public narrative</strong>
                </span>
              </div>
            </div>
            <div className="peer-card med">
              <div className="peer-tag">
                <span className="peer-tag-l">Supply-chain · IT</span>
                <span className="pill med">Medium</span>
              </div>
              <div className="peer-title">
                MOVEit / Third-Party Access Pattern
              </div>
              <div className="peer-desc">
                Energy companies rely on managed IT. Hosting concentration
                (89% Amazon) creates shared entry points across portfolio of
                services.
              </div>
              <div className="peer-foot">
                <span>
                  Maps to <strong>F-006</strong>
                </span>
                <span>
                  Question: <strong>3rd-party managed?</strong>
                </span>
              </div>
            </div>
            <div className="peer-card med">
              <div className="peer-tag">
                <span className="peer-tag-l">
                  IAB Targeting · Industrial Gas
                </span>
                <span className="pill med">Medium</span>
              </div>
              <div className="peer-title">
                Stealer-Log Initial Access Broker Pattern
              </div>
              <div className="peer-desc">
                Harvest creds → test VPN/OWA → establish persistence → deploy
                ransomware timed for supply-chain disruption. Westfalen
                profile matches IAB target criteria.
              </div>
              <div className="peer-foot">
                <span>
                  Maps to <strong>F-001</strong>
                </span>
                <span>
                  Window: <strong>5–14 days</strong>
                </span>
              </div>
            </div>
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
            <div className="rm-col urgent">
              <div className="rm-when">Now · 0–72h</div>
              <div className="rm-title">Immediate</div>
              <ul className="rm-list">
                <li>
                  <span className="n">01</span>
                  <span>
                    <strong>Force reset + session revoke</strong> for
                    h.beereboom, j.debnar, h.steenman. Deploy FIDO2 MFA.{" "}
                    <span className="ref">F-001</span>{" "}
                    <span className="eff s">Standard</span>
                  </span>
                </li>
                <li>
                  <span className="n">02</span>
                  <span>
                    <strong>EDR scan</strong> on 3 endpoints with
                    stealer-derived credentials.{" "}
                    <span className="ref">F-001</span>{" "}
                    <span className="eff q">Quick win</span>
                  </span>
                </li>
                <li>
                  <span className="n">03</span>
                  <span>
                    <strong>Validate all 33 accounts.</strong>{" "}
                    Current/disabled/legacy/third-party. Prioritise IT,
                    finance, legal. <span className="ref">F-001 · F-004</span>{" "}
                    <span className="eff s">Standard</span>
                  </span>
                </li>
                <li>
                  <span className="n">04</span>
                  <span>
                    <strong>Block 4 lookalike domains</strong> at email
                    gateway + DNS resolver. <span className="ref">F-003</span>{" "}
                    <span className="eff q">Quick win</span>
                  </span>
                </li>
                <li>
                  <span className="n">05</span>
                  <span>
                    <strong>Customer advisory:</strong> mandate callback on
                    payment-detail changes. <span className="ref">F-003</span>{" "}
                    <span className="eff q">Quick win</span>
                  </span>
                </li>
                <li>
                  <span className="n">06</span>
                  <span>
                    <strong>Review auth logs</strong> for 6 senior identities,
                    Oct 2024 to present. <span className="ref">F-004</span>{" "}
                    <span className="eff s">Standard</span>
                  </span>
                </li>
              </ul>
            </div>
            <div className="rm-col soon">
              <div className="rm-when">Short-term · 30 days</div>
              <div className="rm-title">Remediation</div>
              <ul className="rm-list">
                <li>
                  <span className="n">07</span>
                  <span>
                    <strong>DMARC → p=quarantine.</strong> Target p=reject by
                    day 60. <span className="ref">F-002</span>{" "}
                    <span className="eff q">Quick win</span>
                  </span>
                </li>
                <li>
                  <span className="n">08</span>
                  <span>
                    <strong>
                      Configure DKIM + publish CAA + MTA-STS + DNSSEC.
                    </strong>{" "}
                    <span className="ref">F-002 · F-005</span>{" "}
                    <span className="eff p">Project</span>
                  </span>
                </li>
                <li>
                  <span className="n">09</span>
                  <span>
                    <strong>Fix lame nameservers.</strong> ns1.dts-online.net,
                    ns3/4.icsmedia.de. <span className="ref">F-005</span>{" "}
                    <span className="eff s">Standard</span>
                  </span>
                </li>
                <li>
                  <span className="n">10</span>
                  <span>
                    <strong>Continuous credential monitoring.</strong> Add
                    weekly delta alerting.{" "}
                    <span className="ref">F-001 · F-007</span>{" "}
                    <span className="eff s">Standard</span>
                  </span>
                </li>
                <li>
                  <span className="n">11</span>
                  <span>
                    <strong>Asset inventory audit.</strong> Validate 151
                    subdomains. Retire staging/test environments.{" "}
                    <span className="ref">F-006</span>{" "}
                    <span className="eff p">Project</span>
                  </span>
                </li>
                <li>
                  <span className="n">12</span>
                  <span>
                    <strong>Defensive domain registrations.</strong>{" "}
                    Edit-distance neighbours of westfalen.com.{" "}
                    <span className="ref">F-003</span>{" "}
                    <span className="eff s">Standard</span>
                  </span>
                </li>
              </ul>
            </div>
            <div className="rm-col later">
              <div className="rm-when">Strategic · 90 days</div>
              <div className="rm-title">Board + Ongoing</div>
              <ul className="rm-list">
                <li>
                  <span className="n">13</span>
                  <span>
                    <strong>K2K HORIZON Assurance.</strong> Continuous
                    monitoring + weekly deltas.{" "}
                    <span className="eff p">Project</span>
                  </span>
                </li>
                <li>
                  <span className="n">14</span>
                  <span>
                    <strong>External attack surface management.</strong>{" "}
                    Living register + alerting.{" "}
                    <span className="eff p">Project</span>
                  </span>
                </li>
                <li>
                  <span className="n">15</span>
                  <span>
                    <strong>Brand protection.</strong> Lookalike monitoring +
                    takedown SLA. <span className="eff p">Project</span>
                  </span>
                </li>
                <li>
                  <span className="n">16</span>
                  <span>
                    <strong>Monthly executive report.</strong> HORIZON trend +
                    remediation status. <span className="eff p">Project</span>
                  </span>
                </li>
                <li>
                  <span className="n">17</span>
                  <span>
                    <strong>Incident playbook.</strong> Credential exposure,
                    BEC, brand impersonation, DDoS.{" "}
                    <span className="eff p">Project</span>
                  </span>
                </li>
                <li>
                  <span className="n">18</span>
                  <span>
                    <strong>NIS2 / KRITIS / GDPR posture.</strong> HORIZON as
                    regulatory evidence.{" "}
                    <span className="eff p">Project</span>
                  </span>
                </li>
              </ul>
            </div>
          </div>
          <div className="block surface" style={{ marginTop: 14 }}>
            <div className="block-l">▸ Owner Map · Suggested</div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: 16,
                fontSize: 11,
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: '"Manrope", sans-serif',
                    fontSize: 9,
                    letterSpacing: "0.18em",
                    color: "var(--cyan)",
                    textTransform: "uppercase",
                    marginBottom: 4,
                  }}
                >
                  IAM &amp; Endpoint
                </div>
                <div style={{ color: "var(--ink-mid)", lineHeight: "1.55" }}>
                  Actions 01–03, 06, 10. Owner:{" "}
                  <strong style={{ color: "var(--ink)" }}>
                    Leiter IT Services
                  </strong>
                  .
                </div>
              </div>
              <div>
                <div
                  style={{
                    fontFamily: '"Manrope", sans-serif',
                    fontSize: 9,
                    letterSpacing: "0.18em",
                    color: "var(--cyan)",
                    textTransform: "uppercase",
                    marginBottom: 4,
                  }}
                >
                  DNS, Mail &amp; Brand
                </div>
                <div style={{ color: "var(--ink-mid)", lineHeight: "1.55" }}>
                  Actions 04–05, 07–09, 12, 15. Owner:{" "}
                  <strong style={{ color: "var(--ink)" }}>
                    IT Manager + Comms
                  </strong>
                  .
                </div>
              </div>
              <div>
                <div
                  style={{
                    fontFamily: '"Manrope", sans-serif',
                    fontSize: 9,
                    letterSpacing: "0.18em",
                    color: "var(--cyan)",
                    textTransform: "uppercase",
                    marginBottom: 4,
                  }}
                >
                  Governance &amp; Board
                </div>
                <div style={{ color: "var(--ink-mid)", lineHeight: "1.55" }}>
                  Actions 11, 13–14, 16–18. Owner:{" "}
                  <strong style={{ color: "var(--ink)" }}>
                    CISO / Vorstand P&amp;E
                  </strong>
                  .
                </div>
              </div>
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
            <div className="app-no">B · 17 accounts · 25 sources</div>
          </div>
          <div className="subhead">B.1 Exposed Accounts (all 17)</div>
          <table className="tbl">
            <thead>
              <tr>
                <th style={{ width: 24 }}>#</th>
                <th>Name</th>
                <th>Title</th>
                <th>Email</th>
                <th>Organisation</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1</td>
                <td>Kirsten Herzig</td>
                <td>–</td>
                <td className="mono-cell">
                  <a
                    href="/cdn-cgi/l/email-protection"
                    className="__cf_email__"
                    data-cfemail="73185d1b1601091a14330416000715121f161d5d101c1e"
                  >
                    [email&nbsp;protected]
                  </a>
                </td>
                <td>–</td>
              </tr>
              <tr>
                <td>2</td>
                <td>Timo Monschau</td>
                <td>Head of Purchasing</td>
                <td className="mono-cell">
                  <a
                    href="/cdn-cgi/l/email-protection"
                    className="__cf_email__"
                    data-cfemail="fd89d39092938e9e959c88bd8a988e899b9c919893d39e9290"
                  >
                    [email&nbsp;protected]
                  </a>
                </td>
                <td>DELTA Qualitätsstahl GmbH</td>
              </tr>
              <tr>
                <td>3</td>
                <td>Dirk Kopplow</td>
                <td>Managing Director</td>
                <td className="mono-cell">
                  <a
                    href="/cdn-cgi/l/email-protection"
                    className="__cf_email__"
                    data-cfemail="482f3e272d082f3e272d662c2d"
                  >
                    [email&nbsp;protected]
                  </a>
                </td>
                <td>GVÖ Gebinde Verwertungsgesellschaft</td>
              </tr>
              <tr>
                <td>4</td>
                <td>Meike Schaeffler</td>
                <td>Vorstand P&amp;E</td>
                <td className="mono-cell">
                  <a
                    href="/cdn-cgi/l/email-protection"
                    className="__cf_email__"
                    data-cfemail="117c3f627279707477777d7463516674626577707d747f3f727e7c"
                  >
                    [email&nbsp;protected]
                  </a>
                </td>
                <td>QHSE</td>
              </tr>
              <tr>
                <td>5</td>
                <td>Torsten Jagdt</td>
                <td>Managing Director</td>
                <td className="mono-cell">
                  <a
                    href="/cdn-cgi/l/email-protection"
                    className="__cf_email__"
                    data-cfemail="a6d2c9d4d5d2c3c8f9ccc7c1c2d2e6d1c3d5d2c0c7cac3c888c5c9cb"
                  >
                    [email&nbsp;protected]
                  </a>
                </td>
                <td>TOI TOI &amp; DIXI Group GmbH</td>
              </tr>
              <tr>
                <td>6</td>
                <td>Oliver Klein</td>
                <td>IT Administrator</td>
                <td className="mono-cell">
                  <a
                    href="/cdn-cgi/l/email-protection"
                    className="__cf_email__"
                    data-cfemail="e38ccd888f868a8da39486909785828f868dcd808c8e"
                  >
                    [email&nbsp;protected]
                  </a>
                </td>
                <td>Thermotraffic</td>
              </tr>
              <tr>
                <td>7</td>
                <td>Frank Droste</td>
                <td>Informationssicherheitsbeauftragter</td>
                <td className="mono-cell">
                  <a
                    href="/cdn-cgi/l/email-protection"
                    className="__cf_email__"
                    data-cfemail="b6d098d2c4d9c5c2d3f6c1d3c5c2d0d7dad3d898d5d9db"
                  >
                    [email&nbsp;protected]
                  </a>
                </td>
                <td>Vivawest</td>
              </tr>
              <tr>
                <td>8</td>
                <td>Torben Schmeink</td>
                <td>Head of Legal &amp; Compliance</td>
                <td className="mono-cell">
                  <a
                    href="/cdn-cgi/l/email-protection"
                    className="__cf_email__"
                    data-cfemail="8efaa0fdede6e3ebe7e0e5cef9ebfdfae8efe2ebe0a0ede1e3"
                  >
                    [email&nbsp;protected]
                  </a>
                </td>
                <td>Westfalen AG</td>
              </tr>
              <tr>
                <td>9</td>
                <td>Thomas Perkmann</td>
                <td>Member, Chamber of Industry &amp; Commerce</td>
                <td className="mono-cell">
                  <a
                    href="/cdn-cgi/l/email-protection"
                    className="__cf_email__"
                    data-cfemail="bbcf95cbdec9d0d6dad5d5fbccdec8cfdddad7ded595d8d4d6"
                  >
                    [email&nbsp;protected]
                  </a>
                </td>
                <td>Westfalen AG</td>
              </tr>
              <tr>
                <td>10</td>
                <td>Marie Jaegers</td>
                <td>Financial Controllerin Industrial Gases</td>
                <td className="mono-cell">
                  <a
                    href="/cdn-cgi/l/email-protection"
                    className="__cf_email__"
                    data-cfemail="5c3172363d393b392e2f1c2b392f283a3d303932723f3331"
                  >
                    [email&nbsp;protected]
                  </a>
                </td>
                <td>Westfalen AG</td>
              </tr>
              <tr>
                <td>11</td>
                <td>Eva Boenisch</td>
                <td>IT Manager</td>
                <td className="mono-cell">
                  <a
                    href="/cdn-cgi/l/email-protection"
                    className="__cf_email__"
                    data-cfemail="284d064a474d46415b4b40685f4d5b5c4e49444d46064b4745"
                  >
                    [email&nbsp;protected]
                  </a>
                </td>
                <td>Westfalen AG</td>
              </tr>
              <tr>
                <td>12</td>
                <td>Carsten Wrobel</td>
                <td>Leiter IT Services</td>
                <td className="mono-cell">
                  <a
                    href="/cdn-cgi/l/email-protection"
                    className="__cf_email__"
                    data-cfemail="45266b32372a2720290532203631232429202b6b262a28"
                  >
                    [email&nbsp;protected]
                  </a>
                </td>
                <td>Westfalen AG</td>
              </tr>
              <tr>
                <td>13</td>
                <td>Dennis Wildt</td>
                <td>Head of Corporate Marketing</td>
                <td className="mono-cell">
                  <a
                    href="/cdn-cgi/l/email-protection"
                    className="__cf_email__"
                    data-cfemail="33571d5f5a405a49585a734456404755525f565d1d505c5e"
                  >
                    [email&nbsp;protected]
                  </a>
                </td>
                <td>Westfalen AG</td>
              </tr>
              <tr>
                <td>14</td>
                <td>Henk Jan Steenman</td>
                <td>Koudemiddelspecialist Sales</td>
                <td className="mono-cell">
                  <a
                    href="/cdn-cgi/l/email-protection"
                    className="__cf_email__"
                    data-cfemail="9af2b4e9eefffff4f7fbf4daedffe9eefcfbf6fff4b4f9f5f7"
                  >
                    [email&nbsp;protected]
                  </a>
                </td>
                <td>Westfalen Gassen Nederland BV</td>
              </tr>
              <tr>
                <td>15</td>
                <td>Evelien Neurink</td>
                <td>Administrative Employee</td>
                <td className="mono-cell">
                  <a
                    href="/cdn-cgi/l/email-protection"
                    className="__cf_email__"
                    data-cfemail="1a7f34747f6f687374715a6d7f696e7c7b767f7434797577"
                  >
                    [email&nbsp;protected]
                  </a>
                </td>
                <td>Westfalen Gassen Nederland BV</td>
              </tr>
              <tr>
                <td>16</td>
                <td>Bulter Jeroen</td>
                <td>ICT</td>
                <td className="mono-cell">
                  <a
                    href="/cdn-cgi/l/email-protection"
                    className="__cf_email__"
                    data-cfemail="f69cd894839a829384b68193858290979a9398d895999b"
                  >
                    [email&nbsp;protected]
                  </a>
                </td>
                <td>Westfalen Gassen Nederland BV</td>
              </tr>
              <tr>
                <td>17</td>
                <td>Stefan Gersmeier</td>
                <td>Head of Digital Program Office</td>
                <td className="mono-cell">
                  <a
                    href="/cdn-cgi/l/email-protection"
                    className="__cf_email__"
                    data-cfemail="364518515344455b535f5344764153454250575a53581855595b"
                  >
                    [email&nbsp;protected]
                  </a>
                </td>
                <td>Winkelmann Group</td>
              </tr>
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
          <div className="subhead">B.2 Breach Sources (all 25)</div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 10,
            }}
          >
            <table className="tbl">
              <thead>
                <tr>
                  <th style={{ width: 24 }}>#</th>
                  <th>Source</th>
                  <th style={{ width: 48 }}>Count</th>
                  <th style={{ width: 46 }}>Recent</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1</td>
                  <td>DemandScience</td>
                  <td>17</td>
                  <td>
                    <span className="pill info">No</span>
                  </td>
                </tr>
                <tr>
                  <td>2</td>
                  <td>BVD</td>
                  <td>6</td>
                  <td>
                    <span className="pill info">No</span>
                  </td>
                </tr>
                <tr>
                  <td>3</td>
                  <td>Apollo</td>
                  <td>4</td>
                  <td>
                    <span className="pill info">No</span>
                  </td>
                </tr>
                <tr>
                  <td>4</td>
                  <td>MyFitnessPal</td>
                  <td>4</td>
                  <td>
                    <span className="pill info">No</span>
                  </td>
                </tr>
                <tr>
                  <td>5</td>
                  <td>Synthient Credential Stuffing</td>
                  <td>3</td>
                  <td>
                    <span className="pill info">No</span>
                  </td>
                </tr>
                <tr>
                  <td>6</td>
                  <td>Cit0Day</td>
                  <td>3</td>
                  <td>
                    <span className="pill info">No</span>
                  </td>
                </tr>
                <tr>
                  <td>7</td>
                  <td>Canva</td>
                  <td>3</td>
                  <td>
                    <span className="pill info">No</span>
                  </td>
                </tr>
                <tr>
                  <td>8</td>
                  <td>Under Armour</td>
                  <td>2</td>
                  <td>
                    <span className="pill high">Yes</span>
                  </td>
                </tr>
                <tr>
                  <td>9</td>
                  <td>Collection1</td>
                  <td>2</td>
                  <td>
                    <span className="pill info">No</span>
                  </td>
                </tr>
                <tr>
                  <td>10</td>
                  <td>Data Troll Stealer Logs</td>
                  <td>1</td>
                  <td>
                    <span className="pill high">Yes</span>
                  </td>
                </tr>
                <tr>
                  <td>11</td>
                  <td>Odido</td>
                  <td>1</td>
                  <td>
                    <span className="pill high">Yes</span>
                  </td>
                </tr>
                <tr>
                  <td>12</td>
                  <td>Naz API</td>
                  <td>1</td>
                  <td>
                    <span className="pill info">No</span>
                  </td>
                </tr>
                <tr>
                  <td>13</td>
                  <td>Telegram Combolists</td>
                  <td>1</td>
                  <td>
                    <span className="pill info">No</span>
                  </td>
                </tr>
              </tbody>
            </table>
            <table className="tbl">
              <thead>
                <tr>
                  <th style={{ width: 24 }}>#</th>
                  <th>Source</th>
                  <th style={{ width: 48 }}>Count</th>
                  <th style={{ width: 46 }}>Recent</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>14</td>
                  <td>Telegram Stealer Logs</td>
                  <td>1</td>
                  <td>
                    <span className="pill info">No</span>
                  </td>
                </tr>
                <tr>
                  <td>15</td>
                  <td>Stealer Logs Jan2025</td>
                  <td>1</td>
                  <td>
                    <span className="pill info">No</span>
                  </td>
                </tr>
                <tr>
                  <td>16</td>
                  <td>Alien Stealer Logs</td>
                  <td>1</td>
                  <td>
                    <span className="pill info">No</span>
                  </td>
                </tr>
                <tr>
                  <td>17</td>
                  <td>Synthient Stealer Log</td>
                  <td>1</td>
                  <td>
                    <span className="pill info">No</span>
                  </td>
                </tr>
                <tr>
                  <td>18</td>
                  <td>Verifications.io</td>
                  <td>1</td>
                  <td>
                    <span className="pill info">No</span>
                  </td>
                </tr>
                <tr>
                  <td>19</td>
                  <td>PDL</td>
                  <td>1</td>
                  <td>
                    <span className="pill info">No</span>
                  </td>
                </tr>
                <tr>
                  <td>20</td>
                  <td>GateHub</td>
                  <td>1</td>
                  <td>
                    <span className="pill info">No</span>
                  </td>
                </tr>
                <tr>
                  <td>21</td>
                  <td>NetEase</td>
                  <td>1</td>
                  <td>
                    <span className="pill info">No</span>
                  </td>
                </tr>
                <tr>
                  <td>22</td>
                  <td>Dodonew</td>
                  <td>1</td>
                  <td>
                    <span className="pill info">No</span>
                  </td>
                </tr>
                <tr>
                  <td>23</td>
                  <td>Onliner Spambot</td>
                  <td>1</td>
                  <td>
                    <span className="pill info">No</span>
                  </td>
                </tr>
                <tr>
                  <td>24</td>
                  <td>2844 Breaches</td>
                  <td>1</td>
                  <td>
                    <span className="pill info">No</span>
                  </td>
                </tr>
                <tr>
                  <td>25</td>
                  <td>Nitro</td>
                  <td>1</td>
                  <td>
                    <span className="pill info">No</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 10,
              marginTop: 14,
            }}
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
                  <tr>
                    <td>2011</td>
                    <td>1</td>
                    <td>Legacy</td>
                  </tr>
                  <tr>
                    <td>2015</td>
                    <td>1</td>
                    <td>Legacy</td>
                  </tr>
                  <tr>
                    <td>2017</td>
                    <td>1</td>
                    <td>Legacy</td>
                  </tr>
                  <tr>
                    <td>2018</td>
                    <td>9</td>
                    <td>Historic cluster</td>
                  </tr>
                  <tr>
                    <td>2019</td>
                    <td>8</td>
                    <td>Historic cluster</td>
                  </tr>
                  <tr>
                    <td>2020</td>
                    <td>4</td>
                    <td>Historic</td>
                  </tr>
                  <tr>
                    <td>2021</td>
                    <td>6</td>
                    <td>Historic</td>
                  </tr>
                  <tr>
                    <td>2023</td>
                    <td>1</td>
                    <td>Recent</td>
                  </tr>
                  <tr>
                    <td>2024</td>
                    <td>19</td>
                    <td>
                      <span className="pill high">Peak year</span>
                    </td>
                  </tr>
                  <tr>
                    <td>2025</td>
                    <td>9</td>
                    <td>Validation required</td>
                  </tr>
                  <tr>
                    <td>2026</td>
                    <td>1</td>
                    <td>Priority review</td>
                  </tr>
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
                  <tr>
                    <td>PII Exposures</td>
                    <td>89</td>
                    <td>
                      <span className="pill poor">Poor</span>
                    </td>
                  </tr>
                  <tr>
                    <td>Email Exposures</td>
                    <td>30</td>
                    <td>
                      <span className="pill poor">Poor</span>
                    </td>
                  </tr>
                  <tr>
                    <td>Username Exposures</td>
                    <td>12</td>
                    <td>
                      <span className="pill med">Medium</span>
                    </td>
                  </tr>
                  <tr>
                    <td>Password Exposures</td>
                    <td>5</td>
                    <td>
                      <span className="pill poor">Poor</span>
                    </td>
                  </tr>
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
                  <tr>
                    <td>Critical Risk</td>
                    <td>3.03</td>
                    <td>30.0%</td>
                    <td>0.91</td>
                  </tr>
                  <tr>
                    <td>Password Exposure Rate</td>
                    <td>9.09</td>
                    <td>25.0%</td>
                    <td>2.27</td>
                  </tr>
                  <tr>
                    <td>Recent Breach Activity</td>
                    <td>6.67</td>
                    <td>20.0%</td>
                    <td>1.33</td>
                  </tr>
                  <tr>
                    <td>Password Security Quality</td>
                    <td>0.0</td>
                    <td>15.0%</td>
                    <td>0.0</td>
                  </tr>
                  <tr>
                    <td>Breach Source Diversity</td>
                    <td>27.96</td>
                    <td>10.0%</td>
                    <td>2.80</td>
                  </tr>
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
              C · 4 lookalikes · 30 sentiment records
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
              <tr>
                <td className="mono-cell">westfale.com</td>
                <td>66</td>
                <td>
                  <span className="pill med">Medium</span>
                </td>
                <td>Omission</td>
                <td>1</td>
                <td>Yes</td>
                <td>Yes</td>
                <td>200</td>
              </tr>
              <tr>
                <td className="mono-cell">westfallen.com</td>
                <td>60</td>
                <td>
                  <span className="pill med">Medium</span>
                </td>
                <td>Repetition</td>
                <td>1</td>
                <td>Yes</td>
                <td>Yes</td>
                <td>200</td>
              </tr>
              <tr>
                <td className="mono-cell">westfalon.com</td>
                <td>58</td>
                <td>
                  <span className="pill med">Medium</span>
                </td>
                <td>Vowel-swap</td>
                <td>1</td>
                <td>Yes</td>
                <td>Yes</td>
                <td>200</td>
              </tr>
              <tr>
                <td className="mono-cell">west.falen.com</td>
                <td>21</td>
                <td>
                  <span className="pill good">Good</span>
                </td>
                <td>Subdomain</td>
                <td>–</td>
                <td>Yes</td>
                <td>No</td>
                <td>200</td>
              </tr>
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
              <tr>
                <td>Email Capable Domains</td>
                <td>
                  <span className="pill med">Medium</span>
                </td>
                <td>2 domains</td>
                <td>Prioritise monitoring &amp; takedown</td>
              </tr>
              <tr>
                <td>Active Domains</td>
                <td>
                  <span className="pill med">Medium</span>
                </td>
                <td>4 domains</td>
                <td>Continuous monitoring</td>
              </tr>
              <tr>
                <td>Registrar Concentration</td>
                <td>
                  <span className="pill poor">Poor</span>
                </td>
                <td>Single</td>
                <td>Coordinate takedown process</td>
              </tr>
              <tr>
                <td>Infrastructure Diversity</td>
                <td>
                  <span className="pill good">Good</span>
                </td>
                <td>Single host</td>
                <td>Track infrastructure reuse</td>
              </tr>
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
              <tr>
                <td>
                  <span className="pill good">Validated</span>
                </td>
                <td>
                  <span className="pill crit">Critical</span>
                </td>
                <td>Case T-303/02 Westfalen Gassen Nederland BV (EUR-Lex)</td>
                <td>
                  EU cartel penalty against Westfalen entity. Provides
                  attacker pretext.
                </td>
              </tr>
              <tr>
                <td>
                  <span className="pill good">Validated</span>
                </td>
                <td>
                  <span className="pill crit">Critical</span>
                </td>
                <td>DUH v. Nordrhein-Westfalen (Climate litigation)</td>
                <td>
                  Climate case in Westfalen's operating region.
                  Energy-transition pretext.
                </td>
              </tr>
              <tr>
                <td>
                  <span className="pill good">Validated</span>
                </td>
                <td>
                  <span className="pill med">Medium</span>
                </td>
                <td>westfalen.com Reviews (ScamAdviser)</td>
                <td>Domain queried for legitimacy. Monitoring indicator.</td>
              </tr>
              <tr>
                <td>
                  <span className="pill good">Validated</span>
                </td>
                <td>
                  <span className="pill info">Info</span>
                </td>
                <td>Competition Commission, Westfalen case</td>
                <td>Historical EU competition case. Public record.</td>
              </tr>
              <tr>
                <td>
                  <span className="pill good">Validated</span>
                </td>
                <td>
                  <span className="pill info">Info</span>
                </td>
                <td>Westfalen AG, Glassdoor (3.2 rating)</td>
                <td>
                  Employee sentiment. Recruitment-themed phishing pretext.
                </td>
              </tr>
              <tr>
                <td>
                  <span className="pill poor">Excluded</span>
                </td>
                <td>
                  <span className="pill crit">Critical</span>
                </td>
                <td>Fraud By Company Based In North Rhine Westphalia</td>
                <td>
                  Refers to NRW region, not Westfalen AG. Generic fraud post.
                </td>
              </tr>
              <tr>
                <td>
                  <span className="pill poor">Excluded</span>
                </td>
                <td>
                  <span className="pill crit">Critical</span>
                </td>
                <td>Caution with door-to-door sales for cable connection</td>
                <td>
                  NRW police warning about cable TV scam. No relation to
                  Westfalen AG.
                </td>
              </tr>
              <tr>
                <td>
                  <span className="pill poor">Excluded</span>
                </td>
                <td>
                  <span className="pill crit">Critical</span>
                </td>
                <td>Telegram interview scam</td>
                <td>Generic scam post. No relation to target.</td>
              </tr>
            </tbody>
          </table>
          <div className="note" style={{ marginTop: 8 }}>
            + 22 additional excluded records: horse breed (r/Horses,
            r/Equestrian), battleship (War Thunder), hotels (Westfalenhof,
            Hotel Westfalenhaus), apartments (Dover DE), regional stereotypes,
            heraldry, Westfalia EU reviews, Yelp/Cologne listing, Westfalen
            Hof restaurant, German citizenship discussion.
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
                  <tr>
                    <td>Attack Surface</td>
                    <td>42.20</td>
                    <td>23.0%</td>
                    <td>9.71</td>
                  </tr>
                  <tr>
                    <td>Service Exposure</td>
                    <td>33.06</td>
                    <td>18.0%</td>
                    <td>5.95</td>
                  </tr>
                  <tr>
                    <td>Website Reputation</td>
                    <td>5.00</td>
                    <td>18.0%</td>
                    <td>0.90</td>
                  </tr>
                  <tr>
                    <td>Infrastructure Diversity</td>
                    <td>17.12</td>
                    <td>10.0%</td>
                    <td>1.71</td>
                  </tr>
                  <tr>
                    <td>Geographic Spread</td>
                    <td>15.05</td>
                    <td>10.0%</td>
                    <td>1.51</td>
                  </tr>
                  <tr>
                    <td>Subdomain Risk</td>
                    <td>7.05</td>
                    <td>11.0%</td>
                    <td>0.78</td>
                  </tr>
                  <tr>
                    <td>DNS Audit</td>
                    <td>40.00</td>
                    <td>10.0%</td>
                    <td>4.00</td>
                  </tr>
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
                  <tr>
                    <td>Amazon</td>
                    <td>17</td>
                    <td>
                      <strong style={{ color: "var(--poor-text)" }}>
                        89.47%
                      </strong>
                    </td>
                  </tr>
                  <tr>
                    <td>Azure</td>
                    <td>2</td>
                    <td>10.53%</td>
                  </tr>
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
                  <tr>
                    <td>Malicious</td>
                    <td>
                      <span className="pill good">0</span>
                    </td>
                  </tr>
                  <tr>
                    <td>Suspicious</td>
                    <td>
                      <span className="pill good">0</span>
                    </td>
                  </tr>
                  <tr>
                    <td>Undetected</td>
                    <td>34</td>
                  </tr>
                  <tr>
                    <td>Harmless</td>
                    <td>57</td>
                  </tr>
                  <tr>
                    <td>Timeout</td>
                    <td>0</td>
                  </tr>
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
                  <tr>
                    <td>Germany</td>
                    <td>19</td>
                  </tr>
                  <tr>
                    <td>Unknown</td>
                    <td>17</td>
                  </tr>
                  <tr>
                    <td>United States</td>
                    <td>5</td>
                  </tr>
                  <tr>
                    <td>Netherlands</td>
                    <td>2</td>
                  </tr>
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
                  <tr>
                    <td>Other</td>
                    <td>146</td>
                  </tr>
                  <tr>
                    <td>APIs</td>
                    <td>3</td>
                  </tr>
                  <tr>
                    <td>Admin / Portals</td>
                    <td>2</td>
                  </tr>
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
              All 151 subdomains discovered for westfalen.com. Registrar{" "}
              <strong style={{ color: "var(--ink)" }}>COREhub, S.R.L.</strong>{" "}
              Domain created{" "}
              <span className="mono" style={{ color: "var(--cyan)" }}>
                1996-10-17
              </span>
              , expires{" "}
              <span className="mono" style={{ color: "var(--cyan)" }}>
                2027-10-16
              </span>
              . All assessed at Low individual risk; aggregate risk arises
              from breadth and presence of staging/test subdomains. Full table
              on pages 16–18.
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
                Complete Subdomain Register · 1 of 3
              </div>
              <div className="app-sub">
                Subdomains 1–50 of 151. Cross-reference column for stage/test
                environments and exposed portals.
              </div>
            </div>
            <div className="app-no">001 → 050</div>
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
              <tr>
                <td className="num">1</td>
                <td className="sub">sapb2b1.ms.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">2</td>
                <td className="sub">docs.westfalen.com</td>
                <td className="ip">46.183.45.131</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">3</td>
                <td className="sub">blog.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">4</td>
                <td className="sub">webcube.westfalen.com</td>
                <td className="ip">46.183.45.131</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">5</td>
                <td className="sub">www.karriere.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">6</td>
                <td className="sub">www.vp.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">7</td>
                <td className="sub">brand.westfalen.com</td>
                <td className="ip">3.124.136.197</td>
                <td className="st ok">200 OK</td>
              </tr>
              <tr>
                <td className="num">8</td>
                <td className="sub">smpp.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">9</td>
                <td className="sub">fuel-api.westfalen.com</td>
                <td className="ip">57.153.115.215</td>
                <td className="st ok">200 OK</td>
              </tr>
              <tr>
                <td className="num">10</td>
                <td className="sub">portal.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">11</td>
                <td className="sub">temp.test.blog.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">12</td>
                <td className="sub">heiznavigator.westfalen.com</td>
                <td className="ip">57.153.115.215</td>
                <td className="st ok">200 OK</td>
              </tr>
              <tr>
                <td className="num">13</td>
                <td className="sub">box.westfalen.com</td>
                <td className="ip">139.28.245.21</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">14</td>
                <td className="sub">webcube-test.westfalen.com</td>
                <td className="ip">46.183.45.131</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">15</td>
                <td className="sub">compass.westfalen.com</td>
                <td className="ip">57.153.115.215</td>
                <td className="st ok">200 OK</td>
              </tr>
              <tr>
                <td className="num">16</td>
                <td className="sub">www.cag.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">17</td>
                <td className="sub">www.webcube.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">18</td>
                <td className="sub">aktion.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">19</td>
                <td className="sub">
                  www.newsletterverwaltung.westfalen.com
                </td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">20</td>
                <td className="sub">news.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">21</td>
                <td className="sub">headventures.westfalen.com</td>
                <td className="ip">57.153.115.215</td>
                <td className="st ok">200 OK</td>
              </tr>
              <tr>
                <td className="num">22</td>
                <td className="sub">ras.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">23</td>
                <td className="sub">www.pas-defra1.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">24</td>
                <td className="sub">s4cal.westfalen.com</td>
                <td className="ip">13.69.30.255</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">25</td>
                <td className="sub">hub.staging.westfalen.com</td>
                <td className="ip">3.68.44.174</td>
                <td className="st ok">200 OK</td>
              </tr>
              <tr>
                <td className="num">26</td>
                <td className="sub">www.box.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">27</td>
                <td className="sub">safms.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">28</td>
                <td className="sub">gaas.staging.westfalen.com</td>
                <td className="ip">3.170.3.129</td>
                <td className="st ok">200 OK</td>
              </tr>
              <tr>
                <td className="num">29</td>
                <td className="sub">westfalen.com</td>
                <td className="ip">57.153.115.215</td>
                <td className="st ok">200 OK</td>
              </tr>
              <tr>
                <td className="num">30</td>
                <td className="sub">qas.gpt.westfalen.com</td>
                <td className="ip">57.153.162.77</td>
                <td className="st ok">200 OK</td>
              </tr>
              <tr>
                <td className="num">31</td>
                <td className="sub">www.extranet.westfalen.com</td>
                <td className="ip">57.153.115.215</td>
                <td className="st ok">200 OK</td>
              </tr>
              <tr>
                <td className="num">32</td>
                <td className="sub">ns5.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">33</td>
                <td className="sub">mc.westfalen.com</td>
                <td className="ip">20.86.48.136</td>
                <td className="st ok">200 OK</td>
              </tr>
              <tr>
                <td className="num">34</td>
                <td className="sub">fluessiggas-staging.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">35</td>
                <td className="sub">safms-test.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">36</td>
                <td className="sub">iem.westfalen.com</td>
                <td className="ip">139.28.245.29</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">37</td>
                <td className="sub">image.email.westfalen.com</td>
                <td className="ip">13.33.88.58</td>
                <td className="st fb">403 Forbidden</td>
              </tr>
              <tr>
                <td className="num">38</td>
                <td className="sub">id.staging.westfalen.com</td>
                <td className="ip">172.67.172.106</td>
                <td className="st ok">200 OK</td>
              </tr>
              <tr>
                <td className="num">39</td>
                <td className="sub">smpd.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">40</td>
                <td className="sub">id.westfalen.com</td>
                <td className="ip">172.67.163.236</td>
                <td className="st ok">200 OK</td>
              </tr>
              <tr>
                <td className="num">41</td>
                <td className="sub">www.ras.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">42</td>
                <td className="sub">www.gaz-france.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">43</td>
                <td className="sub">www.stellen-api.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">44</td>
                <td className="sub">www.datafer.westfalen.com</td>
                <td className="ip">3.165.75.86</td>
                <td className="st ok">200 OK</td>
              </tr>
              <tr>
                <td className="num">45</td>
                <td className="sub">cavok.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">46</td>
                <td className="sub">www.partner.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">47</td>
                <td className="sub">www.paste.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">48</td>
                <td className="sub">netweaver.westfalen.com</td>
                <td className="ip">–</td>
                <td className="st ur">Unreachable</td>
              </tr>
              <tr>
                <td className="num">49</td>
                <td className="sub">karriere.westfalen.com</td>
                <td className="ip">130.214.193.81</td>
                <td className="st ok">200 OK</td>
              </tr>
              <tr>
                <td className="num">50</td>
                <td className="sub">www.charge.westfalen.com</td>
                <td className="ip">34.250.11.42</td>
                <td className="st ok">200 OK</td>
              </tr>
            </tbody>
          </table>
        </div>
        {/* <div className="page-footer">
          <div>Appendix D.6 · Subdomain Register</div>
          <div>18 / 32</div>
        </div> */}
      </section>
      {/* ============ PAGE 17 · SUBDOMAIN REGISTER 2/3 ============ */}
      <section className="page" data-screen-label="17 Subdomain Register 2/3">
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
        {/* <div className="page-footer">
          <div>Appendix D.6 · Subdomain Register</div>
          <div>19 / 32</div>
        </div> */}
      </section>
      {/* ============ PAGE 18 · SUBDOMAIN REGISTER 3/3 ============ */}
      <section className="page" data-screen-label="18 Subdomain Register 3/3">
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
        {/* <div className="page-footer">
          <div>Appendix D.6 · Subdomain Register</div>
          <div>20 / 32</div>
        </div> */}
      </section>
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
                Section-wise scorecard from the 46-check DNS audit (Grade C,
                60/100). Maps directly to findings F-018 through F-031.
              </div>
            </div>
            <div className="app-no">E · Grade C · 60/100</div>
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
              <tr>
                <td>Zone Transfer</td>
                <td>
                  <span
                    style={{ color: "var(--good-text)", fontWeight: 600 }}
                  >
                    4
                  </span>
                </td>
                <td>0</td>
                <td>0</td>
                <td>0</td>
                <td>4</td>
              </tr>
              <tr>
                <td>Nameserver Security</td>
                <td>4</td>
                <td>
                  <span
                    style={{ color: "var(--poor-text)", fontWeight: 600 }}
                  >
                    1
                  </span>
                </td>
                <td>1</td>
                <td>1</td>
                <td>7</td>
              </tr>
              <tr>
                <td>DNSSEC</td>
                <td>0</td>
                <td>
                  <span
                    style={{ color: "var(--poor-text)", fontWeight: 600 }}
                  >
                    3
                  </span>
                </td>
                <td>1</td>
                <td>0</td>
                <td>4</td>
              </tr>
              <tr>
                <td>SPF</td>
                <td>4</td>
                <td>0</td>
                <td>1</td>
                <td>0</td>
                <td>5</td>
              </tr>
              <tr>
                <td>DMARC</td>
                <td>3</td>
                <td>
                  <span
                    style={{ color: "var(--poor-text)", fontWeight: 600 }}
                  >
                    1
                  </span>
                </td>
                <td>1</td>
                <td>0</td>
                <td>5</td>
              </tr>
              <tr>
                <td>DKIM</td>
                <td>0</td>
                <td>
                  <span
                    style={{ color: "var(--poor-text)", fontWeight: 600 }}
                  >
                    1
                  </span>
                </td>
                <td>0</td>
                <td>0</td>
                <td>1</td>
              </tr>
              <tr>
                <td>Advanced Email Security</td>
                <td>2</td>
                <td>
                  <span
                    style={{ color: "var(--poor-text)", fontWeight: 600 }}
                  >
                    1
                  </span>
                </td>
                <td>1</td>
                <td>1</td>
                <td>5</td>
              </tr>
              <tr>
                <td>Certificate &amp; Web DNS</td>
                <td>0</td>
                <td>
                  <span
                    style={{ color: "var(--poor-text)", fontWeight: 600 }}
                  >
                    1
                  </span>
                </td>
                <td>0</td>
                <td>3</td>
                <td>4</td>
              </tr>
              <tr>
                <td>Infrastructure Exposure</td>
                <td>3</td>
                <td>0</td>
                <td>2</td>
                <td>1</td>
                <td>6</td>
              </tr>
              <tr>
                <td>Blacklist / Reputation</td>
                <td>
                  <span
                    style={{ color: "var(--good-text)", fontWeight: 600 }}
                  >
                    2
                  </span>
                </td>
                <td>0</td>
                <td>0</td>
                <td>0</td>
                <td>2</td>
              </tr>
              <tr>
                <td>Compliance &amp; Governance</td>
                <td>2</td>
                <td>0</td>
                <td>1</td>
                <td>0</td>
                <td>3</td>
              </tr>
            </tbody>
          </table>
          <div className="tile-grid col-4" style={{ marginTop: 14 }}>
            <div className="tile semantic-good">
              <div className="tile-num good">24</div>
              <div className="tile-label">Pass</div>
            </div>
            <div className="tile semantic-poor">
              <div className="tile-num poor">8</div>
              <div className="tile-label">Fail</div>
            </div>
            <div className="tile semantic-med">
              <div className="tile-num med">8</div>
              <div className="tile-label">Warn</div>
            </div>
            <div className="tile">
              <div className="tile-num navy">6</div>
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
              DNSSEC chain is the largest material gap (3 fails: DS, DNSKEY,
              RRSIG all absent), followed by DKIM (single fail: no common
              selector responding) and DMARC enforcement (p=none). Strong
              basics on zone transfer and reputation.{" "}
              <strong style={{ color: "var(--ink)" }}>
                Closing DNSSEC + DMARC enforcement + DKIM signing alone would
                lift the grade to B.
              </strong>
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
            <div className="app-no">F · 82% avg confidence</div>
          </div>
          <div className="tile-grid col-4">
            <div className="tile semantic-poor">
              <div className="tile-num poor">High</div>
              <div className="tile-label">Overall Severity</div>
            </div>
            <div className="tile">
              <div className="tile-num navy">11</div>
              <div className="tile-label">Hypotheses</div>
            </div>
            <div className="tile">
              <div className="tile-num navy">11</div>
              <div className="tile-label">Defender Actions</div>
            </div>
            <div className="tile">
              <div className="tile-num cyan">331</div>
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
            <tbody>
              <tr>
                <td>1</td>
                <td>Credential Phishing Preparation</td>
                <td>
                  <span className="pill high">High</span>
                </td>
                <td className="mono-cell">T1566.002</td>
                <td>Initial Access</td>
                <td>
                  <strong style={{ color: "var(--cyan)" }}>76%</strong>
                </td>
                <td>BlackTech, MuddyWater</td>
              </tr>
              <tr>
                <td>2</td>
                <td>Credential Phishing Preparation</td>
                <td>
                  <span className="pill high">High</span>
                </td>
                <td className="mono-cell">T1566</td>
                <td>Initial Access</td>
                <td>
                  <strong style={{ color: "var(--cyan)" }}>74%</strong>
                </td>
                <td>Axiom, GOLD SOUTHFIELD</td>
              </tr>
              <tr>
                <td>3</td>
                <td>Exposed Portal</td>
                <td>
                  <span className="pill high">High</span>
                </td>
                <td className="mono-cell">T1584.004</td>
                <td>Resource Dev.</td>
                <td>
                  <strong style={{ color: "var(--cyan)" }}>71%</strong>
                </td>
                <td>Lazarus Group, Volt Typhoon</td>
              </tr>
              <tr>
                <td>4</td>
                <td>Exposed Portal</td>
                <td>
                  <span className="pill med">Medium</span>
                </td>
                <td className="mono-cell">T1190</td>
                <td>Initial Access</td>
                <td>66%</td>
                <td>Rocke, Threat Group-3390</td>
              </tr>
              <tr>
                <td>5</td>
                <td>Valid Accounts Follow-on</td>
                <td>
                  <span className="pill med">Medium</span>
                </td>
                <td className="mono-cell">T1078.004</td>
                <td>Initial Access</td>
                <td>61%</td>
                <td>APT29, APT5</td>
              </tr>
              <tr>
                <td>6</td>
                <td>Credential Phishing Preparation</td>
                <td>
                  <span className="pill med">Medium</span>
                </td>
                <td className="mono-cell">T1583.001</td>
                <td>Resource Dev.</td>
                <td>61%</td>
                <td>APT28, TA505</td>
              </tr>
              <tr>
                <td>7</td>
                <td>Exposed Portal</td>
                <td>
                  <span className="pill med">Medium</span>
                </td>
                <td className="mono-cell">T1133</td>
                <td>Initial Access</td>
                <td>57%</td>
                <td>TeamTNT, FIN13</td>
              </tr>
              <tr>
                <td>8</td>
                <td>Brand News Pivot</td>
                <td>
                  <span className="pill med">Medium</span>
                </td>
                <td className="mono-cell">T1595</td>
                <td>Reconnaissance</td>
                <td>56%</td>
                <td>–</td>
              </tr>
              <tr>
                <td>9</td>
                <td>Valid Accounts Follow-on</td>
                <td>
                  <span className="pill med">Medium</span>
                </td>
                <td className="mono-cell">T1110.004</td>
                <td>Credential Access</td>
                <td>55%</td>
                <td>Chimera</td>
              </tr>
              <tr>
                <td>10</td>
                <td>Exposed Portal</td>
                <td>
                  <span className="pill med">Medium</span>
                </td>
                <td className="mono-cell">T1021</td>
                <td>Lateral Movement</td>
                <td>54%</td>
                <td>Wizard Spider</td>
              </tr>
              <tr>
                <td>11</td>
                <td>Unclassified Infrastructure</td>
                <td>
                  <span className="pill low">Low</span>
                </td>
                <td className="mono-cell">T1595</td>
                <td>Reconnaissance</td>
                <td>52%</td>
                <td>–</td>
              </tr>
            </tbody>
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
              <tr>
                <td className="mono-cell">T1078 Valid Accounts</td>
                <td>
                  <span className="pill crit">Critical</span>
                </td>
                <td>7 exposed passwords</td>
                <td className="mono-cell">
                  D3-MFA · D3-AL · D3-ANCI · D3-UAP
                </td>
              </tr>
              <tr>
                <td className="mono-cell">T1555 Credentials from Stores</td>
                <td>
                  <span className="pill crit">Critical</span>
                </td>
                <td>25 breach sources</td>
                <td className="mono-cell">
                  D3-CR · D3-CHN · D3-PWA · D3-LFP
                </td>
              </tr>
              <tr>
                <td className="mono-cell">T1110 Brute Force</td>
                <td>
                  <span className="pill high">High</span>
                </td>
                <td>7 cracking-target records</td>
                <td className="mono-cell">
                  D3-AL · D3-ANET · D3-MFA · D3-CR
                </td>
              </tr>
              <tr>
                <td className="mono-cell">T1566 Phishing</td>
                <td>
                  <span className="pill med">Medium</span>
                </td>
                <td>25 breach sources</td>
                <td className="mono-cell">
                  D3-MA · D3-MFA · D3-UA · D3-EHPV
                </td>
              </tr>
              <tr>
                <td className="mono-cell">T1005 Data from Local System</td>
                <td>
                  <span className="pill med">Medium</span>
                </td>
                <td>70 accounts with PII</td>
                <td className="mono-cell">D3-FE · D3-LFP · D3-FAM</td>
              </tr>
              <tr>
                <td className="mono-cell">T1583.001 Acquire Domains</td>
                <td>
                  <span className="pill med">Medium</span>
                </td>
                <td>4 lookalike domains</td>
                <td className="mono-cell">D3-DNSAL · D3-DNSDL · D3-HD</td>
              </tr>
              <tr>
                <td className="mono-cell">T1608.003 Stage Capabilities</td>
                <td>
                  <span className="pill med">Medium</span>
                </td>
                <td>Lookalike TLS certs</td>
                <td className="mono-cell">D3-CTL · D3-CA</td>
              </tr>
              <tr>
                <td className="mono-cell">T1566.002 Spearphishing Link</td>
                <td>
                  <span className="pill med">Medium</span>
                </td>
                <td>4 attacker-controlled domains</td>
                <td className="mono-cell">D3-EHPV · D3-MFA · D3-UA</td>
              </tr>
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
                DORA, NIS2, NIST CSF and ISO 27001 controls mapped to the 11
                threat hypotheses; evidence provenance metadata.
              </div>
            </div>
            <div className="app-no">F.3–F.5</div>
          </div>
          <div className="subhead">F.3 Compliance Mapping</div>
          <table className="tbl">
            <thead>
              <tr>
                <th style={{ width: 80 }}>Framework</th>
                <th>Control</th>
                <th style={{ width: 130 }}>Mapped Hypotheses</th>
                <th style={{ width: 74 }}>Confidence</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <span className="pill navy">DORA</span>
                </td>
                <td>Art.9 ICT risk management</td>
                <td>
                  <strong style={{ color: "var(--poor-text)" }}>11</strong>{" "}
                  (all)
                </td>
                <td>85%</td>
              </tr>
              <tr>
                <td>
                  <span className="pill navy">NIS2</span>
                </td>
                <td>Art.21(2)(g) Human factor &amp; MFA</td>
                <td>
                  <strong>6</strong>
                </td>
                <td>85%</td>
              </tr>
              <tr>
                <td>
                  <span className="pill cyan">NIST CSF</span>
                </td>
                <td>PR.IP Information Protection</td>
                <td>4</td>
                <td>85%</td>
              </tr>
              <tr>
                <td>
                  <span className="pill navy">NIS2</span>
                </td>
                <td>Art.21(2)(b) Network Segmentation</td>
                <td>3</td>
                <td>85%</td>
              </tr>
              <tr>
                <td>
                  <span className="pill cyan">NIST CSF</span>
                </td>
                <td>PR.AC Access Control</td>
                <td>3</td>
                <td>85%</td>
              </tr>
              <tr>
                <td>
                  <span className="pill info">ISO 27001</span>
                </td>
                <td>A.5.15 Access Control</td>
                <td>2</td>
                <td>85%</td>
              </tr>
              <tr>
                <td>
                  <span className="pill info">ISO 27001</span>
                </td>
                <td>A.5.7 Threat Intelligence</td>
                <td>2</td>
                <td>85%</td>
              </tr>
              <tr>
                <td>
                  <span className="pill info">ISO 27001</span>
                </td>
                <td>A.8.16 Monitoring Activities</td>
                <td>2</td>
                <td>85%</td>
              </tr>
              <tr>
                <td>
                  <span className="pill navy">NIS2</span>
                </td>
                <td>Art.21(2)(c) Vulnerability Handling</td>
                <td>2</td>
                <td>85%</td>
              </tr>
              <tr>
                <td>
                  <span className="pill navy">NIS2</span>
                </td>
                <td>Art.21(2)(d) Incident Handling</td>
                <td>2</td>
                <td>85%</td>
              </tr>
              <tr>
                <td>
                  <span className="pill cyan">NIST CSF</span>
                </td>
                <td>PR.AT Awareness &amp; Training</td>
                <td>2</td>
                <td>85%</td>
              </tr>
              <tr>
                <td>
                  <span className="pill cyan">NIST CSF</span>
                </td>
                <td>ID.AM Asset Management</td>
                <td>2</td>
                <td>85%</td>
              </tr>
              <tr>
                <td>
                  <span className="pill info">ISO 27001</span>
                </td>
                <td>A.5.10 Acceptable Use</td>
                <td>2</td>
                <td>85%</td>
              </tr>
              <tr>
                <td>
                  <span className="pill info">ISO 27001</span>
                </td>
                <td>A.5.14 Information Transfer</td>
                <td>2</td>
                <td>85%</td>
              </tr>
              <tr>
                <td>
                  <span className="pill info">ISO 27001</span>
                </td>
                <td>A.8.25 Secure Development</td>
                <td>2</td>
                <td>85%</td>
              </tr>
              <tr>
                <td>
                  <span className="pill info">ISO 27001</span>
                </td>
                <td>A.8.22 Network Segregation</td>
                <td>1</td>
                <td>85%</td>
              </tr>
            </tbody>
          </table>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 10,
              marginTop: 14,
            }}
          >
            <div>
              <div className="subhead" style={{ marginTop: 0 }}>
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
                      <strong style={{ color: "var(--cyan)" }}>82%</strong>
                    </td>
                  </tr>
                  <tr>
                    <td>Restricted legal-note records</td>
                    <td>60</td>
                  </tr>
                  <tr>
                    <td>Latest evidence observed</td>
                    <td className="mono-cell">2026-04-28T06:59:43Z</td>
                  </tr>
                  <tr>
                    <td>Schema version</td>
                    <td>1.1</td>
                  </tr>
                  <tr>
                    <td>Payload version</td>
                    <td>1</td>
                  </tr>
                  <tr>
                    <td>Phase</td>
                    <td>2</td>
                  </tr>
                  <tr>
                    <td>Rationale fallback rate</td>
                    <td>0%</td>
                  </tr>
                  <tr>
                    <td>LLM model</td>
                    <td>GPT-4o Mini</td>
                  </tr>
                  <tr>
                    <td>Checksum</td>
                    <td className="mono-cell" style={{ fontSize: "8.5px" }}>
                      sha256:99d20e79287b…cee25f09f
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div>
              <div className="subhead" style={{ marginTop: 0 }}>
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
                  <tr>
                    <td>Credential Exposure</td>
                    <td>
                      <strong style={{ color: "var(--good-text)" }}>
                        77 / 77
                      </strong>
                    </td>
                    <td>0</td>
                    <td>3</td>
                    <td>3</td>
                  </tr>
                  <tr>
                    <td>Spoofed Domains</td>
                    <td>
                      <strong style={{ color: "var(--good-text)" }}>
                        8 / 8
                      </strong>
                    </td>
                    <td>0</td>
                    <td>3</td>
                    <td>3</td>
                  </tr>
                  <tr>
                    <td>Infrastructure</td>
                    <td>153 / 305</td>
                    <td>
                      <strong style={{ color: "var(--med-text-deep)" }}>
                        152
                      </strong>
                    </td>
                    <td>5</td>
                    <td>5</td>
                  </tr>
                </tbody>
              </table>
              <div
                className="note"
                style={{
                  marginTop: 8,
                  fontSize: 9,
                  lineHeight: "1.5",
                  letterSpacing: "0.04em",
                  textTransform: "none",
                  color: "var(--ink-muted)",
                }}
              >
                Infrastructure mapping is intentionally partial. 152 records
                describe inventory rather than actor behaviour and are
                surfaced as evidence rather than mapped to a single
                hypothesis.
              </div>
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
          <div className="subhead">G.2.1 Initial Access</div>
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
              <tr>
                <td className="mono-cell">T1078</td>
                <td>Valid Accounts</td>
                <td>
                  <span className="pill crit">Critical</span>
                </td>
                <td>11 password records recovered across 3 identities</td>
                <td>
                  D3-MFA Multi-Factor Authentication, D3-AL Account Locking,
                  D3-ANCI Auth Cache Invalidation, D3-UAP User Account
                  Permissions
                </td>
              </tr>
              <tr>
                <td className="mono-cell">T1566</td>
                <td>Phishing</td>
                <td>
                  <span className="pill med">Medium</span>
                </td>
                <td>
                  25 breach sources indicate elevated phishing probability
                </td>
                <td>
                  D3-MA Message Authentication (DMARC/SPF/DKIM), D3-MFA, D3-UA
                  User Awareness Training, D3-EHPV Hyperlink Pattern
                  Validation
                </td>
              </tr>
            </tbody>
          </table>
          <div className="subhead">G.2.2 Credential Access</div>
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
              <tr>
                <td className="mono-cell">T1555</td>
                <td>Credentials From Password Stores</td>
                <td>
                  <span className="pill crit">Critical</span>
                </td>
                <td>
                  25 breach sources observed (Cit0Day, Naz API, Stealer Logs,
                  Telegram Combolists, Synthient)
                </td>
                <td>
                  D3-CR Credential Rotation, D3-CHN Credential Hardening,
                  D3-PWA Password Authentication, D3-LFP Local File
                  Permissions
                </td>
              </tr>
              <tr>
                <td className="mono-cell">T1110</td>
                <td>Brute Force</td>
                <td>
                  <span className="pill high">High</span>
                </td>
                <td>
                  7 records of credential-stuffing-suitable password
                  collections
                </td>
                <td>
                  D3-AL Account Locking, D3-ANET Authentication Event
                  Thresholding, D3-MFA, D3-CR Credential Rotation
                </td>
              </tr>
            </tbody>
          </table>
          <div className="subhead">G.2.3 Collection</div>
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
              <tr>
                <td className="mono-cell">T1005</td>
                <td>Data From Local System</td>
                <td>
                  <span className="pill med">Medium</span>
                </td>
                <td>
                  70 accounts carry personal information in breach corpus
                </td>
                <td>
                  D3-FE File Encryption, D3-LFP Local File Permissions, D3-FAM
                  File Access Monitoring
                </td>
              </tr>
            </tbody>
          </table>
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

const Page = () => {
  return (
    <Suspense>
      <Results />
    </Suspense>
  );
};

export default Page;

