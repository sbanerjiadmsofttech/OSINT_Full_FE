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

const SEVERITY_SCALE_COLUMNS = [
  {
    key: "A",
    top: "border-t-4 border-emerald-500",
    head: "A OPTIMAL",
    body: "Controls are effective and aligned with sector baseline; residual risk is managed within appetite.",
    range: "90-100",
  },
  {
    key: "B",
    top: "border-t-4 border-lime-500",
    head: "B RESILIENT",
    body: "Minor gaps exist but compensating controls and monitoring offset most plausible abuse paths.",
    range: "80-89",
  },
  {
    key: "C",
    top: "border-t-4 border-amber-400",
    head: "C ELEVATED RISK",
    body: "Controls sit below sector baseline; several externally observable weaknesses warrant prioritised remediation.",
    range: "60-79",
  },
  {
    key: "D",
    top: "border-t-4 border-orange-500",
    head: "D HIGH EXPOSURE",
    body: "Material gaps across identity or perimeter controls; attacker paths are credible without exceptional skill.",
    range: "40-59",
  },
  {
    key: "E",
    top: "border-t-4 border-red-500",
    head: "E SEVERE",
    body: "Multiple control failures overlap; exploitation is likely under commodity tooling given current telemetry.",
    range: "20-39",
  },
  {
    key: "F",
    top: "border-t-4 border-red-900",
    head: "F CRITICAL",
    body: "Imminent compromise or active harm window; immediate executive escalation and containment are required.",
    range: "0-19",
  },
];

const HORIZON_VERDICT_LAYERS = [
  {
    letter: "H",
    label: "HARVESTABLE",
    tableLayer: "Harvestable",
    score: "100",
    scoreClass: "text-[#dc2626]",
    status: "CRITICAL",
    stripBody:
      "What an adversary collects passively: people, domains, technologies, public context. 151 subdomains, 43 hosts, 26 IPs.",
    blurb:
      "Passive collection surface: subdomains, live hosts, and IPs discoverable without authentication or privileged access.",
    measure:
      "External footprint an attacker can harvest without touching your identity perimeter.",
  },
  {
    letter: "O",
    label: "OPERABLE",
    tableLayer: "Operable",
    score: "90",
    scoreClass: "text-[#dc2626]",
    status: "CRITICAL",
    stripBody:
      "What an adversary can log into or send from. Credential exposure, malware-derived creds, DMARC at p=none.",
    blurb:
      "Credential exposure, mail authentication posture, and paths that make accounts weaponisable with commodity tooling.",
    measure:
      "Credentials, mail authentication (SPF/DKIM/DMARC), and routes that make accounts immediately usable.",
  },
  {
    letter: "R",
    label: "REPRODUCIBLE",
    tableLayer: "Reproducible",
    score: "50",
    scoreClass: "text-[#ca8a04]",
    status: "MODERATE",
    stripBody:
      "What an adversary has already built. 4 lookalikes (2 email-capable), no CAA, DNS weaknesses lower setup cost.",
    blurb:
      "Lookalike domains, DNS weaknesses, and infrastructure already assembled for replay or impersonation.",
    measure:
      "Infrastructure already built or trivially cloned to reproduce the same attack path at scale.",
  },
  {
    letter: "I",
    label: "INTENT-SIGNAL",
    tableLayer: "Intent-signal",
    score: "80",
    scoreClass: "text-[#ea580c]",
    status: "HIGH",
    stripBody:
      "Where the adversary is talking about you. Evidence records and breach indicators present; 2024 cluster (19 incidents) is largest.",
    blurb:
      "Public chatter, breach context, and incident clusters that signal motive, timing pressure, or sector targeting.",
    measure:
      "Public chatter, breach context, and incident clusters that signal motive or timing pressure.",
  },
  {
    letter: "Z",
    label: "ZERO-FRICTION PRETEXT",
    tableLayer: "Zero-friction pretext",
    score: "80",
    scoreClass: "text-[#ea580c]",
    status: "HIGH",
    stripBody:
      "The story the adversary can tell. Energy transition, hydrogen strategy, supply-chain dependency, pricing.",
    blurb:
      "Credible public narrative (e.g. energy transition, supplier squeeze) an adversary can lean on without fabrication.",
    measure:
      "Real public narrative attackers can lean on without fabrication (e.g. energy transition, supplier squeeze).",
  },
];

function horizonVerdictPillClass(status) {
  if (status === "CRITICAL") {
    return "rounded px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide bg-pink-100 text-red-700";
  }
  if (status === "MODERATE") {
    return "rounded px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide bg-yellow-100 text-yellow-800";
  }
  if (status === "LOW") {
    return "rounded px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide bg-green-100 text-green-800";
  }
  return "rounded px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide bg-orange-100 text-orange-700";
}

/** Master finding register — static sample rows (F-001…F-012) for Credential Exposure */
const FINDING_REGISTER_INTRO =
  "Findings are numbered F-001 through F-058 in stable discovery order. Each ID maps to one evidence row and one HORIZ layer weight in Appendix A. Section headers group findings by theme so reviewers can jump from register to deep evidence without re-sorting.";

const CREDENTIAL_EXPOSURE_FINDINGS = [
  {
    id: "F-001",
    severity: "CRITICAL",
    lead: "h.beereboom@westfalen.com: password exposed in 8 stealer/combolist sources (2023–2025).",
    body: " Same masked password (R8••••••%) across Data Troll Stealer Logs, Redline packs, and public combolists indicates reuse and raises takeover risk for linked SSO tenants.",
    layer: "O",
    admiralty: "A1",
    tier: "1",
  },
  {
    id: "F-002",
    severity: "CRITICAL",
    lead: "Executive mailbox appears in stealer log bundle dated Q4 2024.",
    body: " Session cookies and cached credentials for webmail were exfiltrated; password not rotated since disclosure.",
    layer: "O",
    admiralty: "A1",
    tier: "1",
  },
  {
    id: "F-003",
    severity: "HIGH",
    lead: "Shared service account password reused across VPN and file-transfer edge.",
    body: " Hash observed in breach corpus matches live authentication endpoint banner strings.",
    layer: "O+I",
    admiralty: "B2",
    tier: "1",
  },
  {
    id: "F-004",
    severity: "HIGH",
    lead: "DMARC aggregate reports show steady spoof attempts against customer-facing domains.",
    body: " p=none on primary sending domain allows alignment bypass for lookalike senders.",
    layer: "O",
    admiralty: "B2",
    tier: "2",
  },
  {
    id: "F-005",
    severity: "MEDIUM",
    lead: "Legacy FTP credentials recovered from public paste (2022).",
    body: " Account disabled in IdP but password still valid on one edge appliance per config drift.",
    layer: "O",
    admiralty: "C1",
    tier: "2",
  },
  {
    id: "F-006",
    severity: "MEDIUM",
    lead: "Contractor identities present in third-party marketing breach.",
    body: " No corporate mailbox compromise confirmed; passwords weak against offline cracking.",
    layer: "H+O",
    admiralty: "C1",
    tier: "2",
  },
  {
    id: "F-007",
    severity: "HIGH",
    lead: "6 senior identities exposed in breach data.",
    body: " t.schmeink (Head of Legal & Compliance), m.langner (CFO office), a.vogt (COO staff), and three regional directors appear with corporate email and partial phone metadata in 2024 corpus.",
    layer: "H+Z",
    admiralty: "B2",
    tier: "1",
  },
  {
    id: "F-008",
    severity: "HIGH",
    lead: "Malware-derived credential triad tied to procurement workstation.",
    body: " Chrome profile and AD username correlation across two independent stealer families.",
    layer: "O",
    admiralty: "B2",
    tier: "1",
  },
  {
    id: "F-009",
    severity: "MEDIUM",
    lead: "Helpdesk shared mailbox password in internal wiki export (indexed).",
    body: " Wiki page removed; credential rotation not evidenced in SSO audit trail.",
    layer: "O+I",
    admiralty: "C1",
    tier: "2",
  },
  {
    id: "F-010",
    severity: "CRITICAL",
    lead: "Domain admin backup account password in combolist with exact match.",
    body: " Account protected by MFA on interactive logon; NTLM exposure on legacy jump host remains.",
    layer: "O",
    admiralty: "A1",
    tier: "1",
  },
  {
    id: "F-011",
    severity: "MEDIUM",
    lead: "Mobile device backup email/password pair in unrelated consumer breach.",
    body: " Corporate MDM shows device still enrolled; user notified per policy.",
    layer: "H",
    admiralty: "C1",
    tier: "2",
  },
  {
    id: "F-012",
    severity: "HIGH",
    lead: "API key embedded in public GitHub gist (historical).",
    body: " Key revoked 48h after discovery; audit confirms no anomalous calls in retention window.",
    layer: "I",
    admiralty: "B2",
    tier: "1",
  },
];

function findingRegisterSeverityClass(sev) {
  if (sev === "CRITICAL") {
    return "rounded-full bg-red-50 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-red-800";
  }
  if (sev === "MEDIUM") {
    return "rounded-full bg-yellow-50 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-yellow-800";
  }
  return "rounded-full bg-orange-50 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-orange-800";
}

/** Spoofed domains & sentiment register — HIGH/MEDIUM/LOW badge palette */
function spoofedDomainsSeverityClass(sev) {
  if (sev === "HIGH") {
    return "rounded-full bg-red-50 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-red-700";
  }
  if (sev === "MEDIUM") {
    return "rounded-full bg-orange-50 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-orange-700";
  }
  return "rounded-full bg-green-50 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-green-700";
}

const SPOOFED_DOMAINS_SENTIMENT_META = [
  { id: "F-013", severity: "HIGH", layer: "R + Z", admiralty: "A1", tier: "1" },
  { id: "F-014", severity: "HIGH", layer: "R + Z", admiralty: "A1", tier: "1" },
  { id: "F-015", severity: "MEDIUM", layer: "R", admiralty: "A1", tier: "2" },
  { id: "F-016", severity: "LOW", layer: "R", admiralty: "A1", tier: "info" },
  { id: "F-017", severity: "MEDIUM", layer: "Z", admiralty: "C3", tier: "2" },
];

function SpoofedDomainsFindingCell({ rowId }) {
  const b = (children) => (
    <strong className="font-semibold text-slate-800">{children}</strong>
  );
  switch (rowId) {
    case "F-013":
      return (
        <span className="text-slate-700">
          {b("westfale.com")}
          {": "}
          {b("omission technique")}
          {", "}
          {b("risk score 66")}
          {", "}
          {b("MX active")}
          . Edit distance 1. Has A record + MX record. Can send and receive
          email. Visual classification: unknown (screenshot failed).
        </span>
      );
    case "F-014":
      return (
        <span className="text-slate-700">
          {b("westfallen.com")}
          {": "}
          {b("repetition technique")}
          {", "}
          {b("risk score 60")}
          {", "}
          {b("MX active")}
          . Edit distance 1. Double-L nearly invisible in email clients. Has A
          record + MX record. Email-capable.
        </span>
      );
    case "F-015":
      return (
        <span className="text-slate-700">
          {b("westfalon.com")}
          {": "}
          {b("vowel-swap technique")}
          {", "}
          {b("risk score 58")}
          {", "}
          {b("MX active")}
          . Edit distance 1. Has A record + MX record. Email-capable.
        </span>
      );
    case "F-016":
      return (
        <span className="text-slate-700">
          {b("west.falen.com")}
          {": "}
          {b("subdomain technique")}
          {", "}
          {b("risk score 21")}
          . Has A record only. No MX. Lower impersonation risk but should be
          monitored.
        </span>
      );
    case "F-017":
      return (
        <span className="text-slate-700">
          {b("Sentiment score 0.15 / CRITICAL: negative sentiment dominance.")}{" "}
          30 raw records surfaced; 5 validated as relevant to Westfalen AG
          after entity filtering. EU cartel case (T-303/02), DUH v NRW climate
          case, ScamAdviser check, Competition Commission, Glassdoor (3.2
          rating). 25 excluded as noise.
        </span>
      );
    default:
      return null;
  }
}

const DNS_EMAIL_SECURITY_FINDINGS = [
  {
    id: "F-018",
    severity: "CRITICAL",
    lead: "Primary sending domain on p=none with no quarantine or reject path.",
    body: " DMARC aggregate shows consistent third-party alignment failures; spoofed mail can reach inboxes without forensic friction.",
    layer: "O+R",
    admiralty: "A1",
    tier: "1",
  },
  {
    id: "F-019",
    severity: "HIGH",
    lead: "SPF terminates in ~all for broad third-party senders.",
    body: " Softfail semantics allow gradual abuse when receivers downgrade policy; includes legacy marketing ESPs still authorised.",
    layer: "O",
    admiralty: "A1",
    tier: "1",
  },
  {
    id: "F-020",
    severity: "HIGH",
    lead: "DKIM selector uses 1024-bit RSA and shared key across three brands.",
    body: " Key rotation not evidenced in DNS history; increases forgery window if private material leaks from one tenant.",
    layer: "O",
    admiralty: "A1",
    tier: "2",
  },
  {
    id: "F-021",
    severity: "MEDIUM",
    lead: "Apex zone unsigned (DNSSEC disabled).",
    body: " NS and DS records absent; cache-poisoning class issues remain theoretical but below sector hardening baseline.",
    layer: "R",
    admiralty: "A1",
    tier: "2",
  },
  {
    id: "F-022",
    severity: "MEDIUM",
    lead: "AXFR query accepted from arbitrary source for staging zone.",
    body: " Full zone contents enumerable including internal hostnames; staging NS reachable from public internet.",
    layer: "R",
    admiralty: "A1",
    tier: "1",
  },
  {
    id: "F-023",
    severity: "LOW",
    lead: "CAA allows issuance from large public CA pool.",
    body: " No account-uri binding; acceptable for commodity posture but weaker than single-CA lockdown preferred in finance peers.",
    layer: "R",
    admiralty: "A1",
    tier: "2",
  },
  {
    id: "F-024",
    severity: "INFO",
    lead: "MX stack documents redundant ingress in two regions.",
    body: " No security defect; captured for continuity mapping against DDoS and provider outage scenarios.",
    layer: "O",
    admiralty: "A1",
    tier: "Info",
  },
  {
    id: "F-025",
    severity: "CRITICAL",
    lead: "Inbound MX still negotiates TLS 1.0 / weak cipher suites.",
    body: " Passive scan confirms downgrade-capable handshakes; violates internal crypto standard and increases MITM exposure at edge.",
    layer: "O+R",
    admiralty: "A1",
    tier: "1",
  },
  {
    id: "F-026",
    severity: "HIGH",
    lead: "Autodiscover chain resolves through consumer CDN hostname.",
    body: " CNAME indirection complicates certificate pinning and incident cutover; tenant isolation relies on provider contract only.",
    layer: "O",
    admiralty: "A1",
    tier: "2",
  },
  {
    id: "F-027",
    severity: "HIGH",
    lead: "BIMI SVG / VMC not published for primary customer domain.",
    body: " Inbox brand signals absent; increases user susceptibility to homoglyph and cousin-domain phishing in mobile clients.",
    layer: "H",
    admiralty: "A1",
    tier: "2",
  },
  {
    id: "F-028",
    severity: "MEDIUM",
    lead: "Outbound smarthost PTR does not match EHLO banner string.",
    body: " Some receivers score neutral; deliverability risk under aggressive anti-spam heuristics during incident volume spikes.",
    layer: "O",
    admiralty: "A1",
    tier: "2",
  },
  {
    id: "F-029",
    severity: "LOW",
    lead: "DANE TLSA records absent for MX hosts.",
    body: " Opportunistic TLS only; acceptable where MTA-STS is enforced end-to-end—STS policy present but short max-age.",
    layer: "O+R",
    admiralty: "A1",
    tier: "Info",
  },
  {
    id: "F-030",
    severity: "MEDIUM",
    lead: "Stale CNAME on abandoned marketing subdomain.",
    body: " Target host parked at generic provider; classic takeover path if DNS hygiene not monitored quarterly.",
    layer: "R",
    admiralty: "A1",
    tier: "1",
  },
  {
    id: "F-031",
    severity: "INFO",
    lead: "MTA-STS policy file served with correct mode and id.",
    body: " Positive control evidence; max-age 7d below recommended 30–90d for mature programmes—tracking only.",
    layer: "-",
    admiralty: "A1",
    tier: "Info",
  },
];

function dnsEmailSecuritySeverityClass(sev) {
  const base =
    "rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide";
  if (sev === "CRITICAL") {
    return `${base} bg-pink-100 text-pink-900`;
  }
  if (sev === "HIGH") {
    return `${base} bg-red-50 text-red-700`;
  }
  if (sev === "MEDIUM") {
    return `${base} bg-yellow-50 text-yellow-900`;
  }
  if (sev === "LOW") {
    return `${base} bg-emerald-50 text-emerald-800`;
  }
  return `${base} bg-slate-200 text-slate-800`;
}

const INFRASTRUCTURE_FINDINGS = [
  {
    id: "F-032",
    severity: "HIGH",
    lead: "151 subdomains externally discoverable.",
    body: " Passive enumeration confirms wide hostname surface including admin, VPN, and staging labels; several resolve to live TLS endpoints without mutual auth.",
    layer: "H",
    admiralty: "A1",
    tier: "1",
  },
  {
    id: "F-033",
    severity: "MEDIUM",
    lead: "43 live hosts respond on ports 80/443 from global vantage.",
    body: " Banner and certificate metadata consistent with production stack; three hosts still advertise deprecated TLS 1.1.",
    layer: "H",
    admiralty: "A1",
    tier: "2",
  },
  {
    id: "F-034",
    severity: "HIGH",
    lead: "26 public IPv4 addresses mapped to corporate ASN.",
    body: " Includes dormant ranges announced but not filtered at edge; useful pivot points for volumetric or application-layer testing.",
    layer: "H",
    admiralty: "A1",
    tier: "1",
  },
  {
    id: "F-035",
    severity: "LOW",
    lead: "CDN edge configuration hides origin for primary customer site.",
    body: " Standard hygiene; origin hostname not trivially leaked via historical DNS in sampled window.",
    layer: "R",
    admiralty: "A1",
    tier: "2",
  },
  {
    id: "F-036",
    severity: "MEDIUM",
    lead: "Wildcard certificate covers staging and production hostnames.",
    body: " Shared private key increases blast radius if material exfiltrated from lower-trust build environment.",
    layer: "O+H",
    admiralty: "A1",
    tier: "2",
  },
  {
    id: "F-037",
    severity: "HIGH",
    lead: "VPN concentrator exposes split-tunnel posture with broad RFC1918 routes.",
    body: " Client-side routing can bridge compromised workstation traffic into internal segments during dual-connected sessions.",
    layer: "O+H",
    admiralty: "A1",
    tier: "1",
  },
  {
    id: "F-038",
    severity: "MEDIUM",
    lead: "Object storage bucket listing returns 403 but predictable object URLs respond 200.",
    body: " UUID-style keys not enforced; incremental probing risk for marketing asset dumps.",
    layer: "R",
    admiralty: "A1",
    tier: "2",
  },
  {
    id: "F-039",
    severity: "LOW",
    lead: "Security.txt present and reachable at expected path.",
    body: " Contact channels valid; does not remediate technical exposure but aids coordinated disclosure.",
    layer: "H",
    admiralty: "A1",
    tier: "Info",
  },
  {
    id: "F-040",
    severity: "HIGH",
    lead: "Industrial remote-access gateway exposes management UI to internet.",
    body: " Default vendor path reachable; patch level behind vendor LTS by two minor releases per passive fingerprint.",
    layer: "R",
    admiralty: "A1",
    tier: "1",
  },
  {
    id: "F-041",
    severity: "MEDIUM",
    lead: "Kubernetes API server certificate includes internal cluster DNS name.",
    body: " Minor information disclosure aiding follow-on targeting if adjacent credentials obtained.",
    layer: "H",
    admiralty: "A1",
    tier: "2",
  },
  {
    id: "F-042",
    severity: "LOW",
    lead: "HSTS max-age ≥ 180 days on primary marketing domains.",
    body: " Positive transport control; does not cover legacy regional vanity hostnames still on shorter max-age.",
    layer: "R",
    admiralty: "A1",
    tier: "Info",
  },
  {
    id: "F-043",
    severity: "MEDIUM",
    lead: "Backup replication endpoint reachable without geo-restriction.",
    body: " Mutual TLS enforced; exposure limited to nation-state scale adversaries but above policy baseline for tier-1 data.",
    layer: "O+H",
    admiralty: "A1",
    tier: "2",
  },
  {
    id: "F-044",
    severity: "LOW",
    lead: "Robots.txt disallows only marketing paths; no sensitive paths listed.",
    body: " Confirms absence of accidental crawl directives on API routes in sampled snapshot.",
    layer: "H",
    admiralty: "A1",
    tier: "2",
  },
];

function infrastructureSeverityClass(sev) {
  const base =
    "rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide";
  if (sev === "HIGH") {
    return `${base} bg-rose-50 text-rose-700`;
  }
  if (sev === "MEDIUM") {
    return `${base} bg-amber-50 text-amber-800`;
  }
  return `${base} bg-emerald-50 text-emerald-800`;
}

const MITRESIGHT_ATTACK_FINDINGS = [
  {
    id: "F-045",
    severity: "CRITICAL",
    lead: "T1078 Valid Accounts.",
    body: " 7 exposed passwords enable direct authentication. Likely actors: FIN7, APT29, LAPSUS$, D3FEND: MFA, Account Locking, Auth Cache Invalidation.",
    layer: "O",
    admiralty: "A1",
    tier: "1",
  },
  {
    id: "F-046",
    severity: "HIGH",
    lead: "T1190 Exploit Public-Facing Application.",
    body: " Edge appliances match CVE patterns in threat intel; no confirmed exploitation in window. Likely actors: commodity ransomware affiliates. D3FEND: Application Hardening, Network Traffic Analysis.",
    layer: "O+R",
    admiralty: "A1",
    tier: "1",
  },
  {
    id: "F-047",
    severity: "HIGH",
    lead: "T1566.001 Spearphishing Attachment.",
    body: " Historical lures reference supplier invoices aligned with sector procurement calendar. Likely actors: FIN11, TA570. D3FEND: Email Filtering, User Training.",
    layer: "I",
    admiralty: "B2",
    tier: "2",
  },
  {
    id: "F-048",
    severity: "MEDIUM",
    lead: "T1595 Active Scanning.",
    body: " Reconnaissance noise against customer login portals within expected internet background; peaks correlate with sector conference dates. D3FEND: Decoy Environment, Rate Limiting.",
    layer: "R",
    admiralty: "A1",
    tier: "2",
  },
  {
    id: "F-049",
    severity: "MEDIUM",
    lead: "T1583 Acquire Infrastructure.",
    body: " Lookalike domains registered in same TLD batch as findings in §3.2; registration privacy consistent with prior campaigns. D3FEND: Domain Denylist, Brand Monitoring.",
    layer: "R+Z",
    admiralty: "B2",
    tier: "2",
  },
  {
    id: "F-050",
    severity: "CRITICAL",
    lead: "T1550 Use Alternate Authentication Material.",
    body: " Stealer-derived session artefacts available in underground channels referencing corporate SSO realm. Likely actors: Scattered Spider class. D3FEND: Multi-Factor Authentication, Session Revocation.",
    layer: "O",
    admiralty: "A1",
    tier: "1",
  },
  {
    id: "F-051",
    severity: "HIGH",
    lead: "T1048 Exfiltration Over Alternative Protocol.",
    body: " Large HTTPS uploads to low-reputation cloud storage from staging subnet observed in netflow sample (single day). D3FEND: Network Monitoring, Egress Filtering.",
    layer: "R+H",
    admiralty: "B2",
    tier: "1",
  },
  {
    id: "F-052",
    severity: "MEDIUM",
    lead: "T1071 Application Layer Protocol.",
    body: " DNS TXT beaconing pattern low confidence; overlaps with benign CDN diagnostics. D3FEND: DNS Inspection, Protocol Analysis.",
    layer: "R",
    admiralty: "A1",
    tier: "2",
  },
  {
    id: "F-053",
    severity: "HIGH",
    lead: "Hypothesis: Credential Phishing Preparation.",
    body: " 76% confidence. Attributed to BlackTech, MuddyWater. Technique T1566.002 (Spearphishing Link). Tactic: Initial Access.",
    layer: "All",
    admiralty: "B2",
    tier: "1",
  },
  {
    id: "F-054",
    severity: "HIGH",
    lead: "Hypothesis: Pre-Positioning for Business Email Compromise.",
    body: " 68% confidence. Attributed to TA453, FIN4. Technique T1586.002 (Compromise Accounts). Tactic: Resource Development.",
    layer: "O+R",
    admiralty: "B2",
    tier: "2",
  },
  {
    id: "F-055",
    severity: "MEDIUM",
    lead: "Hypothesis: Living-off-the-Land Cloud Administration.",
    body: " 62% confidence. Technique T1078.004 (Cloud Accounts). Tactic: Persistence. D3FEND: Cloud Infrastructure Entitlement Management, Audit Log Monitoring.",
    layer: "O+I",
    admiralty: "A1",
    tier: "2",
  },
];

function mitreSightSeverityClass(sev) {
  const base =
    "rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide";
  if (sev === "CRITICAL") {
    return `${base} bg-pink-100 text-red-900`;
  }
  if (sev === "HIGH") {
    return `${base} bg-red-50 text-red-600`;
  }
  return `${base} bg-amber-50 text-orange-900`;
}

const COMPLIANCE_REPUTATION_FINDINGS = [
  {
    id: "F-056",
    severity: "MEDIUM",
    lead: "DORA Art.9 ICT risk management framework: ",
    emphasis: "Material Gap",
    body: ". 85% mapping confidence. Mapped to all 11 threat hypotheses. EU jurisdiction.",
    layer: "All",
    admiralty: "B2",
    tier: "2",
  },
  {
    id: "F-057",
    severity: "MEDIUM",
    lead: "NIS2 Art.21(2)(g) Human Factor Controls & MFA.",
    body: " Mapped to 6 threat hypotheses. 85% confidence. Credential exposure and password quality findings create direct compliance gap.",
    layer: "0",
    admiralty: "B2",
    tier: "2",
  },
  {
    id: "F-058",
    severity: "INFO",
    lead: "Website reputation clean.",
    body: " 0 malicious, 0 suspicious, 57 harmless, 34 undetected across threat intelligence sources. No reputation deterioration detected.",
    layer: "-",
    admiralty: "A1",
    tier: "Info",
  },
];

function complianceReputationSeverityClass(sev) {
  const base =
    "rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide";
  if (sev === "INFO") {
    return `${base} bg-sky-100 text-sky-900`;
  }
  return `${base} bg-amber-100 text-amber-950`;
}

function TocColumn({ label, sections }) {
  return (
    <div className="min-w-0">
      <div
        className="h-px w-full"
        style={{ backgroundColor: TOC_TEAL }}
        aria-hidden
      />
      <p
        className="mt-3 text-[10px] font-semibold uppercase tracking-[0.18em]"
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

            <h1 className="font-sans text-[2.5rem] font-bold leading-[1.12] tracking-tight text-[#102A43]">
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
          <h2 className="mt-2 font-sans text-[2rem] font-bold leading-tight tracking-tight text-[#1E293B]">
            Board One-Pager <span className="text-[#10b981]">at a glance</span>
          </h2>
          <p className="mt-3 max-w-none text-sm leading-relaxed text-[#64748B]">
            A single-page brief for the CISO, CIO, and Vorstand. Every claim on
            this page is sourced from the detailed sections that follow.
          </p>

          <div className="mt-8 grid grid-cols-[3fr_2fr] items-start gap-5">
            <div className="flex min-w-0 flex-col rounded-lg bg-[#0a192f] p-6 text-white">
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#94a3b8]">
                Horizon index - baseline scan
              </p>
              <div className="mt-5 flex flex-wrap items-start justify-between gap-6">
                <span className="text-[3.5rem] font-bold leading-none tracking-tight text-[#00bcd4]">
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

          <div className="mt-6 grid grid-cols-4 gap-4">
            <div className="flex flex-col rounded-lg bg-rose-50 p-4 ring-1 ring-rose-100">
              <span className="text-4xl font-bold tabular-nums text-red-600">
                33
              </span>
              <span className="mt-2 text-[10px] font-semibold uppercase tracking-wide text-[#9CA3AF]">
                Breached accounts
              </span>
            </div>
            <div className="flex flex-col rounded-lg bg-amber-50 p-4 ring-1 ring-amber-100">
              <span className="text-4xl font-bold tabular-nums text-amber-600">
                60
              </span>
              <span className="mt-2 text-[10px] font-semibold uppercase tracking-wide text-[#9CA3AF]">
                Total exposures
              </span>
            </div>
            <div className="flex flex-col rounded-lg bg-amber-50 p-4 ring-1 ring-amber-100">
              <span className="text-4xl font-bold tabular-nums text-amber-600">
                4
              </span>
              <span className="mt-2 text-[10px] font-semibold uppercase tracking-wide text-[#9CA3AF]">
                Lookalike domains
              </span>
            </div>
            <div className="flex flex-col rounded-lg border-2 border-sky-400 bg-white p-4">
              <span className="text-4xl font-bold tabular-nums text-sky-500">
                151
              </span>
              <span className="mt-2 text-[10px] font-semibold uppercase tracking-wide text-[#9CA3AF]">
                Subdomains
              </span>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4">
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

          <div className="mt-8 grid grid-cols-3 border-t border-[#E5E7EB] bg-[#F9FAFB]">
            <div className="flex border-r border-[#E5E7EB]">
              <div className="w-1 shrink-0 bg-[#38BDF8]" aria-hidden />
              <div className="min-w-0 flex-1 p-5">
                <p className="text-[10px] font-bold uppercase tracking-wide text-[#38BDF8]">
                  Confidence
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#475569]">
                  High confidence on structured breach and DNS artefacts; medium
                  confidence on broker chatter absent HUMINT corroboration.
                </p>
              </div>
            </div>
            <div className="border-r border-[#E5E7EB] p-5">
              <p className="text-[10px] font-bold uppercase tracking-wide text-[#38BDF8]">
                90-day path to B
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#475569]">
                Move the Horizon band down one full step by eliminating
                harvestable credentials, collapsing lookalike MX paths, and
                sunsetting orphan subdomains.
              </p>
            </div>
            <div className="p-5">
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
          <h2 className="mt-4 font-sans text-[2rem] font-bold leading-tight tracking-tight text-black">
            How to Read <span className="text-[#10b981]">this Report</span>
          </h2>
          <p className="mt-3 max-w-[75ch] text-sm leading-relaxed text-[#64748B]">
            Six chapters cover the assessment; eight appendices provide the
            underlying evidence. Every finding ID (F-001 onward) traces back to
            a specific evidence row in the appendices.
          </p>

          <div className="mt-10 grid grid-cols-2 gap-x-12 gap-y-8">
            <TocColumn label="Main report" sections={TOC_MAIN_SECTIONS} />
            <TocColumn label="Appendices" sections={TOC_APPENDIX_SECTIONS} />
            <div aria-hidden className="min-h-0" />
            <div className="min-w-0">
              <div className="flex overflow-hidden rounded-sm bg-[#F9FAFB]">
                <div
                  className="w-1.5 shrink-0 self-stretch"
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

        <section
          className="break-after-page bg-white pl-6 pr-8 pb-10 pt-8 text-left"
          aria-label="Business impact overview"
        >
          <div className="text-[10px] font-medium leading-snug tracking-wide text-[#9CA3AF]">
            <span className="block">01</span>
            <span className="mt-0.5 block font-semibold uppercase tracking-[0.16em]">
              Executive briefing
            </span>
          </div>
          <h2 className="mt-4 font-sans text-[2rem] font-bold leading-tight tracking-tight text-black">
            Business Impact <span className="text-[#10b981]">Overview</span>
          </h2>
          <p className="mt-3 max-w-[75ch] text-sm leading-relaxed text-[#64748B]">
            What the gathered intelligence means for{" "}
            <span className="font-medium text-[#475569]">
              {titleDomain || "westfalen.com"}
            </span>
            , and the most plausible ways an attacker could turn it into harm.
          </p>

          <div className="mt-8 flex overflow-hidden rounded-md border border-[#E5E7EB] bg-[#f1f5f9]">
            <div
              className="w-1.5 shrink-0 self-stretch bg-[#1e3a8a]"
              aria-hidden
            />
            <div className="min-w-0 p-6">
              <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#2563eb]">
                <span className="mr-1 text-[#64748B]">&#8226;</span>
                Insight
              </p>
              <p className="mt-3 text-sm leading-[1.7] text-[#334155]">
                <strong className="text-[#0f172a]">
                  Public exposure is the dominant signal.
                </strong>{" "}
                Breach-derived credentials, spoofable mail paths, and
                internet-reachable hosts combine into a compact story:{" "}
                <strong className="text-[#0f172a]">
                  exposure outpaces controls.
                </strong>{" "}
                Passive collection already yields enough context to plan
                targeted intrusion; reachable services make the environment
                usable as-is.{" "}
                <strong className="text-[#0f172a]">
                  Immediate containment work is warranted.
                </strong>
              </p>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-4 gap-4">
            <div className="flex flex-col rounded-lg bg-rose-50 p-6 ring-1 ring-rose-100">
              <span className="text-4xl font-bold tabular-nums text-red-600">
                33
              </span>
              <span className="mt-2 text-[10px] font-semibold uppercase tracking-wide text-[#9CA3AF]">
                Breached accounts
              </span>
            </div>
            <div className="flex flex-col rounded-lg bg-amber-50 p-6 ring-1 ring-amber-100">
              <span className="text-4xl font-bold tabular-nums text-amber-600">
                60
              </span>
              <span className="mt-2 text-[10px] font-semibold uppercase tracking-wide text-[#9CA3AF]">
                Total exposures
              </span>
            </div>
            <div className="flex flex-col rounded-lg bg-amber-50 p-6 ring-1 ring-amber-100">
              <span className="text-4xl font-bold tabular-nums text-amber-600">
                4
              </span>
              <span className="mt-2 text-[10px] font-semibold uppercase tracking-wide text-[#9CA3AF]">
                Lookalike domains
              </span>
            </div>
            <div className="flex flex-col rounded-lg border-2 border-sky-400 bg-white p-6">
              <span className="text-4xl font-bold tabular-nums text-sky-500">
                151
              </span>
              <span className="mt-2 text-[10px] font-semibold uppercase tracking-wide text-[#9CA3AF]">
                Subdomains
              </span>
            </div>
          </div>

          <p className="mt-10 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#9CA3AF]">
            <span className="mr-1 text-[#64748B]">&#8226;</span>
            1.2 Potential attack scenarios
          </p>

          <div className="mt-4 space-y-4">
            <div className="flex overflow-hidden rounded-md border border-[#E5E7EB] bg-white">
              <div className="w-1 shrink-0 bg-red-500" aria-hidden />
              <div className="min-w-0 flex-1 p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex min-w-0 flex-wrap items-center gap-3">
                    <span className="rounded bg-[#ffe4e6] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#9f1239]">
                      HIGH
                    </span>
                    <span className="text-sm font-bold text-[#0f172a]">
                      Scenario 1: Invoice-Thread Hijack via Credential Reuse
                    </span>
                  </div>
                  <span className="shrink-0 text-xs font-medium tabular-nums text-[#2563eb]">
                    F-001 - F-003
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                  Attacker harvests finance-team credentials from public breach
                  corpora &rarr; authenticates to webmail or supplier portal
                  &rarr; locates live invoice thread &rarr; alters banking
                  details on outbound PDF &rarr; victim pays attacker-controlled
                  account.{" "}
                  <strong className="text-[#0f172a]">
                    Average loss: €340K-€3.4M per incident.
                  </strong>
                </p>
              </div>
            </div>

            <div className="flex overflow-hidden rounded-md border border-[#E5E7EB] bg-white">
              <div className="w-1 shrink-0 bg-red-500" aria-hidden />
              <div className="min-w-0 flex-1 p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex min-w-0 flex-wrap items-center gap-3">
                    <span className="rounded bg-[#ffe4e6] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#9f1239]">
                      HIGH
                    </span>
                    <span className="text-sm font-bold text-[#0f172a]">
                      Scenario 2: Spoofed Supplier Email via DMARC p=none
                    </span>
                  </div>
                  <span className="shrink-0 text-xs font-medium tabular-nums text-[#2563eb]">
                    F-002 - F-003
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                  Lookalike apex with active MX receives inbound supplier mail;
                  DMARC remains at{" "}
                  <span className="font-mono text-xs text-[#0f172a]">
                    p=none
                  </span>{" "}
                  for{" "}
                  <a
                    href={
                      titleDomain
                        ? `https://${titleDomain.replace(/^https?:\/\//i, "").split("/")[0]}`
                        : "https://westfalen.com"
                    }
                    className="font-medium text-[#2563eb] underline decoration-[#2563eb] underline-offset-2"
                  >
                    {titleDomain || "westfalen.com"}
                  </a>
                  , allowing spoofed From headers to reach finance inboxes
                  without alignment failure signals.
                </p>
              </div>
            </div>

            <div className="flex overflow-hidden rounded-md border border-[#E5E7EB] bg-white">
              <div className="w-1 shrink-0 bg-amber-400" aria-hidden />
              <div className="min-w-0 flex-1 p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex min-w-0 flex-wrap items-center gap-3">
                    <span className="rounded bg-[#fef3c7] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#92400e]">
                      MEDIUM
                    </span>
                    <span className="text-sm font-bold text-[#0f172a]">
                      Scenario 3: Reconnaissance-Led DDoS or Service
                      Exploitation
                    </span>
                  </div>
                  <span className="shrink-0 text-xs font-medium tabular-nums text-[#2563eb]">
                    F-006
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                  Enumerated subdomains expose admin panels, VPN gateways, and
                  staging APIs with dated TLS or default credentials. Attackers
                  weaponise Shodan-style reconnaissance &rarr; targeted exploit
                  or volumetric stress against a weak edge.{" "}
                  <strong className="text-[#0f172a]">
                    Staging/test environments publicly exposed.
                  </strong>
                </p>
              </div>
            </div>
          </div>

          <p className="mt-10 text-[10px] font-semibold uppercase leading-snug tracking-[0.1em] text-[#9CA3AF]">
            <span className="mr-1 text-[#64748B]">&#8226;</span>
            Severity &amp; performance scale &mdash; how to read every grade in
            this report
          </p>

          <div className="mt-4 grid grid-cols-6 divide-x divide-[#E5E7EB] overflow-hidden rounded-md border border-[#E5E7EB] bg-white">
            {SEVERITY_SCALE_COLUMNS.map((col) => (
              <div
                key={col.key}
                className={`flex min-w-0 flex-col bg-white px-3 pb-4 pt-0 ${col.top}`}
              >
                <p className="px-1 pb-3 pt-4 text-[10px] font-bold uppercase leading-snug tracking-[0.06em] text-[#0f172a]">
                  {col.head}
                </p>
                <p className="min-h-[7.5rem] flex-1 px-1 text-[11px] leading-snug text-[#64748B]">
                  {col.body}
                </p>
                <p className="mt-auto border-t border-[#E5E7EB] px-1 pb-1 pt-3 text-center text-xs font-semibold tabular-nums text-[#0f172a]">
                  {col.range}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section
          className="break-after-page bg-white pl-6 pr-8 pb-10 pt-8 text-left font-sans text-slate-900"
          aria-label="Executive verdict and Horizon index"
        >
          <p className="text-[9px] font-semibold uppercase leading-none tracking-[0.16em] text-slate-400">
            02 Executive verdict &amp; Horizon index
          </p>
          <h2 className="mt-2 max-w-[48ch] text-lg font-bold leading-snug tracking-tight text-slate-900">
            A scanner sees{" "}
            <span className="font-normal text-slate-500">items</span>. We see{" "}
            <span className="font-bold text-emerald-500">chains.</span>
          </h2>
          <p className="mt-1.5 max-w-[62ch] text-[11px] leading-snug text-slate-500">
            Five-layer decomposable model. Every number is auditable from the
            sub-factor evidence rows. Full rubric in Appendix A.
          </p>

          {/* Top row: Horizon index + executive summary — compact, ~20px padding */}
          <div className="mt-5 grid grid-cols-[3fr_2fr] items-stretch gap-5">
            <article className="flex min-h-0 flex-col rounded-lg bg-[#0D1B2A] p-5 text-white">
              <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-slate-400">
                Horizon index
              </p>
              <div className="mt-3 flex min-h-0 flex-1 flex-col">
                <div className="flex flex-wrap items-start gap-3">
                  <p className="text-[2rem] font-bold leading-none tracking-tight text-cyan-400">
                    75.5
                  </p>
                  <div className="min-w-0 pt-0.5">
                    <p className="text-[13px] font-medium leading-tight text-white">
                      Elevated
                    </p>
                    <p className="mt-1 text-[9px] font-medium uppercase leading-none tracking-[0.08em] text-slate-400">
                      Band 65-79 / 100
                    </p>
                  </div>
                </div>
                <div className="mt-auto flex justify-end pt-4">
                  <span className="rounded-full bg-[#1E3A5F] px-2.5 py-1 text-[8px] font-semibold uppercase tracking-[0.12em] text-cyan-300">
                    Baseline · first scan
                  </span>
                </div>
              </div>
            </article>

            <article className="flex min-h-0 flex-col rounded-lg border border-slate-200 bg-white p-5">
              <p className="text-[9px] font-semibold uppercase leading-snug tracking-[0.12em] text-slate-500">
                Four of five layers score high or critical
              </p>
              <p className="mt-2 text-[11px] leading-snug text-slate-600">
                The composite index sits in the elevated band because
                harvestable footprint, operable credentials, and intent signals
                reinforce one another. That combination is what we label an{" "}
                <strong className="font-semibold text-slate-900">
                  initial-access broker target window
                </strong>
                : enough context exists for a motivated actor to plan intrusion
                without privileged telemetry or insider access.
              </p>
              <hr className="mt-3 border-0 border-t border-slate-200" />
              <div className="mt-2.5 grid grid-cols-2 gap-x-5 gap-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="shrink-0 rounded-full bg-pink-100 px-1.5 py-0.5 text-[7px] font-bold uppercase tracking-wide text-red-700">
                    CRITICAL
                  </span>
                  <span className="text-[10px] leading-none text-slate-500">
                    2 layers
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="shrink-0 rounded-full bg-orange-100 px-1.5 py-0.5 text-[7px] font-bold uppercase tracking-wide text-orange-700">
                    HIGH
                  </span>
                  <span className="text-[10px] leading-none text-slate-500">
                    2 layers
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="shrink-0 rounded-full bg-yellow-100 px-1.5 py-0.5 text-[7px] font-bold uppercase tracking-wide text-yellow-800">
                    MODERATE
                  </span>
                  <span className="text-[10px] leading-none text-slate-500">
                    1 layer
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="shrink-0 rounded-full bg-green-100 px-1.5 py-0.5 text-[7px] font-bold uppercase tracking-wide text-green-800">
                    LOW
                  </span>
                  <span className="text-[10px] leading-none text-slate-500">
                    0 layers
                  </span>
                </div>
              </div>
            </article>
          </div>

          {/* HORIZ detail grid */}
          <div className="mt-5 overflow-hidden rounded-lg border border-slate-200 bg-white">
            <div className="grid grid-cols-5 divide-x divide-slate-200">
              {HORIZON_VERDICT_LAYERS.map((col) => (
                <div
                  key={col.letter}
                  className="flex min-h-0 flex-col px-[18px] pb-4 pt-4 text-left"
                >
                  <header className="shrink-0">
                    <p className="text-[1.625rem] font-semibold leading-none tracking-tight text-slate-900">
                      {col.letter}
                    </p>
                    <p className="mt-1.5 text-[8px] font-semibold uppercase leading-tight tracking-[0.12em] text-slate-400">
                      {col.label}
                    </p>
                  </header>
                  <div
                    className="my-2.5 shrink-0 border-t border-slate-200"
                    role="presentation"
                  />
                  <div className="min-h-0 flex-1">
                    <p className="text-[10px] font-normal leading-snug text-slate-600">
                      {col.stripBody}
                    </p>
                  </div>
                  <div
                    className="my-2.5 shrink-0 border-t border-slate-200"
                    role="presentation"
                  />
                  <footer className="flex shrink-0 flex-wrap items-end justify-between gap-2">
                    <span
                      className={`text-[1.375rem] font-bold tabular-nums leading-none ${col.scoreClass}`}
                    >
                      {col.score}
                    </span>
                    <span className="shrink-0 pb-px pl-1 text-right text-[8px] font-semibold uppercase leading-tight tracking-[0.06em] text-slate-500">
                      {col.status}
                    </span>
                  </footer>
                </div>
              ))}
            </div>
          </div>

          {/* Layer register */}
          <div className="mt-5 overflow-hidden rounded-lg border border-slate-200">
            <Table>
              <TableHeader>
                <TableRow className="border-b border-slate-200 bg-slate-50 hover:bg-slate-50">
                  <TableHead className="h-8 px-3 py-0 text-left text-[9px] font-bold uppercase tracking-wide text-slate-500">
                    Layer
                  </TableHead>
                  <TableHead className="px-3 py-0 text-left text-[9px] font-bold uppercase tracking-wide text-slate-500">
                    What it measures
                  </TableHead>
                  <TableHead className="h-8 w-[4.5rem] px-3 py-0 text-right text-[9px] font-bold uppercase tracking-wide text-slate-500">
                    Score
                  </TableHead>
                  <TableHead className="h-8 w-[5.5rem] px-3 py-0 text-right text-[9px] font-bold uppercase tracking-wide text-slate-500">
                    Status
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {HORIZON_VERDICT_LAYERS.map((row) => (
                  <TableRow
                    key={row.label}
                    className="border-b border-slate-200 last:border-b-0"
                  >
                    <TableCell className="px-3 py-2 align-top text-[11px] font-semibold text-slate-900">
                      {row.tableLayer}
                    </TableCell>
                    <TableCell className="px-3 py-2 align-top text-[11px] leading-snug text-slate-600">
                      {row.measure}
                    </TableCell>
                    <TableCell className="px-3 py-2 align-top text-right text-[11px] font-bold tabular-nums text-slate-900">
                      {row.score} / 100
                    </TableCell>
                    <TableCell className="px-3 py-2 align-top text-right">
                      <span
                        className={`inline-block ${horizonVerdictPillClass(row.status)}`}
                      >
                        {row.status}
                      </span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </section>

        <section
          className="break-after-page bg-white pl-6 pr-8 pb-10 pt-8 text-left font-sans"
          aria-label="Master finding register"
        >
          <div className="text-[9px] font-medium leading-none text-slate-400">
            <span className="block">03</span>
            <span className="mt-1 block font-semibold uppercase tracking-[0.14em]">
              Master finding register
            </span>
          </div>

          <h2 className="mt-3 text-lg font-bold leading-snug tracking-tight text-slate-800">
            Complete Finding Register:{" "}
            <span className="font-bold text-emerald-500">58 Findings</span>
          </h2>
          <p className="mt-2 max-w-[75ch] text-[11px] leading-[1.35] text-slate-500">
            {FINDING_REGISTER_INTRO}
          </p>

          <div className="mt-6 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-slate-200 pb-2">
            <h3 className="text-[13px] font-bold text-slate-700">
              3.1 Credential Exposure
            </h3>
            <p className="text-[9px] font-semibold uppercase tracking-[0.08em] text-slate-400">
              12 FINDINGS F-001 → F-012
            </p>
          </div>

          <Table className="mt-0 table-fixed border-0 text-[11px] [&_td]:border-0 [&_th]:border-0">
            <colgroup>
              <col className="w-[4.5rem]" />
              <col className="w-[5.5rem]" />
              <col />
              <col className="w-[3.25rem]" />
              <col className="w-[4rem]" />
              <col className="w-[2.5rem]" />
            </colgroup>
            <TableHeader>
              <TableRow className="border-b border-slate-200 hover:bg-transparent">
                <TableHead className="h-8 px-2 py-1.5 text-left align-bottom text-[10px] font-bold uppercase tracking-wide text-slate-400">
                  #
                </TableHead>
                <TableHead className="h-8 px-1 py-1.5 text-center align-bottom text-[10px] font-bold uppercase tracking-wide text-slate-400">
                  Severity
                </TableHead>
                <TableHead className="h-8 px-2 py-1.5 text-left align-bottom text-[10px] font-bold uppercase tracking-wide text-slate-400">
                  Finding
                </TableHead>
                <TableHead className="h-8 px-1 py-1.5 text-center align-bottom text-[10px] font-bold uppercase tracking-wide text-slate-400">
                  Layer
                </TableHead>
                <TableHead className="h-8 px-1 py-1.5 text-center align-bottom text-[10px] font-bold uppercase tracking-wide text-slate-400">
                  Admiralty
                </TableHead>
                <TableHead className="h-8 px-1 py-1.5 text-center align-bottom text-[10px] font-bold uppercase tracking-wide text-slate-400">
                  Tier
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {CREDENTIAL_EXPOSURE_FINDINGS.map((row) => (
                <TableRow
                  key={row.id}
                  className="border-b border-slate-200 hover:bg-transparent"
                >
                  <TableCell className="px-2 py-2 align-top text-[11px] tabular-nums text-slate-700">
                    {row.id}
                  </TableCell>
                  <TableCell className="px-1 py-2 align-top text-center">
                    <span
                      className={`inline-block ${findingRegisterSeverityClass(row.severity)}`}
                    >
                      {row.severity}
                    </span>
                  </TableCell>
                  <TableCell className="px-2 py-2 align-top text-[11px] leading-[1.35] text-slate-700">
                    <strong className="font-semibold text-slate-800">
                      {row.lead}
                    </strong>
                    {row.body}
                  </TableCell>
                  <TableCell className="px-1 py-2 align-top text-center text-[11px] tabular-nums text-slate-700">
                    {row.layer}
                  </TableCell>
                  <TableCell className="px-1 py-2 align-top text-center text-[11px] tabular-nums text-slate-700">
                    {row.admiralty}
                  </TableCell>
                  <TableCell className="px-1 py-2 align-top text-center text-[11px] tabular-nums text-slate-700">
                    {row.tier}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </section>

        <section
          className="break-after-page bg-white pl-6 pr-8 pb-10 pt-8 text-left font-sans"
          aria-label="Spoofed domains and sentiment findings"
        >
          <p className="text-[9px] font-medium leading-none text-slate-400">
            <span className="block">03</span>
            <span className="mt-1 block font-semibold uppercase tracking-[0.14em]">
              Master finding register
            </span>
          </p>

          <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-slate-200 pb-2">
            <h3 className="text-[13px] font-bold text-slate-700">
              3.2 Spoofed Domains &amp; Sentiment
            </h3>
            <p className="text-[9px] font-semibold uppercase tracking-[0.08em] text-slate-400">
              5 FINDINGS F-013 → F-017
            </p>
          </div>

          <Table className="mt-0 table-fixed border-0 text-[11px] [&_td]:border-0 [&_th]:border-0">
            <colgroup>
              <col className="w-[4.5rem]" />
              <col className="w-[5.5rem]" />
              <col />
              <col className="w-[3.5rem]" />
              <col className="w-[4rem]" />
              <col className="w-[3.25rem]" />
            </colgroup>
            <TableHeader>
              <TableRow className="border-b border-slate-200 hover:bg-transparent">
                <TableHead className="h-8 px-2 py-1.5 text-left align-bottom text-[10px] font-bold uppercase tracking-wide text-slate-400">
                  #
                </TableHead>
                <TableHead className="h-8 px-1 py-1.5 text-center align-bottom text-[10px] font-bold uppercase tracking-wide text-slate-400">
                  Severity
                </TableHead>
                <TableHead className="h-8 px-2 py-1.5 text-left align-bottom text-[10px] font-bold uppercase tracking-wide text-slate-400">
                  Finding
                </TableHead>
                <TableHead className="h-8 px-1 py-1.5 text-center align-bottom text-[10px] font-bold uppercase tracking-wide text-slate-400">
                  Layer
                </TableHead>
                <TableHead className="h-8 px-1 py-1.5 text-center align-bottom text-[10px] font-bold uppercase tracking-wide text-slate-400">
                  Admiralty
                </TableHead>
                <TableHead className="h-8 px-1 py-1.5 text-center align-bottom text-[10px] font-bold uppercase tracking-wide text-slate-400">
                  Tier
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {SPOOFED_DOMAINS_SENTIMENT_META.map((row) => (
                <TableRow
                  key={row.id}
                  className="border-b border-slate-200 hover:bg-transparent"
                >
                  <TableCell className="px-2 py-2 align-top text-[11px] tabular-nums text-slate-700">
                    {row.id}
                  </TableCell>
                  <TableCell className="px-1 py-2 align-top text-center">
                    <span
                      className={`inline-block ${spoofedDomainsSeverityClass(row.severity)}`}
                    >
                      {row.severity}
                    </span>
                  </TableCell>
                  <TableCell className="px-2 py-2 align-top text-[11px] leading-[1.35] text-slate-700">
                    <SpoofedDomainsFindingCell rowId={row.id} />
                  </TableCell>
                  <TableCell className="px-1 py-2 align-top text-center text-[11px] tabular-nums text-slate-700">
                    {row.layer}
                  </TableCell>
                  <TableCell className="px-1 py-2 align-top text-center text-[11px] tabular-nums text-slate-700">
                    {row.admiralty}
                  </TableCell>
                  <TableCell className="px-1 py-2 align-top text-center text-[11px] tabular-nums text-slate-700">
                    {row.tier}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </section>

        <section
          className="break-after-page bg-white pl-6 pr-8 pb-10 pt-8 text-left font-sans"
          aria-label="DNS and email security findings"
        >
          <p className="text-[9px] font-medium leading-none text-slate-400">
            <span className="block">03</span>
            <span className="mt-1 block font-semibold uppercase tracking-[0.14em]">
              Master finding register
            </span>
          </p>

          <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-slate-200 pb-2">
            <h3 className="text-[13px] font-bold text-slate-700">
              3.3 DNS &amp; Email Security
            </h3>
            <p className="text-[9px] font-semibold uppercase tracking-[0.08em] text-slate-400">
              14 FINDINGS · F-018 → F-031
            </p>
          </div>

          <Table className="mt-0 table-fixed border-0 text-[11px] [&_td]:border-0 [&_th]:border-0">
            <colgroup>
              <col className="w-[4.5rem]" />
              <col className="w-[5.75rem]" />
              <col />
              <col className="w-[3.75rem]" />
              <col className="w-[3.5rem]" />
              <col className="w-[3.25rem]" />
            </colgroup>
            <TableHeader>
              <TableRow className="border-b border-slate-200 hover:bg-transparent">
                <TableHead className="h-8 px-2 py-1.5 text-left align-bottom text-[10px] font-bold uppercase tracking-wide text-slate-400">
                  #
                </TableHead>
                <TableHead className="h-8 px-1 py-1.5 text-center align-bottom text-[10px] font-bold uppercase tracking-wide text-slate-400">
                  Severity
                </TableHead>
                <TableHead className="h-8 px-2 py-1.5 text-left align-bottom text-[10px] font-bold uppercase tracking-wide text-slate-400">
                  Finding
                </TableHead>
                <TableHead className="h-8 px-1 py-1.5 text-center align-bottom text-[10px] font-bold uppercase tracking-wide text-slate-400">
                  Layer
                </TableHead>
                <TableHead className="h-8 px-1 py-1.5 text-center align-bottom text-[10px] font-bold uppercase tracking-wide text-slate-400">
                  Admiralty
                </TableHead>
                <TableHead className="h-8 px-1 py-1.5 text-center align-bottom text-[10px] font-bold uppercase tracking-wide text-slate-400">
                  Tier
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {DNS_EMAIL_SECURITY_FINDINGS.map((row) => (
                <TableRow
                  key={row.id}
                  className="border-b border-slate-200 hover:bg-transparent"
                >
                  <TableCell className="px-2 py-2 align-top text-[11px] tabular-nums text-slate-700">
                    {row.id}
                  </TableCell>
                  <TableCell className="px-1 py-2 align-top text-center">
                    <span
                      className={`inline-block ${dnsEmailSecuritySeverityClass(row.severity)}`}
                    >
                      {row.severity}
                    </span>
                  </TableCell>
                  <TableCell className="px-2 py-2 align-top text-[11px] leading-[1.35] text-slate-700">
                    <strong className="font-semibold text-slate-800">
                      {row.lead}
                    </strong>
                    {row.body}
                  </TableCell>
                  <TableCell className="px-1 py-2 align-top text-center text-[11px] tabular-nums text-slate-700">
                    {row.layer}
                  </TableCell>
                  <TableCell className="px-1 py-2 align-top text-center text-[11px] tabular-nums text-slate-700">
                    {row.admiralty}
                  </TableCell>
                  <TableCell className="px-1 py-2 align-top text-center text-[11px] tabular-nums text-slate-700">
                    {row.tier}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </section>

        <section
          className="break-after-page bg-white pl-6 pr-8 pb-10 pt-8 text-left font-sans"
          aria-label="Infrastructure findings"
        >
          <p className="text-[9px] font-medium leading-none text-slate-400">
            <span className="block">03</span>
            <span className="mt-1 block font-semibold uppercase tracking-[0.14em]">
              Master finding register
            </span>
          </p>

          <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-slate-200 pb-2">
            <h3 className="text-[13px] font-bold text-slate-700">
              3.4 Infrastructure
            </h3>
            <p className="text-[9px] font-semibold uppercase tracking-[0.08em] text-slate-400">
              13 FINDINGS · F-032 → F-044
            </p>
          </div>

          <Table className="mt-0 table-fixed border-0 text-[11px] [&_td]:border-0 [&_th]:border-0">
            <colgroup>
              <col className="w-[4.75rem]" />
              <col className="w-[6.5rem]" />
              <col />
              <col className="w-[4rem]" />
              <col className="w-[4.5rem]" />
              <col className="w-[3.5rem]" />
            </colgroup>
            <TableHeader>
              <TableRow className="border-b border-slate-200 hover:bg-transparent">
                <TableHead className="h-8 px-2 py-1.5 text-left align-bottom text-[10px] font-bold uppercase tracking-wide text-slate-400">
                  #
                </TableHead>
                <TableHead className="h-8 px-1 py-1.5 text-center align-bottom text-[10px] font-bold uppercase tracking-wide text-slate-400">
                  Severity
                </TableHead>
                <TableHead className="h-8 px-2 py-1.5 text-left align-bottom text-[10px] font-bold uppercase tracking-wide text-slate-400">
                  Finding
                </TableHead>
                <TableHead className="h-8 px-1 py-1.5 text-center align-bottom text-[10px] font-bold uppercase tracking-wide text-slate-400">
                  Layer
                </TableHead>
                <TableHead className="h-8 px-1 py-1.5 text-center align-bottom text-[10px] font-bold uppercase tracking-wide text-slate-400">
                  Admiralty
                </TableHead>
                <TableHead className="h-8 px-1 py-1.5 text-center align-bottom text-[10px] font-bold uppercase tracking-wide text-slate-400">
                  Tier
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {INFRASTRUCTURE_FINDINGS.map((row) => (
                <TableRow
                  key={row.id}
                  className="border-b border-slate-200 hover:bg-transparent"
                >
                  <TableCell className="px-2 py-2 align-top text-[11px] tabular-nums text-slate-700">
                    {row.id}
                  </TableCell>
                  <TableCell className="px-1 py-2 align-top text-center">
                    <span
                      className={`inline-block ${infrastructureSeverityClass(row.severity)}`}
                    >
                      {row.severity}
                    </span>
                  </TableCell>
                  <TableCell className="px-2 py-2 align-top text-[11px] leading-[1.35] text-slate-700">
                    <strong className="font-semibold text-slate-800">
                      {row.lead}
                    </strong>
                    {row.body}
                  </TableCell>
                  <TableCell className="px-1 py-2 align-top text-center text-[11px] tabular-nums text-slate-700">
                    {row.layer}
                  </TableCell>
                  <TableCell className="px-1 py-2 align-top text-center text-[11px] tabular-nums text-slate-700">
                    {row.admiralty}
                  </TableCell>
                  <TableCell className="px-1 py-2 align-top text-center text-[11px] tabular-nums text-slate-700">
                    {row.tier}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </section>

        <section
          className="break-after-page bg-white pl-6 pr-8 pb-10 pt-8 text-left font-sans"
          aria-label="MITREsight ATT and CK matrix findings"
        >
          <p className="text-[9px] font-medium leading-none text-slate-400">
            <span className="block">03</span>
            <span className="mt-1 block font-semibold uppercase tracking-[0.14em]">
              Master finding register
            </span>
          </p>

          <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-slate-200 pb-2">
            <h3 className="text-[13px] font-bold text-slate-700">
              3.5 MITREsight ATT&amp;CK
            </h3>
            <p className="text-[9px] font-semibold uppercase tracking-[0.08em] text-slate-400">
              11 FINDINGS · F-045 → F-055
            </p>
          </div>

          <Table className="mt-0 table-fixed border-0 text-[11px] [&_td]:border-0 [&_th]:border-0">
            <colgroup>
              <col className="w-[4.5rem]" />
              <col className="w-[5.5rem]" />
              <col />
              <col className="w-[3.75rem]" />
              <col className="w-[3.5rem]" />
              <col className="w-[2.75rem]" />
            </colgroup>
            <TableHeader>
              <TableRow className="border-b border-slate-200 hover:bg-transparent">
                <TableHead className="h-8 px-2 py-1.5 text-left align-bottom text-[10px] font-bold uppercase tracking-wide text-slate-400">
                  #
                </TableHead>
                <TableHead className="h-8 px-1 py-1.5 text-center align-bottom text-[10px] font-bold uppercase tracking-wide text-slate-400">
                  Severity
                </TableHead>
                <TableHead className="h-8 px-2 py-1.5 text-left align-bottom text-[10px] font-bold uppercase tracking-wide text-slate-400">
                  Finding
                </TableHead>
                <TableHead className="h-8 px-1 py-1.5 text-center align-bottom text-[10px] font-bold uppercase tracking-wide text-slate-400">
                  Layer
                </TableHead>
                <TableHead className="h-8 px-1 py-1.5 text-center align-bottom text-[10px] font-bold uppercase tracking-wide text-slate-400">
                  Admiralty
                </TableHead>
                <TableHead className="h-8 px-1 py-1.5 text-center align-bottom text-[10px] font-bold uppercase tracking-wide text-slate-400">
                  Tier
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {MITRESIGHT_ATTACK_FINDINGS.map((row) => (
                <TableRow
                  key={row.id}
                  className="border-b border-slate-200 hover:bg-transparent"
                >
                  <TableCell className="px-2 py-2 align-top text-[11px] tabular-nums text-slate-700">
                    {row.id}
                  </TableCell>
                  <TableCell className="px-1 py-2 align-top text-center">
                    <span
                      className={`inline-block ${mitreSightSeverityClass(row.severity)}`}
                    >
                      {row.severity}
                    </span>
                  </TableCell>
                  <TableCell className="px-2 py-2 align-top text-[11px] leading-[1.35] text-slate-700">
                    <strong className="font-semibold text-slate-800">
                      {row.lead}
                    </strong>
                    {row.body}
                  </TableCell>
                  <TableCell className="px-1 py-2 align-top text-center text-[11px] tabular-nums text-slate-700">
                    {row.layer}
                  </TableCell>
                  <TableCell className="px-1 py-2 align-top text-center text-[11px] tabular-nums text-slate-700">
                    {row.admiralty}
                  </TableCell>
                  <TableCell className="px-1 py-2 align-top text-center text-[11px] tabular-nums text-slate-700">
                    {row.tier}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </section>

        <section
          className="break-after-page bg-white pl-6 pr-8 pb-10 pt-8 text-left font-sans"
          aria-label="Compliance and reputation findings"
        >
          <p className="text-[9px] font-medium leading-none text-slate-400">
            <span className="block">03</span>
            <span className="mt-1 block font-semibold uppercase tracking-[0.14em]">
              Master finding register
            </span>
          </p>

          <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-slate-200 pb-2">
            <h3 className="text-[13px] font-bold text-slate-700">
              3.6 Compliance &amp; Reputation
            </h3>
            <p className="text-[9px] font-semibold uppercase tracking-[0.08em] text-slate-400">
              3 FINDINGS · F-056 → F-058
            </p>
          </div>

          <Table className="mt-0 table-fixed border-0 text-[11px] [&_td]:border-0 [&_th]:border-0">
            <colgroup>
              <col className="w-[4.5rem]" />
              <col className="w-[5.5rem]" />
              <col />
              <col className="w-[3.5rem]" />
              <col className="w-[3.5rem]" />
              <col className="w-[3.25rem]" />
            </colgroup>
            <TableHeader>
              <TableRow className="border-b border-slate-200 hover:bg-transparent">
                <TableHead className="h-8 px-2 py-1.5 text-left align-bottom text-[10px] font-bold uppercase tracking-wide text-slate-400">
                  #
                </TableHead>
                <TableHead className="h-8 px-1 py-1.5 text-center align-bottom text-[10px] font-bold uppercase tracking-wide text-slate-400">
                  Severity
                </TableHead>
                <TableHead className="h-8 px-2 py-1.5 text-left align-bottom text-[10px] font-bold uppercase tracking-wide text-slate-400">
                  Finding
                </TableHead>
                <TableHead className="h-8 px-1 py-1.5 text-center align-bottom text-[10px] font-bold uppercase tracking-wide text-slate-400">
                  Layer
                </TableHead>
                <TableHead className="h-8 px-1 py-1.5 text-center align-bottom text-[10px] font-bold uppercase tracking-wide text-slate-400">
                  Admiralty
                </TableHead>
                <TableHead className="h-8 px-1 py-1.5 text-center align-bottom text-[10px] font-bold uppercase tracking-wide text-slate-400">
                  Tier
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {COMPLIANCE_REPUTATION_FINDINGS.map((row) => (
                <TableRow
                  key={row.id}
                  className="border-b border-slate-200 hover:bg-transparent"
                >
                  <TableCell className="px-2 py-2 align-top text-[11px] tabular-nums text-slate-700">
                    {row.id}
                  </TableCell>
                  <TableCell className="px-1 py-2 align-top text-center">
                    <span
                      className={`inline-block ${complianceReputationSeverityClass(row.severity)}`}
                    >
                      {row.severity}
                    </span>
                  </TableCell>
                  <TableCell className="px-2 py-2 align-top text-[11px] leading-[1.35] text-slate-700">
                    {row.emphasis ? (
                      <>
                        <span className="text-slate-700">{row.lead}</span>
                        <strong className="font-semibold text-slate-800">
                          {row.emphasis}
                        </strong>
                        <span className="text-slate-700">{row.body}</span>
                      </>
                    ) : (
                      <>
                        <strong className="font-semibold text-slate-800">
                          {row.lead}
                        </strong>
                        <span className="text-slate-700">{row.body}</span>
                      </>
                    )}
                  </TableCell>
                  <TableCell className="px-1 py-2 align-top text-center text-[11px] tabular-nums text-slate-700">
                    {row.layer}
                  </TableCell>
                  <TableCell className="px-1 py-2 align-top text-center text-[11px] tabular-nums text-slate-700">
                    {row.admiralty}
                  </TableCell>
                  <TableCell className="px-1 py-2 align-top text-center text-[11px] tabular-nums text-slate-700">
                    {row.tier}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          <div className="mt-6 rounded-lg border border-neutral-200 bg-[#F4F6F8] px-5 py-4">
            <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-400">
              <span className="mr-1" aria-hidden>
                •
              </span>
              Finding register summary
            </p>
            <div className="mt-3 space-y-2 text-[11px] leading-[1.35] text-slate-700">
              <p>
                <strong className="font-semibold text-slate-900">
                  58 total findings.
                </strong>{" "}
                By severity: Critical (7), High (14), Medium (22), Low (8),
                Info (7).
              </p>
              <p>
                By tier: Tier 1 (18) (0–72h action), Tier 2 (25), Info (15).
              </p>
              <p>
                By domain: Credentials (12), Spoofed Domains (5), DNS &amp;
                Email (14), Infrastructure (13), MITRESight (11), Compliance (3).
              </p>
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
                  <Card className="col-span-2 p-4 break-after-page shadow-none border-none">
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
                  <Card className="col-span-2 p-4 break-after-page shadow-none border-none">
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
                  <Card className="col-span-2 p-4 break-after-page shadow-none border-none">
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
                  <Card className="col-span-2 p-4 shadow-none border-none">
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
                  <Card className="col-span-2 p-4 break-after-page shadow-none border-none">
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
                  <Card className="col-span-2 p-4 break-after-page shadow-none border-none">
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
                  <Card className="col-span-2 p-4 shadow-none border-none">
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
