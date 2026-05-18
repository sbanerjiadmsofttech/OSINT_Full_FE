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
    // const response = await fetch(`${apiBase}/fetchWeeklyExternalThreatReportJson`, {
    //   method: "POST",
    //   headers: {
    //     "Content-Type": "application/json",
    //     Cookie: accessToken
    //       ? `accessToken=${encodeURIComponent(accessToken)}`
    //       : "",
    //   },
    //   body: JSON.stringify({
    //     "currentSessionMapperId": "2e182b52b6074467958bc01296751431",
    //     "previousSessionMapperId": "d43e22cffc0847a0be1a5d2dc3394a6c"
    //   }),
    //   cache: "no-store",
    // });

    // if (!response.ok) {
    //   const errorData = await response.json().catch(() => ({}));
    //   console.error(
    //     "fetchHorizonReportJson failed:",
    //     response.status,
    //     errorData?.message,
    //   );
    //   throw new Error(errorData?.message || "Failed to fetch report data via external API");
    //   return null;
    // }
    // const data = await response.json();
    // console.log("fetchWeeklyReportJson data", data);
    // return data;
    return reportData
  } catch (error) {
    console.error("fetchHorizonReportJson error:", error);
    return null;
  }
}

function formatHorizonBand(band?: string) {
  if (!band) return "";
  return band.replace(/\s*\/\s*/, " · Band ");
}

function weeklyDeltaNotesParts(notes?: string) {
  const n = notes ?? "";
  const idx = n.search(/risk trend:/i);
  if (idx === -1) return { before: n, trendLine: null as string | null };
  return { before: n.slice(0, idx).trimEnd(), trendLine: n.slice(idx).trim() };
}

function horizonLayerTrendLabel(trend?: string) {
  const t = (trend || "").toLowerCase();
  if (t === "up") return "UP";
  if (t === "down") return "DOWN";
  return "STABLE";
}

function horizonLayerTrendBadgeClass(trend?: string) {
  const t = (trend || "").toLowerCase();
  if (t === "up") return "weekly-p2-layer-badge weekly-p2-layer-badge--up";
  if (t === "down") return "weekly-p2-layer-badge weekly-p2-layer-badge--down";
  return "weekly-p2-layer-badge weekly-p2-layer-badge--stable";
}

/** Match reference: "LAST WEEK - 28 APR" (hyphen before date segment). */
function formatScorePeriodLabel(label?: string) {
  if (!label) return "";
  return label.replace(/\s·\s/g, " - ");
}

/** "Δ -2.0 · Stable" → "▼ -2.0 · Stable" / "▲ 0.0 · Stable" using numeric sign when available. */
function formatHorizonDeltaLine(
  deltaText: string | undefined,
  delta: number | undefined,
) {
  if (!deltaText) return "";
  let d = delta;
  if (d === undefined || d === null || Number.isNaN(d)) {
    const m = deltaText.match(/(-?\d+(?:\.\d+)?)/);
    if (m) d = parseFloat(m[1]);
    else d = 0;
  }
  const stripped = deltaText
    .replace(/^(\u0394|Δ|△)\s*/, "")
    .trim();
  // ASCII arrows: headless Chromium PDFs on Linux often drop geometric glyphs
  // (▲▼→) if the primary webfont subset is not fully embedded in time.
  const sym = (d as number) < 0 ? "v " : "^ ";
  return `${stripped} `;
}

const Page = async ({
  searchParams,
}: {
  searchParams: ReportSearchParams;
}) => {
  const sessionId = searchParams?.sessionId;
  const useCases = searchParams?.useCases?.split(",") || [];

  const report = await fetchHorizonReport(sessionId, useCases);
  // const report = {}

  // console.log("testing", report?.appendixF?.matrixNarrative);

  return (
    <>
      <section className="page cover weekly-cover" data-screen-label="01 Cover">
        <div className="page-body">
          <div className="weekly-cover-eyebrow">{report?.meta?.weekLabel}</div>
          <h1 className="">
            External Threat Intelligence
            {/* <br /> */}
            <span className="accent"> Weekly Update</span>
          </h1>
          <p className="lede w-full">{report?.cover?.subtitle}</p>
          <div className="cover-meta-grid">
            {report?.cover?.facts?.map(
              (fact: { label: string; value: string }, index: number) => (
                <div className="cmg-cell" key={`${fact.label}-${index}`}>
                  <div className="cmg-l">{fact.label}</div>
                  <div
                    className={[
                      "cmg-v",
                      fact.label === "Document Reference" ? "" : "",
                      fact.label === "Target" ? "featured" : "",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                  >
                    {fact.label === "Target" ? (
                      <Link
                        href={`https://${fact.value}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          color: "inherit",
                          textDecoration: "none",
                          fontWeight: 600,
                        }}
                      >
                        {fact.value}
                      </Link>
                    ) : (
                      fact.value
                    )}
                  </div>
                </div>
              ),
            )}
          </div>
          <div className="weekly-cover-date-wrap">
            <table
              className="cover-date-table"
              role="grid"
              aria-label="Baseline and update dates"
            >
              <tbody>
                <tr>
                  <td>
                    {report?.cover?.baselineCard?.label ?? "Baseline"}
                  </td>
                  <td>
                    {report?.cover?.updateCard?.label ?? "Update date"}
                  </td>
                </tr>
                <tr>
                  <td>{report?.cover?.baselineCard?.value}</td>
                  <td>{report?.cover?.updateCard?.value}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
      {/* ============ PAGE 2 · WEEKLY BRIEFING ============ */}
      <section className="page weekly-p2" data-screen-label="02 Weekly briefing">
        <div className="page-body weekly-p2-body">
          {/* 01 Executive Note */}
          <div className="weekly-p2-sec">
            <div className="weekly-p2-kicker">
              <span>{report?.executiveNote?.sectionNumber}</span>
              <span className="weekly-p2-kicker-dot">·</span>
              <span>
                {(report?.executiveNote?.sectionTitle || "").toUpperCase()}
              </span>
            </div>
            <h2 className="weekly-p2-headline">
              {report?.executiveNote?.headline}
            </h2>
            <p className="weekly-p2-prose">{report?.executiveNote?.body}</p>
            <div className="weekly-p2-verdict">
              <div className="weekly-p2-verdict-label">
                {report?.executiveNote?.verdict?.label}
              </div>
              <p className="weekly-p2-verdict-text">
                {report?.executiveNote?.verdict?.text}
              </p>
            </div>
          </div>

          {/* 02 HORIZON Index Trend */}
          <div className="weekly-p2-sec">
            <div className="weekly-p2-kicker">
              <span>{report?.horizonIndex?.sectionNumber}</span>
              <span className="weekly-p2-kicker-dot">·</span>
              <span>
                {(report?.horizonIndex?.sectionTitle || "").toUpperCase()}
              </span>
            </div>
            <h3 className="weekly-p2-subhead">
              {report?.horizonIndex?.heading}
            </h3>
            <p className="weekly-p2-lede">{report?.horizonIndex?.description}</p>
            <div className="weekly-p2-hz-split">
              <div className="weekly-p2-score-grid-wrap">

                <table
                  className="weekly-p2-score-grid"
                  role="grid"
                  aria-label="HORIZON score week over week"
                >
                  <tbody>
                    <tr>
                      <td className="weekly-p2-sg-cap">
                        {formatScorePeriodLabel(
                          report?.horizonIndex?.previousScore?.label,
                        )}
                      </td>
                      <td className="weekly-p2-sg-cap">
                        {formatScorePeriodLabel(
                          report?.horizonIndex?.currentScore?.label,
                        )}
                      </td>
                    </tr>
                    <tr className="h-[138px]">
                      <td className="weekly-p2-sg-score weekly-p2-sg-score--prev">
                        {report?.horizonIndex?.previousScore?.value}
                      </td>
                      <td className="weekly-p2-sg-score weekly-p2-sg-score--curr">
                        {report?.horizonIndex?.currentScore?.value}
                      </td>
                    </tr>
                    <tr className="h-[70px]">
                      <td className="weekly-p2-sg-detail">
                        <div className="weekly-p2-sg-band weekly-p2-sg-band--muted">
                          {formatHorizonBand(
                            report?.horizonIndex?.previousScore?.band,
                          )}
                        </div>
                      </td>
                      <td className="weekly-p2-sg-detail">
                        <div className="weekly-p2-sg-band">
                          {formatHorizonBand(
                            report?.horizonIndex?.currentScore?.band,
                          )}
                        </div>
                        {report?.horizonIndex?.currentScore?.deltaText ? (
                          <div className="weekly-p2-sg-delta">
                            {formatHorizonDeltaLine(
                              report.horizonIndex.currentScore.deltaText,
                              report.horizonIndex.currentScore.delta,
                            )}
                          </div>
                        ) : null}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="weekly-p2-layer-wrap">
                <table className="weekly-p2-layer-tbl">
                  <colgroup>
                    <col className="weekly-p2-layer-col-layer" />
                    <col className="weekly-p2-layer-col-score" />
                    <col className="weekly-p2-layer-col-status" />
                  </colgroup>
                  <thead>
                    <tr>
                      <th scope="col">Layer</th>
                      <th scope="col">Score</th>
                      <th scope="col">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {report?.horizonIndex?.layers?.map(
                      (
                        layer: {
                          code?: string;
                          name?: string;
                          previous?: number;
                          current?: number;
                          trend?: string;
                        },
                        index: number,
                      ) => (
                        <tr key={`${layer.code}-${layer.name}-${index}`}>
                          <td className="weekly-p2-layer-name">
                            <strong className="weekly-p2-layer-code">
                              {layer.code}
                            </strong>
                            <span className="weekly-p2-layer-sep"> · </span>
                            {layer.name}
                          </td>
                          <td className="weekly-p2-layer-score">
                            <span>{layer.previous}</span>
                            {" -> "}
                            <span>{layer.current}</span>
                          </td>
                          <td className="weekly-p2-layer-status">
                            <span
                              className={horizonLayerTrendBadgeClass(
                                layer.trend,
                              )}
                            >
                              {horizonLayerTrendLabel(layer.trend)}
                            </span>
                          </td>
                        </tr>
                      ),
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* 03 Weekly Delta */}
          <div className="weekly-p2-sec weekly-p2-sec--last">
            <div className="weekly-p2-kicker">
              <span>{report?.weeklyDelta?.sectionNumber}</span>
              <span className="weekly-p2-kicker-dot">·</span>
              <span>
                {(report?.weeklyDelta?.sectionTitle || "").toUpperCase()}
              </span>
            </div>
            <h3 className="weekly-p2-subhead">{report?.weeklyDelta?.heading}</h3>
            <p className="weekly-p2-lede">{report?.weeklyDelta?.description}</p>
            <table className="weekly-p2-delta-tbl">
              <colgroup>
                <col className="weekly-p2-delta-col-cat" />
                <col className="weekly-p2-delta-col-num" />
                <col className="weekly-p2-delta-col-num" />
                <col className="weekly-p2-delta-col-num" />
                <col className="weekly-p2-delta-col-num" />
                <col className="weekly-p2-delta-col-notes" />
              </colgroup>
              <thead>
                <tr>
                  {report?.weeklyDelta?.columns?.map(
                    (col: { key: string; label: string }) => (
                      <th key={col.key} scope="col">
                        {col.label}
                      </th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody>
                {report?.weeklyDelta?.rows?.map(
                  (
                    row: Record<string, string | number | boolean | undefined> & {
                      isTotal?: boolean;
                    },
                    ri: number,
                  ) => {
                    const { before, trendLine } = weeklyDeltaNotesParts(
                      String(row.notes ?? ""),
                    );
                    return (
                      <tr
                        key={ri}
                        className={
                          row.isTotal ? "weekly-p2-delta-tr-total" : undefined
                        }
                      >
                        {report?.weeklyDelta?.columns?.map(
                          (col: { key: string }) => {
                            const v = row[col.key];
                            const isNotes = col.key === "notes";
                            const isCat = col.key === "category";
                            return (
                              <td
                                key={col.key}
                                className={
                                  isNotes
                                    ? "weekly-p2-delta-td-notes"
                                    : isCat
                                      ? "weekly-p2-delta-td-cat"
                                      : "weekly-p2-delta-td-num"
                                }
                              >
                                {isNotes ? (
                                  <>
                                    {before}
                                    {trendLine ? (
                                      <>
                                        {before ? " " : null}
                                        <span className="weekly-p2-risk-trend">
                                          {trendLine}
                                        </span>
                                      </>
                                    ) : null}
                                  </>
                                ) : (
                                  v
                                )}
                              </td>
                            );
                          },
                        )}
                      </tr>
                    );
                  },
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ============ PAGE 3 · CONTINUED CAMPAIGN WATCH ============ */}
      <section className="page weekly-p3" data-screen-label="03 Campaign watch">
        <div className="page-body weekly-p3-body">
          <div className="weekly-cw-sec">
            <div className="weekly-p2-kicker">
              <span>{report?.campaignWatch?.sectionNumber}</span>
              <span className="weekly-p2-kicker-dot">·</span>
              <span>
                {(report?.campaignWatch?.sectionTitle || "").toUpperCase()}
              </span>
            </div>
            <h2 className="weekly-cw-title">
              {(report?.campaignWatch?.heading || "").replace(/—/g, " - ")}
            </h2>
            <p className="weekly-cw-lede">
              {report?.campaignWatch?.description}
            </p>
            <div className="weekly-cw-grid">
              {report?.campaignWatch?.cards?.map(
                (
                  card: {
                    id?: string;
                    ribbon?: string;
                    title?: string;
                    body?: string;
                    mapsTo?: string[];
                    status?: { label?: string };
                  },
                  index: number,
                ) => (
                  <article
                    key={card.id ?? index}
                    className={
                      index < 4
                        ? "weekly-cw-card weekly-cw-card--bar-red"
                        : "weekly-cw-card weekly-cw-card--bar-amber"
                    }
                  >
                    <div className="weekly-cw-ribbon">{card.ribbon}</div>
                    <h3 className="weekly-cw-card-title">{card.title}</h3>
                    <p className="weekly-cw-card-body">{card.body}</p>
                    <div className="weekly-cw-maps">
                      Maps to {card.mapsTo?.join(" · ")}
                    </div>
                    <div className="weekly-cw-status">
                      Status: {card.status?.label}
                    </div>
                  </article>
                ),
              )}
            </div>
          </div>

          <div className="weekly-cw-foot weekly-cw-foot--teal weekly-cw-foot--first avoid-page-break">
            <div className="weekly-cw-foot-bar" aria-hidden />
            <div className="weekly-cw-foot-inner">
              <div className="weekly-cw-foot-title">
                {report?.sourceCoverage?.title}
              </div>
              {report?.sourceCoverage?.windowLabel ? (
                <p className="weekly-cw-foot-window">
                  {report.sourceCoverage.windowLabel}
                </p>
              ) : null}
              <p className="weekly-cw-foot-prose">
                {report?.sourceCoverage?.summary}
              </p>
              {report?.sourceCoverage?.performed?.length ? (
                <>
                  <p className="weekly-cw-foot-subhd">This pass included</p>
                  <ul className="weekly-cw-foot-ul">
                    {report.sourceCoverage.performed.map(
                      (line: string, i: number) => (
                        <li key={`p-${i}`}>{line}</li>
                      ),
                    )}
                  </ul>
                </>
              ) : null}
              {report?.sourceCoverage?.notPerformed?.length ? (
                <>
                  <p className="weekly-cw-foot-subhd">Not in scope</p>
                  <ul className="weekly-cw-foot-ul weekly-cw-foot-ul--muted">
                    {report.sourceCoverage.notPerformed.map(
                      (line: string, i: number) => (
                        <li key={`n-${i}`}>{line}</li>
                      ),
                    )}
                  </ul>
                </>
              ) : null}
              {report?.sourceCoverage?.footnote ? (
                <p className="weekly-cw-foot-note">
                  {report.sourceCoverage.footnote}
                </p>
              ) : null}
            </div>
          </div>

          <div className="weekly-cw-foot weekly-cw-foot--navy">
            <div className="weekly-cw-foot-bar" aria-hidden />
            <div className="weekly-cw-foot-inner">
              <div className="weekly-cw-foot-title">
                {report?.disclaimer?.title}
              </div>
              <p className="weekly-cw-foot-prose">{report?.disclaimer?.body}</p>
            </div>
          </div>
        </div>
      </section>


    </>
  );
};

export default Page;

