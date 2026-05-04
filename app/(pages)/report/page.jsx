"use client";
import React, { Suspense, useMemo } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

const tableMockData = [
  {
    "Email Address": "Account 1",
    Password: "Password 1",
    "Password Hash": "Password 1 Hash",
    "Account Type": "Account Type",
    Address: "Address",
    "Date of Birth": "Date of Birth",
    "Phone Number": "Phone Number",
    "Date of Birth": "Date of Birth",
  },
  {
    "Email Address": "Account 1",
    Password: "Password 1",
    "Password Hash": "Password 1 Hash",
    "Account Type": "Account Type",
    Address: "Address",
    "Date of Birth": "Date of Birth",
    "Phone Number": "Phone Number",
    "Date of Birth": "Date of Birth",
  },
  {
    "Email Address": "Account 1",
    Password: "Password 1",
    "Password Hash": "Password 1 Hash",
    "Account Type": "Account Type",
    Address: "Address",
    "Date of Birth": "Date of Birth",
    "Phone Number": "Phone Number",
    "Date of Birth": "Date of Birth",
  },
  {
    "Email Address": "Account 1",
    Password: "Password 1",
    "Password Hash": "Password 1 Hash",
    "Account Type": "Account Type",
    Address: "Address",
    "Date of Birth": "Date of Birth",
    "Phone Number": "Phone Number",
    "Date of Birth": "Date of Birth",
  },
  {
    "Email Address": "Account 1",
    Password: "Password 1",
    "Password Hash": "Password 1 Hash",
    "Account Type": "Account Type",
    Address: "Address",
    "Date of Birth": "Date of Birth",
    "Phone Number": "Phone Number",
    "Date of Birth": "Date of Birth",
  },
  {
    "Email Address": "Account 1",
    Password: "Password 1",
    "Password Hash": "Password 1 Hash",
    "Account Type": "Account Type",
    Address: "Address",
    "Date of Birth": "Date of Birth",
    "Phone Number": "Phone Number",
    "Date of Birth": "Date of Birth",
  },
];

const ONE_PAGER_FIVE_LAYERS = [
  { label: "Harvestable", score: "100/100", status: "CRITICAL" },
  { label: "Operable", score: "90/100", status: "CRITICAL" },
  { label: "Reproducible", score: "50/100", status: "MODERATE" },
  { label: "Intent-signal", score: "80/100", status: "HIGH" },
  { label: "Zero-friction pretext", score: "80/100", status: "HIGH" },
];

const ONE_PAGER_RISKS = [
  {
    lead: "Credential spillover into supplier accounts",
    body: "Re-used corporate passwords appear in unrelated breach corpora, widening blast radius beyond the primary domain.",
  },
  {
    lead: "Lookalike domains with active mail paths",
    body: "Several high-fidelity domains can receive inbound mail, enabling BEC pretexting against finance and operations teams.",
  },
  {
    lead: "Exposed subdomains with legacy TLS",
    body: "Nested hosts advertise weak cipher suites and outdated stacks, expanding opportunistic scanning and lateral entry.",
  },
  {
    lead: "Concentrated breach sources",
    body: "A small set of mega-breaches dominates exposure, indicating predictable replay value for automated stuffing pipelines.",
  },
  {
    lead: "Initial-access broker interest signals",
    body: "External chatter and marketplace artefacts reference the brand in commodity access listings within the last 90 days.",
  },
];

const ONE_PAGER_ACTIONS = [
  {
    letter: "A",
    lead: "Force reset",
    rest: "on all admin-tier accounts tied to the top five breach sources within 24 hours.",
  },
  {
    letter: "B",
    lead: "Tighten DMARC",
    rest: "to p=reject on primary and adjacent lookalike apex domains; publish RUA to a monitored sink.",
  },
  {
    letter: "C",
    lead: "Quarantine",
    rest: "legacy subdomains without owners; require signed exception for any host with inbound SMTP.",
  },
  {
    letter: "D",
    lead: "Tabletop",
    rest: "a 90-minute executive ransomware rehearsal using the highest-impact breach narrative only.",
  },
  {
    letter: "E",
    lead: "Brief the board",
    rest: "on the Horizon band, broker-window hypothesis, and capital requests for identity hardening.",
  },
];

const ONE_PAGER_VERDICT =
  "Public exposure outpaces controls. Passive collection alone provides sufficient context to plan a targeted intrusion. Internet-reachable services make the environment usable as-is. Immediate containment work is warranted.";

function onePagerStatusPillClass(status) {
  if (status === "CRITICAL") {
    return "rounded px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide bg-[#ffe4e6] text-[#9f1239]";
  }
  if (status === "MODERATE") {
    return "rounded px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide bg-[#fef3c7] text-[#92400e]";
  }
  return "rounded px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide bg-[#fee2e2] text-[#b91c1c]";
}

const TOC_TEAL = "#0d9488";
const TOC_AUDIT_TRAIL =
  "Every HORIZON layer score and every finding ID can be traced to a sub-factor evidence row in Appendix A or to a raw record in Appendices B–F. If a number does not match the stated observation, the discrepancy is reviewable rather than hidden.";

const TOC_MAIN_SECTIONS = [
  { title: "Cover", page: "01", bold: false },
  { title: "Executive Summary", page: "02", bold: true },
  { title: "Table of Contents", page: "03", bold: false },
  {
    title: "1. Executive Briefing",
    page: "04",
    bold: true,
    divider: true,
    subs: [
      { title: "1.1 Business Impact Overview", page: "04" },
      { title: "1.2 Threat Assessment Snapshot", page: "04" },
      { title: "1.3 Board Questions & Decisions", page: "04" },
    ],
  },
  {
    title: "2. HORIZON Index",
    page: "05",
    bold: true,
    divider: true,
    subs: [
      { title: "2.1 Layer Weights & Evidence", page: "05" },
      { title: "2.2 Confidence Bands", page: "05" },
    ],
  },
  {
    title: "3. Findings Register (58)",
    page: "06",
    bold: true,
    divider: true,
    subs: [
      { title: "3.1 Taxonomy & Definitions", page: "06" },
      { title: "3.2 F-001 Through F-058 Index", page: "07" },
      { title: "3.3 Evidence Traceability", page: "08" },
      { title: "3.4 Dispute & Re-Test Protocol", page: "09" },
    ],
  },
  {
    title: "4. Sector Threat Intelligence",
    page: "10",
    bold: true,
    divider: true,
  },
  {
    title: "5. 90-Day Action Roadmap",
    page: "11",
    bold: true,
    divider: true,
    subs: [
      { title: "5.1 Immediate (0–30 Days)", page: "11" },
      { title: "5.2 Tactical (30–60 Days)", page: "11" },
      { title: "5.3 Strategic (60–90 Days)", page: "11" },
    ],
  },
];

const TOC_APPENDIX_SECTIONS = [
  { title: "Technical Appendices Divider", page: "12", bold: false },
  {
    title: "A. HORIZON Sub-Factor Rubric",
    page: "13",
    bold: true,
    divider: true,
  },
  {
    title: "B. Credential Exposure",
    page: "14",
    bold: true,
    divider: true,
    subs: [
      { title: "B.1 Breach Corpus & Sources", page: "14" },
      { title: "B.2 Password & Hash Hygiene", page: "15" },
    ],
  },
  {
    title: "C. Domain Intelligence",
    page: "16",
    bold: true,
    divider: true,
  },
  {
    title: "D. Infrastructure Evidence",
    page: "17",
    bold: true,
    divider: true,
    subs: [
      { title: "D.1 Live Host Inventory", page: "18" },
      { title: "D.2 Certificate & TLS Posture", page: "19" },
      { title: "D.3 Mail & MX Exposure", page: "20" },
    ],
  },
  {
    title: "E. DNS Security Audit",
    page: "21",
    bold: true,
    divider: true,
  },
  {
    title: "F. MITREsight (ATT\u0026CK / D3FEND)",
    page: "22",
    bold: true,
    divider: true,
    subs: [{ title: "F.3–F.5 Technique-to-Finding Map", page: "23" }],
  },
  {
    title: "G. Defensive Coverage Map (D3FEND)",
    page: "24",
    bold: true,
    divider: true,
  },
  {
    title: "H. Credential Exposure Timeline",
    page: "25",
    bold: true,
    divider: true,
  },
  {
    title: "I. Brand & Identity Footprint",
    page: "26",
    bold: true,
    divider: true,
  },
  {
    title: "J. Source Confidence & Coverage",
    page: "27",
    bold: true,
    divider: true,
  },
  {
    title: "K. Indicators of Compromise (IOC)",
    page: "28",
    bold: true,
    divider: true,
  },
  {
    title: "L. Glossary & Acronyms",
    page: "29",
    bold: true,
    divider: true,
  },
  {
    title: "M. Methodology & Limits",
    page: "30",
    bold: true,
    divider: true,
  },
  {
    title: "Legal Notices & Use Restrictions",
    page: "31",
    bold: true,
    divider: true,
  },
  { title: "Contact & Support", page: "32", bold: true, divider: true },
];

function TocColumn({ label, sections }) {
  return (
    <div className="min-w-0">
      <div
        className="h-px w-full"
        style={{ backgroundColor: TOC_TEAL }}
        aria-hidden
      />
      <p
        className="mt-3 text-[10px] font-semibold uppercase tracking-[0.16em]"
        style={{ color: TOC_TEAL }}
      >
        {label}
      </p>
      <div className="mt-4 space-y-0">
        {sections.map((sec, idx) => (
          <div key={`${sec.title}-${idx}`}>
            {sec.divider ? (
              <div className="mb-3 border-t border-[#E5E7EB] pt-3" />
            ) : null}
            <div className="flex items-baseline justify-between gap-3">
              <span
                className={`min-w-0 text-sm leading-snug ${
                  sec.bold
                    ? "font-bold text-black"
                    : "font-normal text-[#1e293b]"
                }`}
              >
                {sec.title}
              </span>
              <span className="shrink-0 text-sm tabular-nums text-[#64748B]">
                {sec.page}
              </span>
            </div>
            {sec.subs?.length ? (
              <ul className="mt-1.5 list-none space-y-1.5 pl-3">
                {sec.subs.map((sub) => (
                  <li
                    key={sub.title}
                    className="flex items-baseline justify-between gap-3 text-[13px] font-normal leading-snug text-[#64748B]"
                  >
                    <span className="min-w-0">{sub.title}</span>
                    <span className="shrink-0 tabular-nums text-[#94a3b8]">
                      {sub.page}
                    </span>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}

const Results = () => {
  const searchParams = useSearchParams();
  const titleDomain = searchParams.get("searchQuery");

  const generatedLabel = useMemo(() => {
    const d = new Date();
    const dateStr = d.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    });
    const timeStr = `${d.toLocaleTimeString("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "UTC",
      hour12: false,
    })} UTC`;
    return `${dateStr} · ${timeStr}`;
  }, []);

  return (
    <main className="bg-results pdf-report">
      <div className="flex flex-col min-h-screen pb-16 pdf-page">
        <section
          className="pdf-cover break-after-page flex min-h-[600px] text-left"
          aria-label="Report cover"
        >
          <div className="w-1 shrink-0 self-stretch bg-[#15803d]" aria-hidden />
          <div className="min-w-0 flex-1 pl-6 pr-8 pb-12 pt-10">
            <div className="mb-10 flex items-center gap-3">
              <span className="h-0.5 w-10 shrink-0 bg-[#00ADEF]" aria-hidden />
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#00ADEF]">
                K2K HORIZON · WESTFALEN · GERMANY
              </p>
            </div>

            <h1 className="font-sans text-[2.35rem] font-bold leading-[1.12] tracking-tight text-[#102A43] md:text-[2.5rem]">
              <span className="block">External</span>
              <span className="block text-[#00ADEF]">Threat Intelligence</span>
              <span className="block">Review</span>
            </h1>

            <p className="mt-6 max-w-[52ch] text-[15px] leading-relaxed text-[#102A43]/90">
              Executive security assessment across identity, domain,
              infrastructure, and{" "}
              <span className="whitespace-nowrap">ATT&amp;CK</span> signals,
              enriched with sector-specific threat intelligence for European
              energy, industrial gases, and mobility operators.
            </p>

            <hr className="mt-8 border-0 border-t border-[#D1D5DB]" />

            <div className="mt-8 overflow-hidden rounded-lg border border-[#D1D5DB]">
              <div className="grid grid-cols-3 divide-x divide-y divide-[#D1D5DB]">
                <div className="p-4">
                  <p className="text-[10px] font-medium uppercase tracking-wide text-[#9CA3AF]">
                    Target
                  </p>
                  <p className="mt-1 text-base font-bold text-[#102A43]">
                    {titleDomain || "—"}
                  </p>
                </div>
                <div className="p-4">
                  <p className="text-[10px] font-medium uppercase tracking-wide text-[#9CA3AF]">
                    Assessment type
                  </p>
                  <p className="mt-1 text-base text-[#102A43]">
                    Passive External Intelligence
                  </p>
                </div>
                <div className="p-4">
                  <p className="text-[10px] font-medium uppercase tracking-wide text-[#9CA3AF]">
                    Generated
                  </p>
                  <p className="mt-1 text-base text-[#102A43]">
                    {generatedLabel}
                  </p>
                </div>
                <div className="p-4">
                  <p className="text-[10px] font-medium uppercase tracking-wide text-[#9CA3AF]">
                    Classification
                  </p>
                  <p className="mt-1 text-base text-[#102A43]">Confidential</p>
                </div>
                <div className="p-4">
                  <p className="text-[10px] font-medium uppercase tracking-wide text-[#9CA3AF]">
                    Prepared by
                  </p>
                  <p className="mt-1 text-base text-[#102A43]">
                    K2K Labs / Infosec K2K
                  </p>
                </div>
                <div className="p-4">
                  <p className="text-[10px] font-medium uppercase tracking-wide text-[#9CA3AF]">
                    Engagement
                  </p>
                  <p className="mt-1 text-base text-[#102A43]">
                    K2K-HZR-WESTFALEN-V1
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* <header
          style={{
            display: "flex",
            justifyContent: "flex-start",
            alignItems: "center",
          }}
        >
          <img
            src="https://osint-dev-new.vercel.app/img/k2k-labs-logo-dark.svg"
            alt="logo"
            width={100}
            height={60}
            className=""
          />
        </header> */}
        <section
          className="break-after-page bg-white pl-6 pr-8 pb-10 pt-8 text-left"
          aria-label="Executive summary one-pager"
        >
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9CA3AF]">
            00 Executive summary
          </p>
          <h2 className="mt-2 font-sans text-[1.75rem] font-bold leading-tight tracking-tight text-[#1E293B] md:text-[2rem]">
            Board One-Pager <span className="text-[#10b981]">at a glance</span>
          </h2>
          <p className="mt-3 max-w-none text-sm leading-relaxed text-[#64748B]">
            A single-page brief for the CISO, CIO, and Vorstand. Every claim on
            this page is sourced from the detailed sections that follow.
          </p>

          <div className="mt-8 grid grid-cols-1 items-start gap-4 md:grid-cols-[3fr_2fr] md:gap-5">
            <div className="flex min-w-0 flex-col rounded-lg bg-[#0a192f] p-6 text-white">
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#94a3b8]">
                Horizon index - baseline scan
              </p>
              <div className="mt-5 flex flex-wrap items-start justify-between gap-6">
                <span className="text-[3.25rem] font-bold leading-none tracking-tight text-[#00bcd4] md:text-[3.5rem]">
                  75.5
                </span>
                <div className="min-w-0 shrink-0 text-right">
                  <p className="text-lg font-semibold leading-tight text-white">
                    Elevated
                  </p>
                  <p className="mt-1 text-xs font-normal leading-snug text-[#cbd5e1]">
                    BAND 65-79 / 100
                  </p>
                </div>
              </div>
              <span className="mt-5 inline-flex max-w-full rounded-sm bg-[#0d4f52] px-2.5 py-1.5 text-[9px] font-semibold uppercase leading-tight tracking-[0.06em] text-[#4dd0e1]">
                Initial access broker target window
              </span>
              <hr className="mt-6 border-0 border-t border-white/10" />
              <div className="mt-5 text-sm leading-[1.65] text-white/95">
                <p className="font-bold text-white">Verdict:</p>
                <p className="mt-2">{ONE_PAGER_VERDICT}</p>
              </div>
            </div>

            <div className="flex min-w-0 flex-col self-stretch rounded-lg border border-[#E5E7EB] bg-white p-6">
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#9CA3AF]">
                <span className="mr-1.5 text-[#64748B]">&#8226;</span>
                Five layer decomposition
              </p>
              <ul className="mt-5 flex flex-col divide-y divide-[#E5E7EB]">
                {ONE_PAGER_FIVE_LAYERS.map((row) => (
                  <li
                    key={row.label}
                    className="grid grid-cols-[minmax(0,1fr)_4.5rem_auto] items-center gap-x-3 py-3.5 first:pt-0 last:pb-0"
                  >
                    <span className="min-w-0 text-sm leading-snug text-[#475569]">
                      {row.label}
                    </span>
                    <span className="text-right text-sm font-bold tabular-nums text-[#1E293B]">
                      {row.score}
                    </span>
                    <span
                      className={`shrink-0 justify-self-end ${onePagerStatusPillClass(row.status)}`}
                    >
                      {row.status}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            <div className="flex flex-col rounded-lg bg-rose-50 p-4 ring-1 ring-rose-100">
              <span className="text-3xl font-bold tabular-nums text-red-600 md:text-4xl">
                33
              </span>
              <span className="mt-2 text-[10px] font-semibold uppercase tracking-wide text-[#9CA3AF]">
                Breached accounts
              </span>
            </div>
            <div className="flex flex-col rounded-lg bg-amber-50 p-4 ring-1 ring-amber-100">
              <span className="text-3xl font-bold tabular-nums text-amber-600 md:text-4xl">
                60
              </span>
              <span className="mt-2 text-[10px] font-semibold uppercase tracking-wide text-[#9CA3AF]">
                Total exposures
              </span>
            </div>
            <div className="flex flex-col rounded-lg bg-amber-50 p-4 ring-1 ring-amber-100">
              <span className="text-3xl font-bold tabular-nums text-amber-600 md:text-4xl">
                4
              </span>
              <span className="mt-2 text-[10px] font-semibold uppercase tracking-wide text-[#9CA3AF]">
                Lookalike domains
              </span>
            </div>
            <div className="flex flex-col rounded-lg border-2 border-sky-400 bg-white p-4">
              <span className="text-3xl font-bold tabular-nums text-sky-500 md:text-4xl">
                151
              </span>
              <span className="mt-2 text-[10px] font-semibold uppercase tracking-wide text-[#9CA3AF]">
                Subdomains
              </span>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
            <div className="rounded-lg border border-[#E5E7EB] bg-white p-5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#9CA3AF]">
                <span className="mr-1">&#8226;</span>
                Top five risks
              </p>
              <ol className="mt-4 list-none space-y-4 p-0">
                {ONE_PAGER_RISKS.map((risk, i) => (
                  <li
                    key={risk.lead}
                    className="text-sm leading-relaxed text-[#334155]"
                  >
                    <span className="font-semibold text-[#1E293B]">
                      {i + 1}. {risk.lead}
                    </span>{" "}
                    {risk.body}
                  </li>
                ))}
              </ol>
            </div>
            <div className="rounded-lg border border-[#E5E7EB] bg-white p-5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#9CA3AF]">
                <span className="mr-1">&#8226;</span>
                Five actions for the next 72 hours
              </p>
              <ul className="mt-4 list-none space-y-4 p-0">
                {ONE_PAGER_ACTIONS.map((a) => (
                  <li
                    key={a.letter}
                    className="text-sm leading-relaxed text-[#334155]"
                  >
                    <span className="font-bold text-[#1E293B]">
                      {a.letter}. {a.lead}
                    </span>{" "}
                    {a.rest}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-0 border-t border-[#E5E7EB] bg-[#F9FAFB] md:grid-cols-3">
            <div className="flex border-b border-[#E5E7EB] md:border-b-0 md:border-r md:border-[#E5E7EB]">
              <div className="w-1 shrink-0 bg-[#38BDF8]" aria-hidden />
              <div className="min-w-0 flex-1 p-4 md:p-5">
                <p className="text-[10px] font-bold uppercase tracking-wide text-[#38BDF8]">
                  Confidence
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#475569]">
                  High confidence on structured breach and DNS artefacts; medium
                  confidence on broker chatter absent HUMINT corroboration.
                </p>
              </div>
            </div>
            <div className="border-b border-[#E5E7EB] p-4 md:border-b-0 md:border-r md:border-[#E5E7EB] md:p-5">
              <p className="text-[10px] font-bold uppercase tracking-wide text-[#38BDF8]">
                90-day path to B
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#475569]">
                Move the Horizon band down one full step by eliminating
                harvestable credentials, collapsing lookalike MX paths, and
                sunsetting orphan subdomains.
              </p>
            </div>
            <div className="p-4 md:p-5">
              <p className="text-[10px] font-bold uppercase tracking-wide text-[#38BDF8]">
                Sector match
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#475569]">
                Patterns align with European energy and industrial-gas peers:
                supplier impersonation, legacy OT-facing hostnames, and
                concentrated mega-breach exposure.
              </p>
            </div>
          </div>
        </section>

        <section
          className="break-after-page bg-white pl-6 pr-8 pb-10 pt-8 text-left"
          aria-label="Table of contents"
        >
          <div className="text-[10px] font-medium leading-snug tracking-wide text-[#9CA3AF]">
            <span className="block">00</span>
            <span className="mt-0.5 block font-semibold uppercase tracking-[0.16em]">
              Table of contents
            </span>
          </div>
          <h2 className="mt-4 font-sans text-[1.75rem] font-bold leading-tight tracking-tight text-black md:text-[2rem]">
            How to Read <span className="text-[#10b981]">this Report</span>
          </h2>
          <p className="mt-3 max-w-[75ch] text-sm leading-relaxed text-[#64748B]">
            Six chapters cover the assessment; eight appendices provide the
            underlying evidence. Every finding ID (F-001 onward) traces back to
            a specific evidence row in the appendices.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-x-12 md:gap-y-8">
            <TocColumn label="Main report" sections={TOC_MAIN_SECTIONS} />
            <TocColumn label="Appendices" sections={TOC_APPENDIX_SECTIONS} />
            <div className="hidden md:block" aria-hidden />
            <div className="mt-2 md:col-start-2 md:mt-0">
              <div className="flex overflow-hidden rounded-sm bg-[#F9FAFB]">
                <div
                  className="w-1 shrink-0 self-stretch"
                  style={{ backgroundColor: TOC_TEAL }}
                  aria-hidden
                />
                <div className="min-w-0 py-3 pl-4 pr-4 text-xs leading-relaxed text-[#64748B]">
                  <span className="font-bold text-black">Audit trail.</span>{" "}
                  {TOC_AUDIT_TRAIL}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* {dashboard ? (
          <>
            <section className="grid grid-cols-6 gap-4 ">
              <Card className="col-span-6 bg-white shadow-none border-none">
                <CardHeader>
                  <CardTitle className="text-xl font-bold">
                    Test Title
                  </CardTitle>
                  <CardDescription className="text-base font-medium">
                    Test Description
                  </CardDescription>
                </CardHeader>
                <CardContent className="grid grid-cols-3 gap-4 break-after-page">
                  Test Content
                </CardContent>
              </Card>
              {Array.from({ length: 4 }).map((item, index) => (
                <Card
                  key={index}
                  className="col-span-2 bg-white cursor-pointer border border-slate-300 shadow-none"
                  //   onClick={() =>
                  //     item.title === "Spoofed Domains"
                  //       ? setTabValue("domain-intel")
                  //       : item.title === "Exposed Accounts"
                  //       ? setTabValue("exposed-accounts")
                  //       : item.title === "Exposed Subdomains"
                  //       ? setTabValue("technical")
                  //       : setTabValue("dashboard")
                  //   }
                >
                  <Link
                    href={`#${item.id}`}
                    className="flex flex-col gap-2 p-4 py-5"
                  >
                    test kpi
                  </Link>
                </Card>
              ))}
            </section>
            {dashboard?.data && (
              <section className="mt-4">
                <div className="grid grid-cols-2 gap-4 w-full ">
                  <Card className="col-span-2 md:col-span-2 lg:col-span-2 p-4 break-after-page shadow-none border-none">
                    <CardHeader className="">
                      <h3 className="text-xl font-bold">
                        {dashboard?.data?.dashboard?.spoofedDomainTypes?.header}
                      </h3>
                      <p className="text-base text-gray-500">
                        {
                          dashboard?.data?.dashboard?.spoofedDomainTypes
                            ?.description
                        }
                      </p>
                    </CardHeader>
                    <CardContent>
                      <BarChartComponent
                        title="Spofed Domain Types"
                        data={dashboard?.data?.dashboard?.spoofedDomainTypes?.data.map(
                          (item) => ({
                            label: item.Title,
                            value: item.Value,
                          }),
                        )}
                        openSheet={() => {}}
                      />
                      <div className="mt-4">
                        <h4 className="text-lg font-semibold">
                          Common Impersonation Techniques Found:
                        </h4>
                        <ul className="list-none list-inside text-sm">
                          <li>
                            <strong>Addition/Omission:</strong> Adding or
                            removing a single letter, a common typo.
                          </li>
                          <li>
                            <strong>Homoglyph:</strong> Replacing characters
                            with visually similar ones (e.g., &apos;o&apos; with
                            &apos;0&apos;).
                          </li>
                          <li>
                            <strong>Insertion:</strong> Adding an extra
                            character to the name.
                          </li>
                          <li>
                            <strong>Replacement:</strong> Swapping one character
                            for another.
                          </li>
                        </ul>
                      </div>
                    </CardContent>
                  </Card>
                  <Card className="col-span-2 md:col-span-2 lg:col-span-2 p-4 break-after-page shadow-none border-none">
                    <CardHeader className="">
                      <h3 className="text-xl font-bold">
                        {
                          dashboard?.data?.dashboard?.topDataBreachSources
                            ?.header
                        }
                      </h3>
                      <p className="text-base text-gray-500">
                        {
                          dashboard?.data?.dashboard?.topDataBreachSources
                            ?.description
                        }
                      </p>
                    </CardHeader>
                    <CardContent>
                      <PieChartComponent
                        title="Breaches"
                        openSheet={() => {}}
                        data={dashboard?.data?.dashboard?.topDataBreachSources?.data.map(
                          (item) => ({
                            label: item.Title,
                            value: item.Value,
                          }),
                        )}
                      />
                    </CardContent>
                  </Card>
                  <Card className="col-span-2 md:col-span-2 lg:col-span-2 p-4 break-after-page shadow-none border-none">
                    <CardHeader className="">
                      <h3 className="text-xl font-bold">
                        Domain URL Reputation
                      </h3>
                      <p className="text-base text-gray-500">
                        {
                          dashboard?.data?.dashboard?.domainReputationAnalysis
                            ?.description
                        }
                      </p>
                    </CardHeader>
                    <CardContent>
                      <PieChartComponent
                        title="Security Vendors"
                        data={dashboard?.data?.dashboard?.domainReputationAnalysis?.data.map(
                          (item) => ({
                            label: item.Title,
                            value: item.Value,
                          }),
                        )}
                        openSheet={() => {}}
                      />
                    </CardContent>
                  </Card>
                </div>
                <div
                  className="grid grid-cols-2 gap-4 w-full landscape break-after-page scroll-x"
                  id="exposedAccounts"
                >
                  <Card className="col-span-2 md:col-span-2 lg:col-span-2 p-4 shadow-none border-none">
                    <CardContent className="">
                      <h3 className="text-xl font-bold mb-2">
                        Sample of Exposed Accounts in Breaches
                      </h3>
                      <p className="text-base text-gray-500 mb-4">
                        {
                          dashboard?.data?.exposedAccounts
                            ?.sampleExposedAccounts?.description
                        }
                      </p>
                      
                      <Table>
                        <TableHeader>
                          <TableRow className="text-[10px]">
                            <TableHead>Address</TableHead>
                            <TableHead>Company</TableHead>
                            <TableHead>Database Name</TableHead>
                            <TableHead>Dob</TableHead>
                            <TableHead>Email</TableHead>
                            <TableHead>Id</TableHead>
                            <TableHead>Name</TableHead>
                            <TableHead>Phone</TableHead>
                            <TableHead>Url</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {dashboard?.data?.exposedAccounts?.sampleExposedAccounts?.data?.map(
                            (item, index) => (
                              <TableRow key={index} className="text-[10px]">
                                <TableCell>{item["Address"] || "-"}</TableCell>
                                <TableCell>{item["Company"] || "-"}</TableCell>
                                <TableCell>
                                  {item["Database Name"] || "-"}
                                </TableCell>
                                <TableCell>{item["Dob"] || "-"}</TableCell>
                                <TableCell>{item["Email"] || "-"}</TableCell>
                                <TableCell>{item["Id"] || "-"}</TableCell>
                                <TableCell>{item["Name"] || "-"}</TableCell>
                                <TableCell>{item["Phone"] || "-"}</TableCell>
                                <TableCell>{item["Url"] || "-"}</TableCell>
                              </TableRow>
                            ),
                          )}
                        </TableBody>
                      </Table>
                    </CardContent>
                  </Card>
                </div>
                <div
                  className="grid grid-cols-2 gap-4 w-full "
                  id="spoofedDomains"
                >
                  <Card className="col-span-2 md:col-span-2 lg:col-span-2 p-4 break-after-page shadow-none border-none">
                    <CardHeader className="">
                      <h3 className="text-xl font-bold mb-2">
                        Sample of Potentially Spoofed Domains
                      </h3>
                      <p className="text-base text-gray-500">test</p>
                    </CardHeader>
                    <CardContent>
                      <Table className="w-full ">
                        <TableHeader>
                          <TableRow className="text-[11px]">
                            <TableHead>Dns A</TableHead>
                            <TableHead>Dns Aaaa</TableHead>
                            <TableHead>Dns Mx</TableHead>
                            <TableHead>Dns Ns</TableHead>
                            <TableHead>Domain</TableHead>
                            <TableHead>Fuzzer</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {dashboard?.data?.domainIntel?.samplePotentiallySpoofedDomains?.data.map(
                            (item, index) => (
                              <TableRow key={index} className="text-[11px]">
                                <TableCell>{item["Dns A"] || "-"}</TableCell>
                                <TableCell>{item["Dns Aaaa"] || "-"}</TableCell>
                                <TableCell>{item["Dns Mx"] || "-"}</TableCell>
                                <TableCell>{item["Dns Ns"] || "-"}</TableCell>
                                <TableCell>{item["Domain"]}</TableCell>
                                <TableCell>{item["Fuzzer"] || "-"}</TableCell>
                              </TableRow>
                            ),
                          )}
                        </TableBody>
                      </Table>
                    </CardContent>
                  </Card>
                  <Card className="col-span-2 md:col-span-2 lg:col-span-2 p-4 break-after-page shadow-none border-none">
                    <CardHeader className="">
                      <h3 className="text-xl font-bold mb-2">
                        Domain Popularity & Reach
                      </h3>
                      <p className="text-base text-gray-500">
                        {
                          dashboard?.data?.domainIntel?.domainPopularityReach
                            ?.description
                        }
                      </p>
                    </CardHeader>
                    <CardContent>
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Title</TableHead>
                            <TableHead>Description</TableHead>
                            <TableHead>Rank</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {dashboard?.data?.domainIntel?.domainPopularityReach?.data.map(
                            (item, index) => (
                              <TableRow key={index}>
                                <TableCell>{item.Title}</TableCell>
                                <TableCell>{item.Description}</TableCell>
                                <TableCell className="blur-[8px] pointer-events-none">
                                  #234,345
                                </TableCell>
                              </TableRow>
                            ),
                          )}
                        </TableBody>
                      </Table>
                    </CardContent>
                  </Card>
                </div>
                <div
                  className="grid grid-cols-2 gap-4 w-full break-after-page"
                  id="exposedSubdomains"
                >
                  <Card className="col-span-2 md:col-span-2 lg:col-span-2 p-4 shadow-none border-none">
                    <CardHeader className="">
                      <h3 className="text-xl font-bold mb-2">
                        Sample of Exposed Subdomains
                      </h3>
                      <p className="text-base text-gray-500">
                        {
                          dashboard?.data?.technical?.sampleExposedSubdomains
                            ?.description
                        }
                      </p>
                    </CardHeader>
                    <CardContent>
                      <DynamicTable
                        data={
                          dashboard?.data?.technical?.sampleExposedSubdomains
                            ?.data
                        }
                      />
                    </CardContent>
                  </Card>
                </div>
              </section>
            )}
          </>
        ) : (
          <div>Loading...</div>
        )} */}
      </div>
    </main>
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
