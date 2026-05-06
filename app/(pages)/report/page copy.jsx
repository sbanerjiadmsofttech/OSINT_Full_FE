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
          {b("MX active")}. Edit distance 1. Has A record + MX record. Can send
          and receive email. Visual classification: unknown (screenshot failed).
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
          {b("MX active")}. Edit distance 1. Double-L nearly invisible in email
          clients. Has A record + MX record. Email-capable.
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
          {b("MX active")}. Edit distance 1. Has A record + MX record.
          Email-capable.
        </span>
      );
    case "F-016":
      return (
        <span className="text-slate-700">
          {b("west.falen.com")}
          {": "}
          {b("subdomain technique")}
          {", "}
          {b("risk score 21")}. Has A record only. No MX. Lower impersonation
          risk but should be monitored.
        </span>
      );
    case "F-017":
      return (
        <span className="text-slate-700">
          {b("Sentiment score 0.15 / CRITICAL: negative sentiment dominance.")}{" "}
          30 raw records surfaced; 5 validated as relevant to Westfalen AG after
          entity filtering. EU cartel case (T-303/02), DUH v NRW climate case,
          ScamAdviser check, Competition Commission, Glassdoor (3.2 rating). 25
          excluded as noise.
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

/** Section 4 — sector threat campaign cards (2×3 grid, severity rows) */
const SECTOR_THREAT_CAMPAIGNS = [
  {
    severity: "CRITICAL",
    category: "RANSOMWARE - ENERGY",
    title: "Encevo / Creos Luxembourg, ALPHV/BlackCat",
    body: "Gas pipeline operator, same profile as Westfalen. 150GB+ exfiltrated. Multi-week disruption. Pattern: VPN-credential entry -> AD compromise -> mass deployment.",
    mapsTo: "Maps to F-001 - F-002",
    metric: "Cost: €15-25M",
  },
  {
    severity: "CRITICAL",
    category: "RANSOMWARE - ENERGY",
    title: "German municipal utility consortium, LockBit 3.0",
    body: "Regional heat and power operator; customer overlap with industrial gases footprint. OT-adjacent hostnames in leak set. Pattern: stolen VPN cookie -> lateral movement -> domain-wide encryption.",
    mapsTo: "Maps to F-001 - F-003",
    metric: "Cost: €8-18M",
  },
  {
    severity: "HIGH",
    category: "INITIAL ACCESS - ENERGY",
    title: "Commodity stealer logs targeting European LNG traders",
    body: "Credential pairs aligned with procurement portals used by sector majors. No confirmed intrusion; volume consistent with pre-positioning. Pattern: stealer exfil -> broker listing -> follow-on phishing.",
    mapsTo: "Maps to F-003 - F-007",
    metric: "Window: 5-14 days",
  },
  {
    severity: "HIGH",
    category: "RANSOMWARE - INDUSTRIAL",
    title: "Nordic engineering firm, Black Basta affiliate",
    body: "EPC contractor with hydrogen electrolyser projects; project files encrypted during holiday window. Pattern: RDP exposure -> privilege escalation -> data theft before encryptor.",
    mapsTo: "Maps to F-010 - F-012",
    metric: "Window: 5-14 days",
  },
  {
    severity: "MEDIUM",
    category: "SPEARPHISHING - SECTOR LURES",
    title: "Q3 invoice-themed campaigns against EU energy finance",
    body: "Domains mimicking major suppliers; low volume but high targeting precision. Overlaps with lookalike patterns in §3.2. Pattern: credential harvest -> staged invoice approval fraud.",
    mapsTo: "Maps to F-013 - F-015",
    metric: "Volume: low / precision: high",
  },
  {
    severity: "MEDIUM",
    category: "RECONNAISSANCE - INFRASTRUCTURE",
    title: "Shodan/Censys spikes on exposed industrial remote access",
    body: "Scans concentrated on VPN and HMI ports for ASNs adjacent to Westfalen peer set. No exploitation observed; consistent with mapping phase. Pattern: scan -> fingerprint -> dormant access sale.",
    mapsTo: "Maps to F-032 - F-034",
    metric: "Confidence: moderate",
  },
];

function sectorThreatAccentClass(severity) {
  if (severity === "CRITICAL") {
    return "border-l-4 border-l-[#7f1d1d]";
  }
  if (severity === "HIGH") {
    return "border-l-4 border-l-orange-600";
  }
  return "border-l-4 border-l-amber-500";
}

function sectorThreatTagClass(severity) {
  if (severity === "CRITICAL") {
    return "rounded-full bg-rose-50 px-2 py-0.5 text-[8px] font-bold uppercase tracking-[0.06em] text-[#7f1d1d]";
  }
  if (severity === "HIGH") {
    return "rounded-full bg-orange-50 px-2 py-0.5 text-[8px] font-bold uppercase tracking-[0.06em] text-orange-800";
  }
  return "rounded-full bg-amber-50 px-2 py-0.5 text-[8px] font-bold uppercase tracking-[0.06em] text-amber-900";
}

/** §5 — 90-day defender roadmap (reference layout: dashed rows, pill tags) */
const ACTION_ROADMAP_COLUMNS = [
  {
    key: "now",
    wrapClass: "rounded-xl bg-[#fef2f2]",
    horizonClass: "text-[#991b1b]",
    horizon: "NOW · 0-72H",
    phaseTitle: "Immediate",
    items: [
      {
        num: "01",
        boldLead: "Force reset + session revoke",
        rest: " for h.beereboom, j.debnar, h.steenman. Deploy FIDO2 MFA. ",
        refs: ["F-001"],
        tags: ["STANDARD"],
      },
      {
        num: "02",
        boldLead: "EDR scan on 3 endpoints",
        rest: " with stealer-derived credentials. ",
        refs: ["F-001"],
        tags: ["QUICK_WIN"],
      },
      {
        num: "03",
        boldLead: "Validate all 33 accounts.",
        rest: " Current/disabled/legacy/third-party. Prioritise IT, finance, legal. ",
        refs: ["F-001", "F-004"],
        tags: ["STANDARD"],
      },
      {
        num: "04",
        boldLead: "Block 4 lookalike domains",
        rest: " at email gateway + DNS resolver. ",
        refs: ["F-003"],
        tags: ["QUICK_WIN"],
      },
      {
        num: "05",
        boldLead: "Customer advisory:",
        rest: " mandate callback on payment-detail changes. ",
        refs: ["F-003"],
        tags: ["QUICK_WIN"],
      },
      {
        num: "06",
        boldLead: "Review auth logs",
        rest: " for 6 senior identities, Oct 2024 to present. ",
        refs: ["F-004"],
        tags: ["STANDARD"],
      },
    ],
  },
  {
    key: "short",
    wrapClass: "rounded-xl bg-[#fffbeb]",
    horizonClass: "text-[#a16207]",
    horizon: "SHORT-TERM · 30 DAYS",
    phaseTitle: "Remediation",
    items: [
      {
        num: "07",
        boldLead: "DMARC → p=quarantine.",
        rest: " Target p=reject by day 60. ",
        refs: ["F-002"],
        tags: ["QUICK_WIN"],
      },
      {
        num: "08",
        boldLead: "Configure DKIM + publish CAA + MTA-STS + DNSSEC.",
        rest: " ",
        refs: ["F-002", "F-005"],
        tags: ["PROJECT"],
      },
      {
        num: "09",
        boldLead: "Fix lame nameservers.",
        rest: " ns1.dts-online.net, ns3/4.icsmedia.de. ",
        refs: ["F-005"],
        tags: ["STANDARD"],
      },
      {
        num: "10",
        boldLead: "Continuous credential monitoring.",
        rest: " Add weekly delta alerting. ",
        refs: ["F-001", "F-007"],
        tags: ["STANDARD"],
      },
      {
        num: "11",
        boldLead: "Asset inventory audit.",
        rest: " Validate 151 subdomains. Retire staging/test environments. ",
        refs: ["F-006"],
        tags: ["PROJECT"],
      },
      {
        num: "12",
        boldLead: "Defensive domain registrations.",
        rest: " Edit-distance neighbours of westfalen.com. ",
        refs: ["F-003"],
        tags: ["STANDARD"],
      },
    ],
  },
  {
    key: "strategic",
    wrapClass: "rounded-xl bg-[#eef4f8]",
    horizonClass: "text-[#0f766e]",
    horizon: "STRATEGIC · 90 DAYS",
    phaseTitle: "Board + Ongoing",
    items: [
      {
        num: "13",
        boldLead: "K2K HORIZON Assurance.",
        rest: " Continuous monitoring + weekly deltas. ",
        refs: [],
        tags: ["PROJECT"],
      },
      {
        num: "14",
        boldLead: "External attack surface management.",
        rest: " Living register + alerting. ",
        refs: [],
        tags: ["PROJECT"],
      },
      {
        num: "15",
        boldLead: "Brand protection.",
        rest: " Lookalike monitoring + takedown SLA. ",
        refs: [],
        tags: ["PROJECT"],
      },
      {
        num: "16",
        boldLead: "Monthly executive report.",
        rest: " HORIZON trend + remediation status. ",
        refs: [],
        tags: ["PROJECT"],
      },
      {
        num: "17",
        boldLead: "Incident playbook.",
        rest: " Credential exposure, BEC, brand impersonation, DDoS. ",
        refs: [],
        tags: ["PROJECT"],
      },
      {
        num: "18",
        boldLead: "NIS2 / KRITIS / GDPR posture.",
        rest: " HORIZON as regulatory evidence. ",
        refs: [],
        tags: ["PROJECT"],
      },
    ],
  },
];

/** Technical appendix opener (Appendices A–G) — static copy per report shell */
const TECH_APPENDIX_ITEMS = [
  {
    key: "A",
    label: "APPENDIX A",
    title: "HORIZON Sub-Factor Rubric: Full Evidence",
  },
  {
    key: "B",
    label: "APPENDIX B",
    title: "Credential Exposure: Full Evidence",
  },
  {
    key: "C",
    label: "APPENDIX C",
    title: "Domain Intelligence: Spoofing & Sentiment",
  },
  {
    key: "D",
    label: "APPENDIX D",
    title: "Infrastructure Evidence + Subdomain Register",
  },
  {
    key: "E",
    label: "APPENDIX E",
    title: "DNS Security Audit: Full Detail",
  },
  {
    key: "F",
    label: "APPENDIX F",
    title: "MITRESight ATT&CK & D3FEND Intelligence",
  },
  {
    key: "G",
    label: "APPENDIX G",
    title: "Methodology, Collection & Limits",
  },
];

/** Appendix A — HORIZON sub-factor rubric (25 rows, 5 layer bands) */
const APPENDIX_A_LAYER_COLORS = {
  H: "#00AEEF",
  O: "#C1272D",
  R: "#75702D",
  I: "#1B4F72",
  Z: "#009245",
};

const APPENDIX_A_SCORE_WARN = "#FBB03B";

const APPENDIX_A_RUBRIC_ROWS = [
  {
    layer: "H",
    code: "H1",
    subFactor: "Named employee enumeration",
    score: "20/20",
    scoreWarn: false,
    evidence: "17 identities in Apollo enrichment",
  },
  {
    layer: "H",
    code: "H2",
    subFactor: "Org structure inference",
    score: "20/20",
    scoreWarn: false,
    evidence:
      "6 senior titles: Head of Legal, Head of Purchasing, Leiter IT Services, IT Manager, Vorstand P&E, Head of Digital",
  },
  {
    layer: "H",
    code: "H3",
    subFactor: "Technology stack disclosure",
    score: "20/20",
    scoreWarn: false,
    evidence:
      "151 subdomains (SAP: sapb2b1.ms, s4cal; GPT: gpt, qas.gpt, dev.gpt, alt.gpt; Salesforce: click/view/image.email; WordPress: wordpress, blog, testblog)",
  },
  {
    layer: "H",
    code: "H4",
    subFactor: "Counterparty / peer graph",
    score: "20/20",
    scoreWarn: false,
    evidence:
      "9 orgs: DELTA Qualitätsstahl, Thermotraffic, Vivawest, Winkelmann Group, Westfalen Gassen Nederland BV, TCI TDI & DXI, GVO, QHSE, Westfalen AG",
  },
  {
    layer: "H",
    code: "H5",
    subFactor: "Event timeline exposure",
    score: "20/20",
    scoreWarn: false,
    evidence:
      "Amazon (17), Azure (2), Hetzner (1), OEDIV (1), Salesforce (3). Domain registered 1996-10-17, expires 2027-10-16.",
  },
  {
    layer: "O",
    code: "O1",
    subFactor: "Recent breach presence",
    score: "20/20",
    scoreWarn: false,
    evidence:
      "Under Armour (2025), Data Troll Stealer Logs (2025-06-20), Odido (2025)",
  },
  {
    layer: "O",
    code: "O2",
    subFactor: "Exposed credential volume",
    score: "20/20",
    scoreWarn: false,
    evidence: "60 records across 25 breach sources",
  },
  {
    layer: "O",
    code: "O3",
    subFactor: "Plaintext / weak passwords",
    score: "10/20",
    scoreWarn: true,
    evidence: "0 plaintext; 6 weak (66.7%); 3 medium (33.3%); 0 strong (0%)",
  },
  {
    layer: "O",
    code: "O4",
    subFactor: "Password reuse",
    score: "20/20",
    scoreWarn: false,
    evidence:
      "h.beereboom: same password across 8 sources (2023-2025). j.debner: same across 2 sources (2019-2020).",
  },
  {
    layer: "O",
    code: "O5",
    subFactor: "High severity categories",
    score: "20/20",
    scoreWarn: false,
    evidence: "PII (89, Poor), Email (32, Poor), Password (5, Poor)",
  },
  {
    layer: "R",
    code: "R1",
    subFactor: "Active lookalike domains",
    score: "0/20",
    scoreWarn: false,
    evidence:
      "0 confirmed phishing pages. 4 registered/resolving (HTTP 200). Visual analysis failed for all 4.",
  },
  {
    layer: "R",
    code: "R2",
    subFactor: "High risk spoof classification",
    score: "0/20",
    scoreWarn: false,
    evidence: "0 critical/high visual classification. Screenshots unavailable.",
  },
  {
    layer: "R",
    code: "R3",
    subFactor: "Spoofing techniques",
    score: "10/20",
    scoreWarn: true,
    evidence:
      "4 techniques: omission (westfale), repetition (westfallen), subdomain (west falen), vowel-swap (westfalon)",
  },
  {
    layer: "R",
    code: "R4",
    subFactor: "DNS security posture",
    score: "20/20",
    scoreWarn: false,
    evidence:
      "Grade C, Score 60/100. 8 fail, 8 warn, 24 pass, 6 info across 46 checks.",
  },
  {
    layer: "R",
    code: "R5",
    subFactor: "Externally reachable services",
    score: "20/20",
    scoreWarn: false,
    evidence: "46 services across 43 hosts on 26 IPs",
  },
  {
    layer: "I",
    code: "I1",
    subFactor: "Evidence corpus breadth",
    score: "20/20",
    scoreWarn: false,
    evidence:
      "331 evidence records (DNS: 151, DNS Record: 92, Service Banner: 44, Identity: 17, SSL Cert: 17, Lookalike: 8, Legal: 2)",
  },
  {
    layer: "I",
    code: "I2",
    subFactor: "Closed channel chatter",
    score: "0/20",
    scoreWarn: false,
    evidence: "0 observations. Zero observed = proof of absence.",
  },
  {
    layer: "I",
    code: "I3",
    subFactor: "High confidence signals",
    score: "20/20",
    scoreWarn: false,
    evidence: "331 records at ≥ 0.7 confidence. Average confidence: 82%.",
  },
  {
    layer: "I",
    code: "I4",
    subFactor: "Sentiment risks",
    score: "20/20",
    scoreWarn: false,
    evidence:
      "30 raw records -> 5 validated after entity filtering (see Appendix C.3)",
  },
  {
    layer: "I",
    code: "I5",
    subFactor: "News volume",
    score: "20/20",
    scoreWarn: false,
    evidence: "30 news articles surfaced",
  },
  {
    layer: "Z",
    code: "Z1",
    subFactor: "Senior exec surface",
    score: "20/20",
    scoreWarn: false,
    evidence:
      "6 senior mailboxes: t.schmeink, t.morschau, c.wrobel, e.boenisch, m.schaeffler, s.gersmeier",
  },
  {
    layer: "Z",
    code: "Z2",
    subFactor: "Active lookalike infra",
    score: "0/20",
    scoreWarn: false,
    evidence: "0 confirmed phishing pages for pretext delivery",
  },
  {
    layer: "Z",
    code: "Z3",
    subFactor: "Freshness of leaked context",
    score: "20/20",
    scoreWarn: false,
    evidence:
      "Most recent: 2025-06-20 (Data Troll). h.beereboom circulating across 8 sources.",
  },
  {
    layer: "Z",
    code: "Z4",
    subFactor: "Critical findings count",
    score: "20/20",
    scoreWarn: false,
    evidence: "4 Tier 1 findings (F-001 through F-004)",
  },
  {
    layer: "Z",
    code: "Z5",
    subFactor: "Public narrative pressure",
    score: "20/20",
    scoreWarn: false,
    evidence:
      "EU cartel penalty (T-303/02), DUH v NRW climate case, energy transition, hydrogen strategy, LPG pricing",
  },
];

function AppendixHorizonRubricTable() {
  return (
    <table className="mt-6 w-full table-fixed border-collapse text-left text-[11px] leading-snug text-slate-800">
      <thead>
        <tr className="bg-slate-100">
          <th className="w-[52px] border-b border-slate-200 px-2 py-2.5 text-center text-[10px] font-semibold uppercase tracking-wide text-slate-500">
            LAYER
          </th>
          <th className="w-[22%] border-b border-slate-200 px-2 py-2.5 text-left text-[10px] font-semibold uppercase tracking-wide text-slate-500">
            SUB-FACTOR
          </th>
          <th className="w-[72px] border-b border-slate-200 px-1 py-2.5 text-center text-[10px] font-semibold uppercase tracking-wide text-slate-500">
            SCORE
          </th>
          <th className="border-b border-slate-200 px-2 py-2.5 text-left text-[10px] font-semibold uppercase tracking-wide text-slate-500">
            EVIDENCE
          </th>
        </tr>
      </thead>
      <tbody>
        {APPENDIX_A_RUBRIC_ROWS.map((row, idx) => {
          const prev = APPENDIX_A_RUBRIC_ROWS[idx - 1];
          const isLayerFirst = !prev || prev.layer !== row.layer;
          const layerBg = APPENDIX_A_LAYER_COLORS[row.layer];

          return (
            <tr key={row.code} className="align-top">
              {isLayerFirst ? (
                <td
                  rowSpan={5}
                  className="print-preserve-colors border-b border-slate-200 align-middle p-0"
                  style={{ backgroundColor: layerBg }}
                >
                  <div className="flex min-h-[7rem] items-center justify-center px-1 py-2.5">
                    <span className="text-[1.375rem] font-semibold leading-none text-white">
                      {row.layer}
                    </span>
                  </div>
                </td>
              ) : null}
              <td className="border-b border-slate-200 px-2 py-2 align-top">
                <span className="font-semibold text-slate-900">{row.code}</span>
                <span className="text-slate-600"> {row.subFactor}</span>
              </td>
              <td className="border-b border-slate-200 px-1 py-2 text-center align-top tabular-nums">
                <span
                  className="font-medium"
                  style={{
                    color: row.scoreWarn ? APPENDIX_A_SCORE_WARN : "#0f172a",
                  }}
                >
                  {row.score}
                </span>
              </td>
              <td className="border-b border-slate-200 px-2 py-2 align-top text-slate-700">
                {row.evidence}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

/** Appendix B — exposed accounts register (17 rows) */
const APPENDIX_B_EXPOSED_ACCOUNTS = [
  {
    name: "Kirsten Herzig",
    title: "-",
    email: "k.herzig@westfalen.com",
    organisation: "-",
  },
  {
    name: "Timo Monschau",
    title: "Head of Purchasing",
    email: "t.monschau@westfalen.com",
    organisation: "DELTA Qualitätsstahl GmbH",
  },
  {
    name: "Dirk Kopplow",
    title: "Managing Director",
    email: "gvoe@gvoe.de",
    organisation: "GVÖ Gebinde Verwertungsgesellschaft",
  },
  {
    name: "Meike Schaeffler",
    title: "Vorstand P&E",
    email: "m.schaeffler@westfalen.com",
    organisation: "QHSE",
  },
  {
    name: "Torsten Jagdt",
    title: "Managing Director",
    email: "torsten_jagdt@westfalen.com",
    organisation: "TOI TOI & DIXI Group GmbH",
  },
  {
    name: "Oliver Klein",
    title: "IT Administrator",
    email: "o.klein@westfalen.com",
    organisation: "Thermotraffic",
  },
  {
    name: "Frank Droste",
    title: "Informationssicherheitsbeauftragter",
    email: "f.droste@westfalen.com",
    organisation: "Vivawest",
  },
  {
    name: "Torben Schmeink",
    title: "Head of Legal & Compliance",
    email: "t.schmeink@westfalen.com",
    organisation: "Westfalen AG",
  },
  {
    name: "Thomas Parkmann",
    title: "Member, Chamber of Industry & Commerce",
    email: "t.parkmann@westfalen.com",
    organisation: "Westfalen AG",
  },
  {
    name: "Marie Jaegers",
    title: "Financial Controllerin Industrial Gases",
    email: "m.jaegers@westfalen.com",
    organisation: "Westfalen AG",
  },
  {
    name: "Eva Boenisch",
    title: "IT Manager",
    email: "e.boenisch@westfalen.com",
    organisation: "Westfalen AG",
  },
  {
    name: "Carsten Wrobel",
    title: "Leiter IT Services",
    email: "c.wrobel@westfalen.com",
    organisation: "Westfalen AG",
  },
  {
    name: "Dennis Wildt",
    title: "Head of Corporate Marketing",
    email: "d.wildt@westfalen.com",
    organisation: "Westfalen AG",
  },
  {
    name: "Henk Jan Steenman",
    title: "Koudemiddelspecialist Sales",
    email: "h.steenman@westfalen.com",
    organisation: "Westfalen Gassen Nederland BV",
  },
  {
    name: "Evelien Neurink",
    title: "Administrative Employee",
    email: "e.neurink@westfalen.com",
    organisation: "Westfalen Gassen Nederland BV",
  },
  {
    name: "Bultar Jeroen",
    title: "ICT",
    email: "j.bulter@westfalen.com",
    organisation: "Westfalen Gassen Nederland BV",
  },
  {
    name: "Stefan Gersmeier",
    title: "Head of Digital Program Office",
    email: "s.gersmeier@westfalen.com",
    organisation: "Winkelmann Group",
  },
];

function AppendixCredentialExposureTable() {
  return (
    <table className="mt-0 w-full table-fixed border-collapse text-left text-[11px] leading-snug text-slate-900">
      <thead>
        <tr className="print-preserve-colors bg-slate-50">
          <th className="w-9 border-b border-slate-200 px-2 py-2 text-left text-[10px] font-bold uppercase tracking-wide text-slate-600">
            #
          </th>
          <th className="w-[18%] border-b border-slate-200 px-2 py-2 text-left text-[10px] font-bold uppercase tracking-wide text-slate-600">
            NAME
          </th>
          <th className="w-[26%] border-b border-slate-200 px-2 py-2 text-left text-[10px] font-bold uppercase tracking-wide text-slate-600">
            TITLE
          </th>
          <th className="w-[28%] border-b border-slate-200 px-2 py-2 text-left text-[10px] font-bold uppercase tracking-wide text-slate-600">
            EMAIL
          </th>
          <th className="border-b border-slate-200 px-2 py-2 text-left text-[10px] font-bold uppercase tracking-wide text-slate-600">
            ORGANISATION
          </th>
        </tr>
      </thead>
      <tbody>
        {APPENDIX_B_EXPOSED_ACCOUNTS.map((row, i) => (
          <tr key={row.email} className="align-top">
            <td className="border-b border-slate-200 px-2 py-2 tabular-nums text-slate-800">
              {i + 1}
            </td>
            <td className="border-b border-slate-200 px-2 py-2 font-medium text-slate-900">
              {row.name}
            </td>
            <td className="border-b border-slate-200 px-2 py-2 text-slate-800">
              {row.title}
            </td>
            <td className="border-b border-slate-200 px-2 py-2">
              <a
                href={`mailto:${row.email}`}
                className="text-sky-600 no-underline print:text-sky-700"
              >
                {row.email}
              </a>
            </td>
            <td className="border-b border-slate-200 px-2 py-2 text-slate-800">
              {row.organisation}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** Appendix B p.2 — breach sources (60 records / 25 sources narrative) */
const APPENDIX_B_BREACH_SOURCES = [
  { source: "LinkedIn", count: 3, recent: false },
  { source: "Adobe", count: 2, recent: false },
  { source: "AntiPublic", count: 2, recent: false },
  { source: "Exploit.in", count: 2, recent: false },
  { source: "Collection #1", count: 3, recent: false },
  { source: "Verifications.io", count: 2, recent: false },
  { source: "Canva", count: 2, recent: false },
  { source: "Gravatar", count: 1, recent: false },
  { source: "MyFitnessPal", count: 1, recent: false },
  { source: "Dropbox", count: 2, recent: false },
  { source: "Last.fm", count: 1, recent: false },
  { source: "MyHeritage", count: 2, recent: false },
  { source: "Zynga", count: 1, recent: false },
  { source: "Wattpad", count: 1, recent: false },
  { source: "Nitro PDF", count: 1, recent: false },
  { source: "Dubsmash", count: 1, recent: false },
  { source: "Luxottica", count: 1, recent: false },
  { source: "Cit0day", count: 2, recent: false },
  { source: "COMB+", count: 2, recent: false },
  { source: "Evite", count: 1, recent: false },
  { source: "RedLine Stealer Logs", count: 4, recent: false },
  { source: "Raccoon Stealer", count: 2, recent: false },
  { source: "Under Armour", count: 3, recent: true },
  { source: "Data Troll Stealer Logs", count: 16, recent: true },
  { source: "Odido", count: 2, recent: true },
];

const APPENDIX_B_BREACH_TIMELINE = [
  { year: "2012", incidents: 4, notes: "Historic cluster" },
  { year: "2013", incidents: 2, notes: "Legacy" },
  { year: "2015", incidents: 3, notes: "Legacy" },
  { year: "2016", incidents: 5, notes: "Historic cluster" },
  { year: "2018", incidents: 4, notes: "Validation required" },
  { year: "2019", incidents: 6, notes: "Recent" },
  { year: "2020", incidents: 3, notes: "Historic cluster" },
  { year: "2021", incidents: 7, notes: "Recent" },
  { year: "2022", incidents: 5, notes: "Recent" },
  { year: "2023", incidents: 8, notes: "Priority review" },
  { year: "2024", incidents: 19, notes: "peak", isPeakYear: true },
  { year: "2025", incidents: 5, notes: "Recent" },
];

const APPENDIX_B_EXPOSURE_CATEGORIES = [
  { category: "PII exposures", count: 89, severity: "POOR" },
  { category: "Email exposures", count: 32, severity: "POOR" },
  { category: "Password exposures", count: 5, severity: "POOR" },
  { category: "Username exposures", count: 12, severity: "MEDIUM" },
];

const APPENDIX_B_RISK_SCORE_ROWS = [
  {
    factor: "Critical Risk",
    score: "3.03",
    weight: "30.0%",
    contribution: "0.91",
  },
  {
    factor: "Password Exposure Rate",
    score: "4.12",
    weight: "25.0%",
    contribution: "1.03",
  },
  {
    factor: "Recent Breach Activity",
    score: "3.28",
    weight: "20.0%",
    contribution: "0.66",
  },
  {
    factor: "Password Security Quality",
    score: "2.55",
    weight: "15.0%",
    contribution: "0.38",
  },
  {
    factor: "Breach Source Diversity",
    score: "1.88",
    weight: "10.0%",
    contribution: "0.19",
  },
];

function AppendixBRecentBadge({ recent }) {
  if (recent) {
    return (
      <span className="inline-block min-w-[2.25rem] rounded bg-red-50 px-2 py-0.5 text-center text-[9px] font-semibold uppercase tracking-wide text-red-600">
        YES
      </span>
    );
  }
  return (
    <span className="inline-block min-w-[2.25rem] rounded bg-slate-100 px-2 py-0.5 text-center text-[9px] font-semibold uppercase tracking-wide text-slate-600">
      NO
    </span>
  );
}

function AppendixBSeverityBadge({ severity }) {
  if (severity === "POOR") {
    return (
      <span className="inline-block rounded bg-red-50 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-red-600">
        POOR
      </span>
    );
  }
  return (
    <span className="inline-block rounded bg-amber-100 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-amber-900">
      MEDIUM
    </span>
  );
}

function AppendixBBreachSourcesSplitTables({ rows, startIndex }) {
  return (
    <table className="w-full table-fixed border-collapse text-left text-[11px] leading-snug text-slate-900">
      <thead>
        <tr className="print-preserve-colors bg-slate-50">
          <th className="w-8 border-b border-slate-200 px-2 py-2 text-left text-[10px] font-bold uppercase tracking-wide text-slate-600">
            #
          </th>
          <th className="border-b border-slate-200 px-2 py-2 text-left text-[10px] font-bold uppercase tracking-wide text-slate-600">
            SOURCE
          </th>
          <th className="w-14 border-b border-slate-200 px-2 py-2 text-right text-[10px] font-bold uppercase tracking-wide text-slate-600">
            COUNT
          </th>
          <th className="w-[4.5rem] border-b border-slate-200 px-2 py-2 text-center text-[10px] font-bold uppercase tracking-wide text-slate-600">
            RECENT
          </th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={row.source} className="align-top">
            <td className="border-b border-slate-200 px-2 py-1.5 tabular-nums text-slate-800">
              {startIndex + i + 1}
            </td>
            <td className="border-b border-slate-200 px-2 py-1.5 text-slate-800">
              {row.source}
            </td>
            <td className="border-b border-slate-200 px-2 py-1.5 text-right tabular-nums text-slate-800">
              {row.count}
            </td>
            <td className="border-b border-slate-200 px-2 py-1.5 text-center">
              <AppendixBRecentBadge recent={row.recent} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function AppendixBBreachTimelineTable() {
  return (
    <table className="w-full table-fixed border-collapse text-left text-[11px] leading-snug text-slate-900">
      <thead>
        <tr className="print-preserve-colors bg-slate-50">
          <th className="w-16 border-b border-slate-200 px-2 py-2 text-left text-[10px] font-bold uppercase tracking-wide text-slate-600">
            YEAR
          </th>
          <th className="w-20 border-b border-slate-200 px-2 py-2 text-right text-[10px] font-bold uppercase tracking-wide text-slate-600">
            INCIDENTS
          </th>
          <th className="border-b border-slate-200 px-2 py-2 text-left text-[10px] font-bold uppercase tracking-wide text-slate-600">
            NOTES
          </th>
        </tr>
      </thead>
      <tbody>
        {APPENDIX_B_BREACH_TIMELINE.map((row) => (
          <tr key={row.year} className="align-top">
            <td className="border-b border-slate-200 px-2 py-1.5 font-medium tabular-nums text-slate-900">
              {row.year}
            </td>
            <td className="border-b border-slate-200 px-2 py-1.5 text-right tabular-nums text-slate-800">
              {row.incidents}
            </td>
            <td className="border-b border-slate-200 px-2 py-1.5 text-slate-700">
              {row.isPeakYear ? (
                <span className="inline-block rounded bg-red-50 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-red-600">
                  PEAK YEAR
                </span>
              ) : (
                row.notes
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function AppendixBExposureCategoriesTable() {
  return (
    <table className="w-full table-fixed border-collapse text-left text-[11px] leading-snug text-slate-900">
      <thead>
        <tr className="print-preserve-colors bg-slate-50">
          <th className="border-b border-slate-200 px-2 py-2 text-left text-[10px] font-bold uppercase tracking-wide text-slate-600">
            CATEGORY
          </th>
          <th className="w-16 border-b border-slate-200 px-2 py-2 text-right text-[10px] font-bold uppercase tracking-wide text-slate-600">
            COUNT
          </th>
          <th className="w-24 border-b border-slate-200 px-2 py-2 text-center text-[10px] font-bold uppercase tracking-wide text-slate-600">
            SEVERITY
          </th>
        </tr>
      </thead>
      <tbody>
        {APPENDIX_B_EXPOSURE_CATEGORIES.map((row) => (
          <tr key={row.category} className="align-top">
            <td className="border-b border-slate-200 px-2 py-1.5 text-slate-800">
              {row.category}
            </td>
            <td className="border-b border-slate-200 px-2 py-1.5 text-right tabular-nums text-slate-800">
              {row.count}
            </td>
            <td className="border-b border-slate-200 px-2 py-1.5 text-center">
              <AppendixBSeverityBadge severity={row.severity} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function AppendixBRiskScoreTable() {
  return (
    <table className="w-full table-fixed border-collapse text-left text-[11px] leading-snug text-slate-900">
      <thead>
        <tr className="print-preserve-colors bg-slate-50">
          <th className="border-b border-slate-200 px-2 py-2 text-left text-[10px] font-bold uppercase tracking-wide text-slate-600">
            FACTOR
          </th>
          <th className="w-16 border-b border-slate-200 px-2 py-2 text-right text-[10px] font-bold uppercase tracking-wide text-slate-600">
            SCORE
          </th>
          <th className="w-20 border-b border-slate-200 px-2 py-2 text-right text-[10px] font-bold uppercase tracking-wide text-slate-600">
            WEIGHT
          </th>
          <th className="w-24 border-b border-slate-200 px-2 py-2 text-right text-[10px] font-bold uppercase tracking-wide text-slate-600">
            CONTRIBUTION
          </th>
        </tr>
      </thead>
      <tbody>
        {APPENDIX_B_RISK_SCORE_ROWS.map((row) => (
          <tr key={row.factor} className="align-top">
            <td className="border-b border-slate-200 px-2 py-1.5 text-slate-800">
              {row.factor}
            </td>
            <td className="border-b border-slate-200 px-2 py-1.5 text-right tabular-nums text-slate-800">
              {row.score}
            </td>
            <td className="border-b border-slate-200 px-2 py-1.5 text-right tabular-nums text-slate-800">
              {row.weight}
            </td>
            <td className="border-b border-slate-200 px-2 py-1.5 text-right tabular-nums text-slate-800">
              {row.contribution}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function AppendixBContinuedPage() {
  const breachLeft = APPENDIX_B_BREACH_SOURCES.slice(0, 13);
  const breachRight = APPENDIX_B_BREACH_SOURCES.slice(13, 25);

  return (
    <div className="print-preserve-colors">
      <p className="mt-6 text-[13px] font-bold uppercase tracking-wide text-slate-600">
        B.2 BREACH SOURCES (ALL 25)
      </p>
      <div className="mt-3 grid grid-cols-2 gap-8">
        <AppendixBBreachSourcesSplitTables rows={breachLeft} startIndex={0} />
        <AppendixBBreachSourcesSplitTables rows={breachRight} startIndex={13} />
      </div>

      <div className="mt-8 grid grid-cols-2 gap-8">
        <div className="min-w-0">
          <p className="text-[13px] font-bold uppercase tracking-wide text-slate-600">
            B.3 BREACH TIMELINE
          </p>
          <div className="mt-3">
            <AppendixBBreachTimelineTable />
          </div>
        </div>
        <div className="flex min-w-0 flex-col gap-8">
          <div>
            <p className="text-[13px] font-bold uppercase tracking-wide text-slate-600">
              B.4 EXPOSURE CATEGORIES
            </p>
            <div className="mt-3">
              <AppendixBExposureCategoriesTable />
            </div>
          </div>
          <div>
            <p className="text-[13px] font-bold uppercase tracking-wide text-slate-600">
              B.5 CREDENTIAL RISK SCORE BREAKDOWN
            </p>
            <div className="mt-3">
              <AppendixBRiskScoreTable />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Appendix C — domain intelligence (spoofing & sentiment) */
const APPENDIX_C_SPOOFED_DOMAINS = [
  {
    domain: "westfale.com",
    score: "66",
    level: "MEDIUM",
    technique: "Omission",
    editDist: "1",
    aRecord: "Yes",
    mx: "Yes",
    status: "200",
  },
  {
    domain: "westfallen.com",
    score: "60",
    level: "MEDIUM",
    technique: "Repetition",
    editDist: "1",
    aRecord: "Yes",
    mx: "Yes",
    status: "200",
  },
  {
    domain: "westfalon.com",
    score: "58",
    level: "MEDIUM",
    technique: "Vowel-swap",
    editDist: "1",
    aRecord: "Yes",
    mx: "Yes",
    status: "200",
  },
  {
    domain: "west.falen.com",
    score: "21",
    level: "GOOD",
    technique: "Subdomain",
    editDist: "-",
    aRecord: "Yes",
    mx: "No",
    status: "200",
  },
];

const APPENDIX_C_RISK_INDICATORS = [
  {
    indicator: "Email Capable Domains",
    risk: "MEDIUM",
    value: "2 domains",
    focus: "Prioritise monitoring & takedown",
  },
  {
    indicator: "Active Domains",
    risk: "MEDIUM",
    value: "4 domains",
    focus: "Continuous monitoring",
  },
  {
    indicator: "Registrar Concentration",
    risk: "POOR",
    value: "Single",
    focus: "Coordinate takedown process",
  },
  {
    indicator: "Infrastructure Diversity",
    risk: "GOOD",
    value: "Single host",
    focus: "Track infrastructure reuse",
  },
];

/** C.3 sentiment table — one STATUS badge per row (no rowspan) */
const APPENDIX_C3_SENTIMENT_ROWS = [
  {
    status: "VALIDATED",
    statusTone: "validated",
    level: "CRITICAL",
    title: "Case T-303/02 Westfalen Gassen Nederland BV (EUR-Lex)",
    reason:
      "EU cartel penalty against Westfalen entity. Provides attacker pretext.",
  },
  {
    status: "VALIDATED",
    statusTone: "validated",
    level: "CRITICAL",
    title: "DUH v. Nordrhein-Westfalen (Climate litigation)",
    reason:
      "Climate case in Westfalen's operating region. Energy-transition pretext.",
  },
  {
    status: "VALIDATED",
    statusTone: "validated",
    level: "MEDIUM",
    title: "westfalen.com Reviews (ScamAdviser)",
    reason: "Domain queried for legitimacy. Monitoring indicator.",
  },
  {
    status: "VALIDATED",
    statusTone: "validated",
    level: "INFO",
    title: "Competition Commission, Westfalen case",
    reason: "Historical EU competition case. Public record.",
  },
  {
    status: "VALIDATED",
    statusTone: "validated",
    level: "INFO",
    title: "Westfalen AG, Glassdoor (3.2 rating)",
    reason: "Employee sentiment. Recruitment-themed phishing pretext.",
  },
  {
    status: "EXCLUDED",
    statusTone: "excluded",
    level: "CRITICAL",
    title: "Fraud By Company Based In North Rhine Westphalia",
    reason: "Refers to NRW region, not Westfalen AG. Generic fraud post.",
  },
  {
    status: "EXCLUDED",
    statusTone: "excluded",
    level: "CRITICAL",
    title: "Caution with door-to-door sales for cable connection",
    reason:
      "NRW police warning about cable TV scam. No relation to Westfalen AG.",
  },
  {
    status: "EXCLUDED",
    statusTone: "excluded",
    level: "CRITICAL",
    title: "Telegram interview scam",
    reason: "Generic scam post. No relation to target.",
  },
];

const APPENDIX_C_FOOTER_NOTE =
  "+ 22 ADDITIONAL EXCLUDED RECORDS: HORSE BREED (R/HORSES, R/EQUESTRIAN), BATTLESHIP (WAR THUNDER), HOTELS (WESTFALENHOF, HOTEL WESTFALENHAUS), APARTMENTS (DOVER DE), REGIONAL STEREOTYPES, HERALDRY, WESTFALIA EU REVIEWS, YELP/COLOGNE LISTING, WESTFALEN HOF RESTAURANT, GERMAN CITIZENSHIP DISCUSSION.";

function AppendixCTableWrap({ children }) {
  return (
    <div className="overflow-hidden rounded-lg border border-slate-200 print-preserve-colors">
      {children}
    </div>
  );
}

/** Appendix C severity / risk pills — no brackets, full pill, palette matched to report UI */
function AppendixCPillBadge({ tone, label }) {
  const map = {
    MEDIUM: "bg-amber-50 text-amber-950",
    GOOD: "bg-emerald-50 text-emerald-950",
    POOR: "bg-rose-50 text-rose-950",
    CRITICAL: "bg-fuchsia-50 text-fuchsia-900",
    INFO: "bg-slate-200/90 text-slate-800",
  };
  const text = typeof label === "string" ? label.toUpperCase() : label;
  return (
    <span
      className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${map[tone] ?? map.INFO}`}
    >
      {text}
    </span>
  );
}

function AppendixCSpoofedDomainTable() {
  return (
    <AppendixCTableWrap>
      <table className="w-full border-collapse text-left text-[11px] leading-snug text-slate-900">
        <thead>
          <tr className="bg-slate-50">
            <th className="border-b border-slate-200 px-2 py-2 text-left text-[10px] font-bold uppercase tracking-wide text-slate-600">
              DOMAIN
            </th>
            <th className="w-12 border-b border-slate-200 px-2 py-2 text-left text-[10px] font-bold uppercase tracking-wide text-slate-600">
              SCORE
            </th>
            <th className="w-[5.5rem] border-b border-slate-200 px-2 py-2 text-center text-[10px] font-bold uppercase tracking-wide text-slate-600">
              LEVEL
            </th>
            <th className="w-24 border-b border-slate-200 px-2 py-2 text-left text-[10px] font-bold uppercase tracking-wide text-slate-600">
              TECHNIQUE
            </th>
            <th className="w-16 border-b border-slate-200 px-2 py-2 text-left text-[10px] font-bold uppercase tracking-wide text-slate-600">
              EDIT DIST.
            </th>
            <th className="w-16 border-b border-slate-200 px-2 py-2 text-center text-[10px] font-bold uppercase tracking-wide text-slate-600">
              A RECORD
            </th>
            <th className="w-12 border-b border-slate-200 px-2 py-2 text-center text-[10px] font-bold uppercase tracking-wide text-slate-600">
              MX
            </th>
            <th className="w-12 border-b border-slate-200 px-2 py-2 text-center text-[10px] font-bold uppercase tracking-wide text-slate-600">
              STATUS
            </th>
          </tr>
        </thead>
        <tbody>
          {APPENDIX_C_SPOOFED_DOMAINS.map((row) => (
            <tr key={row.domain} className="align-top">
              <td className="border-b border-slate-200 px-2 py-2 font-medium text-slate-900">
                {row.domain}
              </td>
              <td className="border-b border-slate-200 px-2 py-2 tabular-nums text-slate-800">
                {row.score}
              </td>
              <td className="border-b border-slate-200 px-2 py-2 text-center">
                <AppendixCPillBadge tone={row.level} label={row.level} />
              </td>
              <td className="border-b border-slate-200 px-2 py-2 text-slate-800">
                {row.technique}
              </td>
              <td className="border-b border-slate-200 px-2 py-2 tabular-nums text-slate-800">
                {row.editDist}
              </td>
              <td className="border-b border-slate-200 px-2 py-2 text-center text-slate-800">
                {row.aRecord}
              </td>
              <td className="border-b border-slate-200 px-2 py-2 text-center text-slate-800">
                {row.mx}
              </td>
              <td className="border-b border-slate-200 px-2 py-2 text-center tabular-nums text-slate-800">
                {row.status}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </AppendixCTableWrap>
  );
}

function AppendixCDomainRiskTable() {
  return (
    <AppendixCTableWrap>
      <table className="w-full border-collapse text-left text-[11px] leading-snug text-slate-900">
        <thead>
          <tr className="bg-slate-50">
            <th className="border-b border-slate-200 px-2 py-2 text-left text-[10px] font-bold uppercase tracking-wide text-slate-600">
              INDICATOR
            </th>
            <th className="w-[5.5rem] border-b border-slate-200 px-2 py-2 text-center text-[10px] font-bold uppercase tracking-wide text-slate-600">
              RISK
            </th>
            <th className="w-28 border-b border-slate-200 px-2 py-2 text-left text-[10px] font-bold uppercase tracking-wide text-slate-600">
              VALUE
            </th>
            <th className="border-b border-slate-200 px-2 py-2 text-left text-[10px] font-bold uppercase tracking-wide text-slate-600">
              FOCUS
            </th>
          </tr>
        </thead>
        <tbody>
          {APPENDIX_C_RISK_INDICATORS.map((row) => (
            <tr key={row.indicator} className="align-top">
              <td className="border-b border-slate-200 px-2 py-2 text-slate-900">
                {row.indicator}
              </td>
              <td className="border-b border-slate-200 px-2 py-2 text-center">
                <AppendixCPillBadge tone={row.risk} label={row.risk} />
              </td>
              <td className="border-b border-slate-200 px-2 py-2 text-slate-800">
                {row.value}
              </td>
              <td className="border-b border-slate-200 px-2 py-2 text-slate-800">
                {row.focus}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </AppendixCTableWrap>
  );
}

function AppendixCStatusPill({ tone, children }) {
  const cls =
    tone === "validated"
      ? "bg-emerald-50 text-emerald-950"
      : "bg-rose-50 text-rose-950";
  return (
    <span
      className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${cls}`}
    >
      {children}
    </span>
  );
}

function AppendixCSentimentMergedTable() {
  return (
    <div className="rounded-lg border border-slate-200 print-preserve-colors">
      <table className="w-full border-collapse text-left text-[11px] leading-snug text-slate-900">
        <thead>
          <tr className="bg-slate-50">
            <th className="w-[6.5rem] border-b border-slate-200 px-2 py-2 text-center text-[10px] font-bold uppercase tracking-wide text-slate-600">
              STATUS
            </th>
            <th className="w-[5.5rem] border-b border-slate-200 px-2 py-2 text-center text-[10px] font-bold uppercase tracking-wide text-slate-600">
              LEVEL
            </th>
            <th className="min-w-[11rem] border-b border-slate-200 px-2 py-2 text-left text-[10px] font-bold uppercase tracking-wide text-slate-600">
              TITLE
            </th>
            <th className="border-b border-slate-200 px-2 py-2 text-left text-[10px] font-bold uppercase tracking-wide text-slate-600">
              REASON
            </th>
          </tr>
        </thead>
        <tbody>
          {APPENDIX_C3_SENTIMENT_ROWS.map((row, idx) => (
            <tr key={`c3-${idx}`} className="align-top">
              <td className="print-preserve-colors border-b border-slate-200 bg-white px-2 py-2 text-center align-middle">
                <AppendixCStatusPill tone={row.statusTone}>
                  {row.status}
                </AppendixCStatusPill>
              </td>
              <td className="border-b border-slate-200 px-2 py-2 text-center align-middle">
                <AppendixCPillBadge tone={row.level} label={row.level} />
              </td>
              <td className="border-b border-slate-200 px-2 py-2 font-normal text-slate-900">
                {row.title}
              </td>
              <td className="border-b border-slate-200 px-2 py-2 font-normal text-slate-700">
                {row.reason}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Appendix D — infrastructure evidence (static figures per report shell) */
const APPENDIX_D_RISK_SCORE_ROWS = [
  {
    factor: "Attack Surface",
    score: "42.20",
    weight: "23.0%",
    contribution: "9.71",
  },
  {
    factor: "Service Exposure",
    score: "33.06",
    weight: "18.0%",
    contribution: "5.95",
  },
  {
    factor: "Website Reputation",
    score: "5.00",
    weight: "18.0%",
    contribution: "0.90",
  },
  {
    factor: "Infrastructure Diversity",
    score: "17.12",
    weight: "10.0%",
    contribution: "1.71",
  },
  {
    factor: "Geographic Spread",
    score: "15.05",
    weight: "10.0%",
    contribution: "1.51",
  },
  {
    factor: "Subdomain Risk",
    score: "7.05",
    weight: "11.0%",
    contribution: "0.78",
  },
  {
    factor: "DNS Audit",
    score: "40.00",
    weight: "10.0%",
    contribution: "4.00",
  },
];

const APPENDIX_D_GEO_ROWS = [
  { country: "Germany", count: 19 },
  { country: "Unknown", count: 17 },
  { country: "United States", count: 5 },
  { country: "Netherlands", count: 2 },
];

const APPENDIX_D_HOSTING_ROWS = [
  { provider: "Amazon", count: 17, share: "89.47%", shareHighlight: true },
  { provider: "Azure", count: 2, share: "10.53%", shareHighlight: false },
];

const APPENDIX_D_REPUTATION_ROWS = [
  { metric: "Malicious", value: "0", pill: true },
  { metric: "Suspicious", value: "0", pill: true },
  { metric: "Undetected", value: "34", pill: false },
  { metric: "Harmless", value: "57", pill: false },
  { metric: "Timeout", value: "0", pill: false },
];

const APPENDIX_D_CATEGORY_ROWS = [
  { category: "Other", count: 146 },
  { category: "APIs", count: 3 },
  { category: "Admin / Portals", count: 2 },
];

const appendixDColors = {
  text: "#333333",
  muted: "#777777",
  highlight: "#5BC0DE",
  warnRed: "#D9534F",
  rowLine: "#EEEEEE",
  pillGreenBg: "#DFF0D8",
  pillGreenText: "#3C763D",
};

function AppendixDTableFrame({ children }) {
  return (
    <div className="overflow-hidden rounded-lg border border-[#EEEEEE] print-preserve-colors">
      {children}
    </div>
  );
}

function AppendixDGreenCountPill({ children }) {
  return (
    <span
      className="inline-block min-w-[1.75rem] rounded-md px-2 py-0.5 text-center text-[11px] font-semibold"
      style={{
        backgroundColor: appendixDColors.pillGreenBg,
        color: appendixDColors.pillGreenText,
      }}
    >
      {children}
    </span>
  );
}

function AppendixDRiskScoreBreakdownTable() {
  return (
    <AppendixDTableFrame>
      <table className="w-full border-collapse text-left text-[11px] leading-snug">
        <thead>
          <tr className="bg-slate-50">
            <th
              className="border-b px-2 py-2 text-left text-[10px] font-bold uppercase tracking-wide"
              style={{
                color: appendixDColors.muted,
                borderColor: appendixDColors.rowLine,
              }}
            >
              FACTOR
            </th>
            <th
              className="w-20 border-b px-2 py-2 text-right text-[10px] font-bold uppercase tracking-wide"
              style={{
                color: appendixDColors.muted,
                borderColor: appendixDColors.rowLine,
              }}
            >
              SCORE
            </th>
            <th
              className="w-20 border-b px-2 py-2 text-right text-[10px] font-bold uppercase tracking-wide"
              style={{
                color: appendixDColors.muted,
                borderColor: appendixDColors.rowLine,
              }}
            >
              WEIGHT
            </th>
            <th
              className="w-24 border-b px-2 py-2 text-right text-[10px] font-bold uppercase tracking-wide"
              style={{
                color: appendixDColors.muted,
                borderColor: appendixDColors.rowLine,
              }}
            >
              CONTRIBUTION
            </th>
          </tr>
        </thead>
        <tbody>
          {APPENDIX_D_RISK_SCORE_ROWS.map((row, idx) => (
            <tr
              key={row.factor}
              className={idx % 2 === 1 ? "bg-slate-50/60" : "bg-white"}
            >
              <td
                className="border-b px-2 py-2 font-normal"
                style={{
                  color: appendixDColors.text,
                  borderColor: appendixDColors.rowLine,
                }}
              >
                {row.factor}
              </td>
              <td
                className="border-b px-2 py-2 text-right tabular-nums font-normal"
                style={{
                  color: appendixDColors.text,
                  borderColor: appendixDColors.rowLine,
                }}
              >
                {row.score}
              </td>
              <td
                className="border-b px-2 py-2 text-right tabular-nums font-normal"
                style={{
                  color: appendixDColors.text,
                  borderColor: appendixDColors.rowLine,
                }}
              >
                {row.weight}
              </td>
              <td
                className="border-b px-2 py-2 text-right tabular-nums font-normal"
                style={{
                  color: appendixDColors.text,
                  borderColor: appendixDColors.rowLine,
                }}
              >
                {row.contribution}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </AppendixDTableFrame>
  );
}

function AppendixDGeoDistributionTable() {
  return (
    <AppendixDTableFrame>
      <table className="w-full border-collapse text-left text-[11px] leading-snug">
        <thead>
          <tr className="bg-slate-50">
            <th
              className="border-b px-2 py-2 text-left text-[10px] font-bold uppercase tracking-wide"
              style={{
                color: appendixDColors.muted,
                borderColor: appendixDColors.rowLine,
              }}
            >
              COUNTRY
            </th>
            <th
              className="w-16 border-b px-2 py-2 text-right text-[10px] font-bold uppercase tracking-wide"
              style={{
                color: appendixDColors.muted,
                borderColor: appendixDColors.rowLine,
              }}
            >
              COUNT
            </th>
          </tr>
        </thead>
        <tbody>
          {APPENDIX_D_GEO_ROWS.map((row) => (
            <tr key={row.country} className="bg-white">
              <td
                className="border-b px-2 py-2 font-normal"
                style={{
                  color: appendixDColors.text,
                  borderColor: appendixDColors.rowLine,
                }}
              >
                {row.country}
              </td>
              <td
                className="border-b px-2 py-2 text-right tabular-nums font-normal"
                style={{
                  color: appendixDColors.text,
                  borderColor: appendixDColors.rowLine,
                }}
              >
                {row.count}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </AppendixDTableFrame>
  );
}

function AppendixDHostingProvidersTable() {
  return (
    <AppendixDTableFrame>
      <table className="w-full border-collapse text-left text-[11px] leading-snug">
        <thead>
          <tr className="bg-slate-50">
            <th
              className="border-b px-2 py-2 text-left text-[10px] font-bold uppercase tracking-wide"
              style={{
                color: appendixDColors.muted,
                borderColor: appendixDColors.rowLine,
              }}
            >
              PROVIDER
            </th>
            <th
              className="w-14 border-b px-2 py-2 text-right text-[10px] font-bold uppercase tracking-wide"
              style={{
                color: appendixDColors.muted,
                borderColor: appendixDColors.rowLine,
              }}
            >
              COUNT
            </th>
            <th
              className="w-20 border-b px-2 py-2 text-right text-[10px] font-bold uppercase tracking-wide"
              style={{
                color: appendixDColors.muted,
                borderColor: appendixDColors.rowLine,
              }}
            >
              SHARE
            </th>
          </tr>
        </thead>
        <tbody>
          {APPENDIX_D_HOSTING_ROWS.map((row) => (
            <tr key={row.provider} className="bg-white">
              <td
                className="border-b px-2 py-2 font-normal"
                style={{
                  color: appendixDColors.text,
                  borderColor: appendixDColors.rowLine,
                }}
              >
                {row.provider}
              </td>
              <td
                className="border-b px-2 py-2 text-right tabular-nums font-normal"
                style={{
                  color: appendixDColors.text,
                  borderColor: appendixDColors.rowLine,
                }}
              >
                {row.count}
              </td>
              <td
                className="border-b px-2 py-2 text-right tabular-nums"
                style={{ borderColor: appendixDColors.rowLine }}
              >
                <span
                  className={row.shareHighlight ? "font-bold" : "font-normal"}
                  style={{
                    color: row.shareHighlight
                      ? appendixDColors.warnRed
                      : appendixDColors.text,
                  }}
                >
                  {row.share}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </AppendixDTableFrame>
  );
}

function AppendixDWebsiteReputationTable() {
  return (
    <AppendixDTableFrame>
      <table className="w-full border-collapse text-left text-[11px] leading-snug">
        <thead>
          <tr className="bg-slate-50">
            <th
              className="border-b px-2 py-2 text-left text-[10px] font-bold uppercase tracking-wide"
              style={{
                color: appendixDColors.muted,
                borderColor: appendixDColors.rowLine,
              }}
            >
              METRIC
            </th>
            <th
              className="w-24 border-b px-2 py-2 text-right text-[10px] font-bold uppercase tracking-wide"
              style={{
                color: appendixDColors.muted,
                borderColor: appendixDColors.rowLine,
              }}
            >
              VALUE
            </th>
          </tr>
        </thead>
        <tbody>
          {APPENDIX_D_REPUTATION_ROWS.map((row) => (
            <tr key={row.metric} className="bg-white">
              <td
                className="border-b px-2 py-2 font-normal"
                style={{
                  color: appendixDColors.text,
                  borderColor: appendixDColors.rowLine,
                }}
              >
                {row.metric}
              </td>
              <td
                className={`border-b px-2 py-2 ${row.pill ? "text-center" : "text-right tabular-nums"} font-normal`}
                style={{
                  color: appendixDColors.text,
                  borderColor: appendixDColors.rowLine,
                }}
              >
                {row.pill ? (
                  <AppendixDGreenCountPill>{row.value}</AppendixDGreenCountPill>
                ) : (
                  row.value
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </AppendixDTableFrame>
  );
}

function AppendixDSubdomainCategoriesTable() {
  return (
    <AppendixDTableFrame>
      <table className="w-full border-collapse text-left text-[11px] leading-snug">
        <thead>
          <tr className="bg-slate-50">
            <th
              className="border-b px-2 py-2 text-left text-[10px] font-bold uppercase tracking-wide"
              style={{
                color: appendixDColors.muted,
                borderColor: appendixDColors.rowLine,
              }}
            >
              CATEGORY
            </th>
            <th
              className="w-16 border-b px-2 py-2 text-right text-[10px] font-bold uppercase tracking-wide"
              style={{
                color: appendixDColors.muted,
                borderColor: appendixDColors.rowLine,
              }}
            >
              COUNT
            </th>
          </tr>
        </thead>
        <tbody>
          {APPENDIX_D_CATEGORY_ROWS.map((row) => (
            <tr key={row.category} className="bg-white">
              <td
                className="border-b px-2 py-2 font-normal"
                style={{
                  color: appendixDColors.text,
                  borderColor: appendixDColors.rowLine,
                }}
              >
                {row.category}
              </td>
              <td
                className="border-b px-2 py-2 text-right tabular-nums font-normal"
                style={{
                  color: appendixDColors.text,
                  borderColor: appendixDColors.rowLine,
                }}
              >
                {row.count}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </AppendixDTableFrame>
  );
}

function AppendixDSubdomainRegisterPreview() {
  return (
    <div
      className="rounded-lg border border-[#E5E7EB] px-4 py-4"
      style={{ backgroundColor: "#F5F5F5" }}
    >
      <p
        className="text-[10px] font-semibold uppercase tracking-wide text-slate-500"
        style={{ color: appendixDColors.muted }}
      >
        <span className="mr-1" aria-hidden>
          •
        </span>
        D.6 complete subdomain register (preview)
      </p>
      <p
        className="mt-3 text-[11px] font-normal leading-relaxed"
        style={{ color: appendixDColors.text }}
      >
        All 151 subdomains discovered for westfalen.com. Registrar{" "}
        <span style={{ color: appendixDColors.highlight }}>
          COREhub, S.R.L.
        </span>{" "}
        Domain created{" "}
        <span style={{ color: appendixDColors.highlight }}>1996-10-17</span>,
        expires{" "}
        <span style={{ color: appendixDColors.highlight }}>2027-10-16</span>.
        All assessed at Low individual risk; aggregate risk arises from breadth
        and presence of staging/test subdomains. Full table on pages 16–18.
      </p>
    </div>
  );
}

/** Appendix 2.6 — complete subdomain register (151 rows, 3 pages) */
const appendix26Colors = {
  meta: "#99AABB",
  text: "#333333",
  link: "#44AAEE",
  ok: "#228822",
  forbidden: "#CC3333",
  notFound: "#CC3333",
  muted: "#777777",
  rowLine: "#EEEEEE",
};

const SUBDOMAIN_REGISTER_OVERRIDES = {
  1: {
    subdomain: "supb2b-1.ms.westfalen.com",
    ip: null,
    status: "Unreachable",
  },
  2: {
    subdomain: "devs.westfalen.com",
    ip: "46.183.4.5.131",
    status: "Unreachable",
  },
  7: {
    subdomain: "bcanal.westfalen.com",
    ip: "5.104.135.197",
    status: "200 OK",
  },
  37: {
    subdomain: "image.email.westfalen.com",
    ip: "13.33.88.58",
    status: "403 Forbidden",
  },
  50: {
    subdomain: "www.charge.westfalen.com",
    ip: "14.250.11.42",
    status: "200 OK",
  },
  51: {
    subdomain: "intrusion.westfalen.com",
    ip: null,
    status: "Unreachable",
  },
  55: {
    subdomain: "shop.westfalen.com",
    ip: "5.7 / 53.115.215",
    status: "200 OK",
  },
  58: {
    subdomain: "charge.westfalen.com",
    ip: "34.250.11.42",
    status: "404 Not Found",
  },
  71: {
    subdomain: "autodiscover.westfalen.com",
    ip: "63.33.10.120",
    status: "200 OK",
  },
  98: {
    subdomain: "ms.westfalen.com",
    ip: "5.77.85.108",
    status: "404 Not Found",
  },
  100: {
    subdomain: "westfalen.com.westfalen.com",
    ip: null,
    status: "Unreachable",
  },
};

function appendix26DefaultRow(num) {
  const tags = [
    "portal",
    "mail",
    "api",
    "vpn",
    "cms",
    "web",
    "app",
    "stage",
    "test",
    "uat",
    "shop",
    "crm",
    "erp",
    "sap",
    "intranet",
    "ssl",
    "gw",
    "fe",
    "be",
    "lb",
    "cache",
    "node",
    "svc",
    "edge",
    "db",
    "ns",
    "mx",
    "smtp",
    "imap",
    "ftp",
    "auth",
    "sso",
    "idp",
    "ldap",
    "old",
    "new",
    "demo",
    "lab",
    "train",
    "doc",
    "cdn",
    "static",
    "assets",
    "img",
    "video",
    "blog",
    "wiki",
    "git",
    "ci",
    "cd",
    "monitor",
    "log",
    "sec",
    "soc",
    "backup",
    "dr",
    "mirror",
    "alpha",
    "beta",
    "sandbox",
    "public",
    "private",
    "guest",
    "partner",
    "b2b",
    "b2c",
    "gas",
    "energy",
  ];
  const tag = tags[(num - 1) % tags.length];
  const seq = Math.floor((num - 1) / tags.length);
  const subdomain =
    seq > 0 ? `${tag}-${seq}.westfalen.com` : `${tag}.westfalen.com`;
  const hasIp = num % 3 !== 0;
  const ip = hasIp
    ? `${1 + (num % 223)}.${(num * 3) % 256}.${(num * 7) % 256}.${(num * 11) % 256}`
    : null;
  let status = "Unreachable";
  if (hasIp) {
    if (num % 11 === 0) status = "403 Forbidden";
    else if (num % 7 === 0) status = "404 Not Found";
    else status = "200 OK";
  }
  return { subdomain, ip, status };
}

function buildAppendix26SubdomainRows() {
  const rows = [];
  for (let n = 1; n <= 151; n += 1) {
    const o = SUBDOMAIN_REGISTER_OVERRIDES[n];
    if (o) {
      rows.push({ num: n, ...o });
    } else {
      const d = appendix26DefaultRow(n);
      rows.push({ num: n, ...d });
    }
  }
  return rows;
}

const APPENDIX_26_ALL_ROWS = buildAppendix26SubdomainRows();

function appendix26FirstIpv4(s) {
  if (!s || s === "-") return null;
  const str = String(s);
  const re = /\b\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}\b/g;
  let best = null;
  let m;
  while ((m = re.exec(str)) !== null) {
    const parts = m[0].split(".").map(Number);
    if (parts.length === 4 && parts.every((p) => p <= 255)) {
      if (!best || m[0].length >= best.length) best = m[0];
    }
  }
  return best;
}

function Appendix26IpLinkIcon() {
  return (
    <svg
      className="ml-0.5 inline-block h-3 w-3 shrink-0 align-middle"
      viewBox="0 0 12 12"
      aria-hidden
      style={{ color: appendix26Colors.link }}
    >
      <path
        fill="currentColor"
        d="M10 1H6v1h2.3L4.5 5.3l.7.7L9 2.2V4h1V1zM2 3v7h7V6H8v3H3V4h3V3H2z"
      />
    </svg>
  );
}

function Appendix26IpCell({ ip }) {
  if (ip == null || ip === "" || ip === "-") {
    return (
      <span className="font-normal" style={{ color: appendix26Colors.muted }}>
        -
      </span>
    );
  }
  const target = appendix26FirstIpv4(ip);
  const href = target ? `https://ipinfo.io/${encodeURIComponent(target)}` : "#";
  return (
    <span className="inline-flex items-center gap-0.5">
      <a
        href={href}
        className="font-normal no-underline hover:underline"
        style={{ color: appendix26Colors.link }}
        target="_blank"
        rel="noopener noreferrer"
      >
        {ip}
      </a>
      <Appendix26IpLinkIcon />
    </span>
  );
}

function Appendix26StatusCell({ status }) {
  let color = appendix26Colors.muted;
  if (status === "200 OK") color = appendix26Colors.ok;
  else if (status === "403 Forbidden") color = appendix26Colors.forbidden;
  else if (status === "404 Not Found") color = appendix26Colors.notFound;
  return (
    <span className="font-normal" style={{ color }}>
      {status}
    </span>
  );
}

function Appendix26SubdomainRegisterPage({ page }) {
  const totalPages = 3;
  const ranges = [
    [0, 50],
    [50, 100],
    [100, 151],
  ];
  const rangeLabels = ["001 -> 050", "051 -> 100", "101 -> 151"];
  const subtitleSpans = [
    [1, 50],
    [51, 100],
    [101, 151],
  ];
  const [a, b] = ranges[page - 1];
  const [sStart, sEnd] = subtitleSpans[page - 1];
  const slice = APPENDIX_26_ALL_ROWS.slice(a, b);

  return (
    <section
      className="break-after-page bg-white pl-6 pr-8 pb-10 pt-8 text-left font-sans"
      aria-label={`Appendix 2.6 subdomain register page ${page} of ${totalPages}`}
    >
      <div className="flex items-start justify-between gap-4">
        <p
          className="text-[11px] font-semibold uppercase tracking-[0.12em]"
          style={{ color: appendix26Colors.meta }}
        >
          APPENDIX 2.6
        </p>
        <p
          className="shrink-0 text-[11px] font-normal tabular-nums"
          style={{ color: appendix26Colors.meta }}
        >
          {rangeLabels[page - 1]}
        </p>
      </div>
      <h2
        className="mt-2 max-w-[56rem] font-sans text-[1.625rem] font-bold leading-tight tracking-tight"
        style={{ color: appendix26Colors.text }}
      >
        Complete Subdomain Register - {page} of {totalPages}
      </h2>
      <p
        className="mt-2 max-w-[52rem] text-sm font-normal leading-snug"
        style={{ color: appendix26Colors.muted }}
      >
        Subdomains {sStart}-{sEnd} of 151. Cross-reference column for stage/test
        environments and exposed portals.
      </p>
      <hr
        className="mt-4 border-0 border-t"
        style={{ borderColor: appendix26Colors.rowLine }}
      />

      <div className="mt-6 overflow-x-auto">
        <table
          className="w-full min-w-[36rem] border-collapse text-left text-[11px] leading-snug"
          style={{ color: appendix26Colors.text }}
        >
          <thead>
            <tr style={{ backgroundColor: "#F5F5F5" }}>
              <th
                className="w-10 border-b px-2 py-2 text-left text-[10px] font-bold uppercase tracking-wide"
                style={{
                  color: appendix26Colors.muted,
                  borderColor: appendix26Colors.rowLine,
                }}
              >
                #
              </th>
              <th
                className="border-b px-2 py-2 text-left text-[10px] font-bold uppercase tracking-wide"
                style={{
                  color: appendix26Colors.muted,
                  borderColor: appendix26Colors.rowLine,
                }}
              >
                SUBDOMAIN
              </th>
              <th
                className="min-w-[10rem] border-b px-2 py-2 text-left text-[10px] font-bold uppercase tracking-wide"
                style={{
                  color: appendix26Colors.muted,
                  borderColor: appendix26Colors.rowLine,
                }}
              >
                IP
              </th>
              <th
                className="w-32 border-b px-2 py-2 text-right text-[10px] font-bold uppercase tracking-wide"
                style={{
                  color: appendix26Colors.muted,
                  borderColor: appendix26Colors.rowLine,
                }}
              >
                STATUS
              </th>
            </tr>
          </thead>
          <tbody>
            {slice.map((row) => (
              <tr key={row.num}>
                <td
                  className="border-b px-2 py-2.5 tabular-nums font-normal"
                  style={{
                    color: appendix26Colors.muted,
                    borderColor: appendix26Colors.rowLine,
                  }}
                >
                  {row.num}
                </td>
                <td
                  className="border-b px-2 py-2.5 font-normal"
                  style={{
                    color: appendix26Colors.text,
                    borderColor: appendix26Colors.rowLine,
                  }}
                >
                  {row.subdomain}
                </td>
                <td
                  className="border-b px-2 py-2.5 font-normal"
                  style={{ borderColor: appendix26Colors.rowLine }}
                >
                  <Appendix26IpCell ip={row.ip} />
                </td>
                <td
                  className="border-b px-2 py-2.5 text-right"
                  style={{ borderColor: appendix26Colors.rowLine }}
                >
                  <Appendix26StatusCell status={row.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

/** Appendix E — DNS security audit (46 checks, Grade C) */
const appendixEBorder = "#E0E0E0";
const appendixEText = "#334155";
const appendixETextMuted = "#64748B";
const appendixETextSub = "#475569";

const APPENDIX_E_SCORECARD_ROWS = [
  { section: "Zone Transfer", pass: 4, fail: 0, warn: 0, info: 0, total: 4 },
  {
    section: "Nameserver Security",
    pass: 4,
    fail: 1,
    warn: 1,
    info: 1,
    total: 7,
  },
  { section: "DNSSEC", pass: 0, fail: 3, warn: 1, info: 0, total: 4 },
  { section: "SPF", pass: 4, fail: 0, warn: 1, info: 0, total: 5 },
  { section: "DMARC", pass: 3, fail: 1, warn: 1, info: 0, total: 5 },
  { section: "DKIM", pass: 0, fail: 1, warn: 0, info: 0, total: 1 },
  {
    section: "Advanced Email Security",
    pass: 2,
    fail: 1,
    warn: 1,
    info: 1,
    total: 5,
  },
  {
    section: "Certificate & Web DNS",
    pass: 0,
    fail: 1,
    warn: 0,
    info: 3,
    total: 4,
  },
  {
    section: "Infrastructure Exposure",
    pass: 3,
    fail: 0,
    warn: 2,
    info: 1,
    total: 6,
  },
  {
    section: "Blacklist / Reputation",
    pass: 2,
    fail: 0,
    warn: 0,
    info: 0,
    total: 2,
  },
  {
    section: "Compliance & Governance",
    pass: 2,
    fail: 0,
    warn: 1,
    info: 0,
    total: 3,
  },
];

function AppendixENumericCell({ value, kind }) {
  const isZero = value === 0;
  const base =
    "border-b px-2 py-2.5 text-center text-[11px] tabular-nums leading-snug";
  if (isZero) {
    return (
      <td
        className={`${base} font-normal text-slate-400`}
        style={{ borderColor: appendixEBorder }}
      >
        {value}
      </td>
    );
  }
  const color =
    kind === "pass"
      ? "#15803d"
      : kind === "fail"
        ? "#dc2626"
        : kind === "warn"
          ? "#d97706"
          : "#0369a1";
  return (
    <td
      className={`${base} font-semibold`}
      style={{ color, borderColor: appendixEBorder }}
    >
      {value}
    </td>
  );
}

function AppendixEDnsScorecardTable() {
  return (
    <div
      className="overflow-hidden rounded-lg border print-preserve-colors"
      style={{ borderColor: appendixEBorder }}
    >
      <table className="w-full border-collapse text-left text-[11px] leading-snug">
        <thead>
          <tr style={{ backgroundColor: "#F5F5F5" }}>
            <th
              className="border-b px-3 py-2.5 text-left text-[10px] font-bold uppercase tracking-wide"
              style={{ color: appendixETextSub, borderColor: appendixEBorder }}
            >
              SECTION
            </th>
            <th
              className="w-14 border-b px-2 py-2.5 text-center text-[10px] font-bold uppercase tracking-wide"
              style={{ color: appendixETextSub, borderColor: appendixEBorder }}
            >
              PASS
            </th>
            <th
              className="w-14 border-b px-2 py-2.5 text-center text-[10px] font-bold uppercase tracking-wide"
              style={{ color: appendixETextSub, borderColor: appendixEBorder }}
            >
              FAIL
            </th>
            <th
              className="w-14 border-b px-2 py-2.5 text-center text-[10px] font-bold uppercase tracking-wide"
              style={{ color: appendixETextSub, borderColor: appendixEBorder }}
            >
              WARN
            </th>
            <th
              className="w-14 border-b px-2 py-2.5 text-center text-[10px] font-bold uppercase tracking-wide"
              style={{ color: appendixETextSub, borderColor: appendixEBorder }}
            >
              INFO
            </th>
            <th
              className="w-14 border-b px-2 py-2.5 text-center text-[10px] font-bold uppercase tracking-wide"
              style={{ color: appendixETextSub, borderColor: appendixEBorder }}
            >
              TOTAL
            </th>
          </tr>
        </thead>
        <tbody>
          {APPENDIX_E_SCORECARD_ROWS.map((row) => (
            <tr key={row.section}>
              <td
                className="border-b px-3 py-2.5 font-normal"
                style={{
                  color: appendixEText,
                  borderColor: appendixEBorder,
                }}
              >
                {row.section}
              </td>
              <AppendixENumericCell value={row.pass} kind="pass" />
              <AppendixENumericCell value={row.fail} kind="fail" />
              <AppendixENumericCell value={row.warn} kind="warn" />
              <AppendixENumericCell value={row.info} kind="info" />
              <td
                className="border-b px-2 py-2.5 text-center text-[11px] font-normal tabular-nums text-slate-700"
                style={{ borderColor: appendixEBorder }}
              >
                {row.total}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function AppendixEDnsStatusSummaryBar() {
  const segments = [
    { label: "PASS", value: 24, bg: "#ECFDF5", num: "#14532d", sub: "#166534" },
    { label: "FAIL", value: 8, bg: "#FEF2F2", num: "#991b1b", sub: "#b91c1c" },
    { label: "WARN", value: 8, bg: "#FFFBEB", num: "#92400e", sub: "#a16207" },
    { label: "INFO", value: 6, bg: "#F1F5F9", num: "#334155", sub: "#475569" },
  ];
  return (
    <div
      className="mt-8 grid grid-cols-4 overflow-hidden rounded-lg border print-preserve-colors"
      style={{ borderColor: appendixEBorder }}
    >
      {segments.map((seg, i) => (
        <div
          key={seg.label}
          className="flex flex-col items-center justify-center px-2 py-5 text-center"
          style={{
            backgroundColor: seg.bg,
            borderRight:
              i < segments.length - 1
                ? `1px solid ${appendixEBorder}`
                : undefined,
          }}
        >
          <span
            className="text-[1.65rem] font-bold leading-none tabular-nums"
            style={{ color: seg.num }}
          >
            {seg.value}
          </span>
          <span
            className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.08em]"
            style={{ color: seg.sub }}
          >
            {seg.label}
          </span>
        </div>
      ))}
    </div>
  );
}

function AppendixEDnsAuditSummaryBox() {
  return (
    <div
      className="mt-8 rounded-lg border px-4 py-4"
      style={{
        borderColor: appendixEBorder,
        backgroundColor: "#F5F5F5",
      }}
    >
      <p
        className="text-[10px] font-semibold uppercase tracking-wide"
        style={{ color: appendixETextMuted }}
      >
        <span className="mr-1" aria-hidden>
          •
        </span>
        AUDIT SUMMARY
      </p>
      <p
        className="mt-3 text-[11px] font-normal leading-relaxed"
        style={{ color: appendixETextMuted }}
      >
        DNSSEC chain is the largest material gap (3 fails: DS, DNSKEY, RRSIG all
        absent), followed by DKIM (single fail: no common selector responding)
        and DMARC enforcement (p=none). Strong basics on zone transfer and
        reputation.{" "}
        <strong className="font-bold text-slate-700">
          Closing DNSSEC + DMARC enforcement + DKIM signing alone would lift the
          grade to B.
        </strong>
      </p>
    </div>
  );
}

function AppendixEDnsSecurityAuditPage() {
  return (
    <section
      className="break-after-page bg-white pl-6 pr-8 pb-10 pt-8 text-left font-sans"
      aria-label="Appendix E DNS security audit"
    >
      <div className="flex items-start justify-between gap-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-sky-500">
          APPENDIX E
        </p>
        <p
          className="shrink-0 text-[11px] font-normal tabular-nums"
          style={{ color: appendixETextMuted }}
        >
          E · Grade C · 60/100
        </p>
      </div>
      <h2
        className="mt-3 max-w-[56rem] font-sans text-[1.625rem] font-bold leading-tight tracking-tight"
        style={{ color: appendixEText }}
      >
        DNS Security Audit: Full Detail
      </h2>
      <p
        className="mt-2 max-w-[52rem] text-sm font-normal leading-relaxed"
        style={{ color: appendixETextMuted }}
      >
        Section-wise scorecard from the 46-check DNS audit (Grade C, 60/100).
        Maps directly to findings F-018 through F-031.
      </p>
      <hr
        className="mt-4 border-0 border-t"
        style={{ borderColor: appendixEBorder }}
      />

      <p
        className="mt-8 text-[13px] font-bold uppercase tracking-wide"
        style={{ color: appendixETextSub }}
      >
        E.1 section-wise scorecard
      </p>
      <div className="mt-3">
        <AppendixEDnsScorecardTable />
      </div>

      <AppendixEDnsStatusSummaryBar />
      <AppendixEDnsAuditSummaryBox />
    </section>
  );
}

/** Appendix F — MITRESight ATT&CK & D3FEND */
const appendixFBorder = "#e2e8f0";
const appendixFText = "#1a202c";
const appendixFMuted = "#718096";
const appendixFTitle = "#1A1F2B";
const appendixFLink = "#3182ce";
const appendixFCyan = "#00b5ad";

const appendixFSeverityF1 = {
  HIGH: {
    pillBg: "rgba(254, 226, 226, 1)",
    pillText: "rgba(185, 28, 28, 1)",
  },
  MEDIUM: {
    pillBg: "rgba(254, 243, 199, 1)",
    pillText: "rgba(180, 83, 9, 1)",
  },
  LOW: {
    pillBg: "rgba(220, 252, 231, 1)",
    pillText: "rgba(47, 133, 90, 1)",
  },
};

const appendixFSeverityF2 = {
  ...appendixFSeverityF1,
  CRITICAL: {
    pillSolidBg: "#D53F8C",
    pillSolidText: "#ffffff",
  },
};

function AppendixFSeverityPillF1({ level }) {
  const s = appendixFSeverityF1[level];
  if (!s) return null;
  return (
    <span
      className="inline-block rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide print-preserve-colors"
      style={{ backgroundColor: s.pillBg, color: s.pillText }}
    >
      {level}
    </span>
  );
}

function AppendixFSeverityPillF2({ level }) {
  if (level === "CRITICAL") {
    const c = appendixFSeverityF2.CRITICAL;
    return (
      <span
        className="inline-block rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide print-preserve-colors"
        style={{
          backgroundColor: c.pillSolidBg,
          color: c.pillSolidText,
        }}
      >
        {level}
      </span>
    );
  }
  const s = appendixFSeverityF1[level];
  if (!s) return null;
  return (
    <span
      className="inline-block rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide print-preserve-colors"
      style={{ backgroundColor: s.pillBg, color: s.pillText }}
    >
      {level}
    </span>
  );
}

function AppendixFD3fendTags({ tags }) {
  return (
    <span className="inline leading-relaxed" style={{ color: appendixFLink }}>
      {tags.map((t, i) => (
        <span key={t}>
          {i > 0 ? (
            <span
              className="text-[10px] font-normal"
              style={{ color: appendixFMuted }}
            >
              {" "}
              ·{" "}
            </span>
          ) : null}
          <span className="text-[10px] font-semibold">{t}</span>
        </span>
      ))}
    </span>
  );
}

const APPENDIX_F_HYPOTHESES = [
  {
    hypothesis: "Credential phishing preparation",
    severity: "HIGH",
    technique: "T1566.002",
    tactic: "Initial Access",
    conf: "88%",
    actors: "BlackTech, MuddyWater",
  },
  {
    hypothesis: "Valid account abuse from breach reuse",
    severity: "HIGH",
    technique: "T1078",
    tactic: "Persistence",
    conf: "85%",
    actors: "Scattered Spider",
  },
  {
    hypothesis: "Spear-phishing with weaponized attachment",
    severity: "HIGH",
    technique: "T1566.001",
    tactic: "Initial Access",
    conf: "82%",
    actors: "FIN7",
  },
  {
    hypothesis: "Exposed VPN / remote access surface",
    severity: "MEDIUM",
    technique: "T1133",
    tactic: "Initial Access",
    conf: "79%",
    actors: "—",
  },
  {
    hypothesis: "Cloud metadata & credential harvesting",
    severity: "MEDIUM",
    technique: "T1530",
    tactic: "Credential Access",
    conf: "76%",
    actors: "TeamTNT",
  },
  {
    hypothesis: "OAuth token theft via malicious app",
    severity: "MEDIUM",
    technique: "T1550.001",
    tactic: "Credential Access",
    conf: "74%",
    actors: "—",
  },
  {
    hypothesis: "Internal portal enumeration",
    severity: "MEDIUM",
    technique: "T1046",
    tactic: "Discovery",
    conf: "71%",
    actors: "—",
  },
  {
    hypothesis: "Scheduled task persistence",
    severity: "LOW",
    technique: "T1053.005",
    tactic: "Persistence",
    conf: "68%",
    actors: "—",
  },
  {
    hypothesis: "Web shell on public web tier",
    severity: "HIGH",
    technique: "T1505.003",
    tactic: "Persistence",
    conf: "66%",
    actors: "—",
  },
  {
    hypothesis: "DNS tunneling for C2",
    severity: "LOW",
    technique: "T1071.004",
    tactic: "Command and Control",
    conf: "64%",
    actors: "—",
  },
  {
    hypothesis: "Supply-chain compromise hypothesis",
    severity: "LOW",
    technique: "T1195",
    tactic: "Initial Access",
    conf: "61%",
    actors: "—",
  },
];

const APPENDIX_F_TECHNIQUE_COVERAGE = [
  {
    id: "T1078",
    name: "Valid Accounts",
    severity: "CRITICAL",
    evidence: "7 exposed passwords",
    d3fend: ["D3-MFA", "D3-AL", "D3-ANCI", "D3-UAP"],
  },
  {
    id: "T1566.002",
    name: "Phishing: Spearphishing Link",
    severity: "HIGH",
    evidence: "42 mail-flow anomalies",
    d3fend: ["D3-PH", "D3-UT", "D3-DA"],
  },
  {
    id: "T1566.001",
    name: "Phishing: Spearphishing Attachment",
    severity: "HIGH",
    evidence: "19 blocked payloads",
    d3fend: ["D3-PH", "D3-SPP"],
  },
  {
    id: "T1133",
    name: "External Remote Services",
    severity: "MEDIUM",
    evidence: "6 VPN gateways exposed",
    d3fend: ["D3-NI", "D3-MFA"],
  },
  {
    id: "T1530",
    name: "Data from Cloud Storage",
    severity: "MEDIUM",
    evidence: "12 misconfigured buckets",
    d3fend: ["D3-IAA", "D3-AM"],
  },
  {
    id: "T1505.003",
    name: "Server Software Component: Web Shell",
    severity: "HIGH",
    evidence: "3 suspicious web roots",
    d3fend: ["D3-WL", "D3-FC"],
  },
  {
    id: "T1046",
    name: "Network Service Discovery",
    severity: "MEDIUM",
    evidence: "28 scan fingerprints",
    d3fend: ["D3-NTCD", "D3-FC"],
  },
  {
    id: "T1071.004",
    name: "Application Layer Protocol: DNS",
    severity: "LOW",
    evidence: "9 DNS entropy spikes",
    d3fend: ["D3-DNSEC", "D3-FC"],
  },
];

function AppendixFKpiStrip() {
  return (
    <div
      className="mt-6 grid grid-cols-4 overflow-hidden rounded-lg border print-preserve-colors"
      style={{ borderColor: appendixFBorder }}
    >
      <div
        className="flex flex-col items-center justify-center px-2 py-5 text-center"
        style={{
          backgroundColor: "rgba(254, 226, 226, 1)",
          borderRight: `1px solid ${appendixFBorder}`,
        }}
      >
        <span
          className="text-[1.5rem] font-bold capitalize leading-none"
          style={{ color: "rgba(185, 28, 28, 1)" }}
        >
          High
        </span>
        <span
          className="mt-1.5 text-[9px] font-bold uppercase tracking-[0.1em]"
          style={{ color: "rgba(185, 28, 28, 0.85)" }}
        >
          OVERALL SEVERITY
        </span>
      </div>
      <div
        className="flex flex-col items-center justify-center bg-white px-2 py-5 text-center"
        style={{ borderRight: `1px solid ${appendixFBorder}` }}
      >
        <span
          className="text-[1.5rem] font-bold leading-none tabular-nums"
          style={{ color: appendixFTitle }}
        >
          11
        </span>
        <span
          className="mt-1.5 text-[9px] font-semibold uppercase tracking-[0.1em]"
          style={{ color: appendixFMuted }}
        >
          HYPOTHESES
        </span>
      </div>
      <div
        className="flex flex-col items-center justify-center bg-white px-2 py-5 text-center"
        style={{ borderRight: `1px solid ${appendixFBorder}` }}
      >
        <span
          className="text-[1.5rem] font-bold leading-none tabular-nums"
          style={{ color: appendixFTitle }}
        >
          11
        </span>
        <span
          className="mt-1.5 text-[9px] font-semibold uppercase tracking-[0.1em]"
          style={{ color: appendixFMuted }}
        >
          DEFENDER ACTIONS
        </span>
      </div>
      <div className="flex flex-col items-center justify-center bg-white px-2 py-5 text-center">
        <span
          className="text-[1.5rem] font-bold leading-none tabular-nums"
          style={{ color: appendixFCyan }}
        >
          331
        </span>
        <span
          className="mt-1.5 text-[9px] font-semibold uppercase tracking-[0.1em]"
          style={{ color: appendixFMuted }}
        >
          EVIDENCE SIGNALS
        </span>
      </div>
    </div>
  );
}

function AppendixFThreatHypothesesTable() {
  return (
    <div
      className="mt-3 overflow-hidden rounded-lg border print-preserve-colors"
      style={{ borderColor: appendixFBorder }}
    >
      <table className="w-full border-collapse text-left text-[10px] leading-snug">
        <thead>
          <tr style={{ backgroundColor: "#F7FAFC" }}>
            <th
              className="w-8 border-b px-2 py-2 text-center text-[10px] font-bold uppercase tracking-wide"
              style={{ color: appendixFMuted, borderColor: appendixFBorder }}
            >
              #
            </th>
            <th
              className="border-b px-2 py-2 text-left text-[10px] font-bold uppercase tracking-wide"
              style={{ color: appendixFMuted, borderColor: appendixFBorder }}
            >
              HYPOTHESIS
            </th>
            <th
              className="border-b px-2 py-2 text-left text-[10px] font-bold uppercase tracking-wide"
              style={{ color: appendixFMuted, borderColor: appendixFBorder }}
            >
              SEVERITY
            </th>
            <th
              className="border-b px-2 py-2 text-left text-[10px] font-bold uppercase tracking-wide"
              style={{ color: appendixFMuted, borderColor: appendixFBorder }}
            >
              TECHNIQUE
            </th>
            <th
              className="border-b px-2 py-2 text-left text-[10px] font-bold uppercase tracking-wide"
              style={{ color: appendixFMuted, borderColor: appendixFBorder }}
            >
              TACTIC
            </th>
            <th
              className="w-14 border-b px-2 py-2 text-center text-[10px] font-bold uppercase tracking-wide"
              style={{ color: appendixFMuted, borderColor: appendixFBorder }}
            >
              CONF.
            </th>
            <th
              className="border-b px-2 py-2 text-left text-[10px] font-bold uppercase tracking-wide"
              style={{ color: appendixFMuted, borderColor: appendixFBorder }}
            >
              ACTORS
            </th>
          </tr>
        </thead>
        <tbody>
          {APPENDIX_F_HYPOTHESES.map((row, idx) => (
            <tr
              key={row.hypothesis}
              style={{
                backgroundColor: idx % 2 === 1 ? "#F7FAFC" : "#ffffff",
              }}
            >
              <td
                className="border-b px-2 py-2 text-center tabular-nums font-normal"
                style={{ color: appendixFMuted, borderColor: appendixFBorder }}
              >
                {idx + 1}
              </td>
              <td
                className="border-b px-2 py-2 font-normal"
                style={{ color: appendixFText, borderColor: appendixFBorder }}
              >
                {row.hypothesis}
              </td>
              <td
                className="border-b px-2 py-2"
                style={{ borderColor: appendixFBorder }}
              >
                <AppendixFSeverityPillF1 level={row.severity} />
              </td>
              <td
                className="border-b px-2 py-2 font-semibold"
                style={{ color: appendixFLink, borderColor: appendixFBorder }}
              >
                {row.technique}
              </td>
              <td
                className="border-b px-2 py-2 font-normal"
                style={{ color: appendixFText, borderColor: appendixFBorder }}
              >
                {row.tactic}
              </td>
              <td
                className="border-b px-2 py-2 text-center text-[10px] font-bold tabular-nums"
                style={{ color: appendixFCyan, borderColor: appendixFBorder }}
              >
                {row.conf}
              </td>
              <td
                className="border-b px-2 py-2 font-normal"
                style={{ color: appendixFText, borderColor: appendixFBorder }}
              >
                {row.actors}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function AppendixFTechniqueCoverageTable() {
  return (
    <div
      className="mt-3 overflow-hidden rounded-lg border print-preserve-colors"
      style={{ borderColor: appendixFBorder }}
    >
      <table className="w-full border-collapse text-left text-[10px] leading-snug">
        <thead>
          <tr style={{ backgroundColor: "#F7FAFC" }}>
            {["Technique", "Severity", "Evidence", "D3FEND defenses"].map(
              (h) => (
                <th
                  key={h}
                  className="border-b px-2 py-2 text-left text-[10px] font-bold uppercase tracking-wide"
                  style={{
                    color: appendixFMuted,
                    borderColor: appendixFBorder,
                  }}
                >
                  {h}
                </th>
              ),
            )}
          </tr>
        </thead>
        <tbody>
          {APPENDIX_F_TECHNIQUE_COVERAGE.map((row, idx) => (
            <tr
              key={row.id}
              style={{
                backgroundColor: idx % 2 === 1 ? "#F7FAFC" : "#ffffff",
              }}
            >
              <td
                className="border-b px-2 py-2"
                style={{ color: appendixFText, borderColor: appendixFBorder }}
              >
                <span className="font-bold">{row.id}</span>{" "}
                <span className="font-normal">{row.name}</span>
              </td>
              <td
                className="border-b px-2 py-2"
                style={{ borderColor: appendixFBorder }}
              >
                <AppendixFSeverityPillF2 level={row.severity} />
              </td>
              <td
                className="border-b px-2 py-2 font-normal"
                style={{ color: appendixFText, borderColor: appendixFBorder }}
              >
                {row.evidence}
              </td>
              <td
                className="border-b px-2 py-2 align-top"
                style={{ borderColor: appendixFBorder }}
              >
                <AppendixFD3fendTags tags={row.d3fend} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function AppendixFMitreSightPage() {
  return (
    <section
      className="break-after-page bg-white pl-6 pr-8 pb-10 pt-8 text-left font-sans"
      aria-label="Appendix F MITRESight ATT and CK D3FEND"
    >
      <div className="flex items-start justify-between gap-4">
        <p
          className="text-[11px] font-semibold uppercase tracking-[0.12em]"
          style={{ color: appendixFMuted }}
        >
          APPENDIX F
        </p>
        <p
          className="shrink-0 text-[11px] font-normal tabular-nums"
          style={{ color: appendixFMuted }}
        >
          F · 82% avg confidence
        </p>
      </div>
      <h2
        className="mt-3 max-w-[56rem] font-sans text-[1.625rem] font-bold leading-tight tracking-tight"
        style={{ color: appendixFTitle }}
      >
        MITRESight: ATT&amp;CK &amp; D3FEND Intelligence
      </h2>
      <p
        className="mt-2 max-w-[52rem] text-sm font-normal leading-relaxed"
        style={{ color: appendixFMuted }}
      >
        11 threat hypotheses, 8 ATT&amp;CK techniques mapped to 331 evidence
        signals, with corresponding D3FEND defender actions.
      </p>
      <hr
        className="mt-4 border-0 border-t"
        style={{ borderColor: appendixFBorder }}
      />

      <AppendixFKpiStrip />

      <p
        className="mt-8 text-[13px] font-bold uppercase tracking-wide"
        style={{ color: appendixFMuted }}
      >
        F.1 threat hypotheses (ranked by confidence)
      </p>
      <AppendixFThreatHypothesesTable />

      <p
        className="mt-8 text-[13px] font-bold uppercase tracking-wide"
        style={{ color: appendixFMuted }}
      >
        F.2 ATT&amp;CK technique coverage
      </p>
      <AppendixFTechniqueCoverageTable />
    </section>
  );
}

const ACTION_ROADMAP_OWNER_MAP = [
  {
    title: "IAM & ENDPOINT",
    titleClass: "text-[#22D3EE]",
    body: (
      <>
        Actions 01–03, 06, 10. Owner:{" "}
        <strong className="font-semibold text-slate-800">
          Leiter IT Services
        </strong>
        .
      </>
    ),
  },
  {
    title: "DNS, MAIL & BRAND",
    titleClass: "text-[#22D3EE]",
    body: (
      <>
        Actions 04–05, 07–09, 12, 15. Owner:{" "}
        <strong className="font-semibold text-slate-800">
          IT Manager + Comms
        </strong>
        .
      </>
    ),
  },
  {
    title: "GOVERNANCE & BOARD",
    titleClass: "text-[#22D3EE]",
    body: (
      <>
        Actions 11, 13–14, 16–18. Owner:{" "}
        <strong className="font-semibold text-slate-800">
          CISO / Vorstand P&amp;E
        </strong>
        .
      </>
    ),
  },
];

const ROADMAP_TAG_CLASS = {
  STANDARD:
    "rounded-md bg-[#E7F3FF] px-2 py-0.5 text-[8px] font-bold uppercase tracking-[0.08em] text-[#007bff]",
  QUICK_WIN:
    "rounded-md bg-[#d1fae5] px-2 py-0.5 text-[8px] font-bold uppercase tracking-[0.08em] text-[#15803d]",
  PROJECT:
    "rounded-md bg-[#f3f4f6] px-2 py-0.5 text-[8px] font-bold uppercase tracking-[0.08em] text-[#4b5563]",
};

function RoadmapActionTags({ tags }) {
  if (!tags?.length) return null;
  return (
    <span className="inline-flex flex-wrap items-center gap-1.5 align-baseline">
      {tags.map((t) => (
        <span
          key={t}
          className={ROADMAP_TAG_CLASS[t] ?? ROADMAP_TAG_CLASS.PROJECT}
        >
          {t === "QUICK_WIN" ? "QUICK WIN" : t}
        </span>
      ))}
    </span>
  );
}

function RoadmapActionItem({ item }) {
  const refsText =
    item.refs?.length > 0 ? (
      <span className="font-medium text-[#007bff]">
        {item.refs.join(" · ")}
      </span>
    ) : null;

  return (
    <div className="flex gap-2.5">
      <span className="w-6 shrink-0 pt-px text-[11px] font-medium tabular-nums text-slate-400">
        {item.num}
      </span>
      <div className="min-w-0 flex-1">
        <p className="flex flex-wrap items-baseline gap-x-1 gap-y-1 text-[13px] leading-[1.35] text-slate-700">
          <strong className="font-bold text-slate-900">{item.boldLead}</strong>
          <span>{item.rest}</span>
          {refsText}
          <RoadmapActionTags tags={item.tags} />
        </p>
      </div>
    </div>
  );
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

  /** e.g. WESTFALEN - 2026.04.28 (matches technical appendix header rail) */
  const technicalAppendixHeaderMeta = useMemo(() => {
    const raw = titleDomain?.trim();
    const host = raw
      ? raw
          .replace(/^https?:\/\//i, "")
          .split("/")[0]
          .replace(/^www\./i, "")
      : "westfalen.com";
    const brand = (host.split(".")[0] || "westfalen").toUpperCase();
    const d = new Date();
    const y = d.getUTCFullYear();
    const m = String(d.getUTCMonth() + 1).padStart(2, "0");
    const day = String(d.getUTCDate()).padStart(2, "0");
    return `${brand} - ${y}.${m}.${day}`;
  }, [titleDomain]);

  const sectorProfileHighlight = useMemo(() => {
    const raw = titleDomain?.trim();
    if (!raw) return "Westfalen's Sector Profile";
    const host = raw
      .replace(/^https?:\/\//i, "")
      .split("/")[0]
      .replace(/^www\./i, "");
    const brand = host.split(".")[0] || "westfalen";
    const cap =
      brand.length > 0
        ? brand.charAt(0).toUpperCase() + brand.slice(1).toLowerCase()
        : "Westfalen";
    return `${cap}'s Sector Profile`;
  }, [titleDomain]);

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
            src="https://osint-dev-new.vercel.app/img/k2k-horizon-logo-dark.svg"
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
                By severity: Critical (7), High (14), Medium (22), Low (8), Info
                (7).
              </p>
              <p>
                By tier: Tier 1 (18) (0–72h action), Tier 2 (25), Info (15).
              </p>
              <p>
                By domain: Credentials (12), Spoofed Domains (5), DNS &amp;
                Email (14), Infrastructure (13), MITRESight (11), Compliance
                (3).
              </p>
            </div>
          </div>
        </section>

        <section
          className="break-after-page bg-[#f4f5f7] pl-6 pr-8 pb-10 pt-8 text-left font-sans"
          aria-label="Sector threat intelligence"
        >
          <div className="flex flex-wrap items-start gap-x-4 gap-y-1">
            <span className="text-2xl font-medium tabular-nums leading-none text-slate-400">
              04
            </span>
            <p className="max-w-[14rem] pt-1 text-[9px] font-semibold uppercase leading-snug tracking-[0.16em] text-slate-400">
              Sector threat intelligence
            </p>
          </div>

          <h2 className="mt-5 max-w-[52rem] text-[22px] font-bold leading-tight tracking-tight text-slate-900">
            Active Campaigns Targeting{" "}
            <span className="text-emerald-600">{sectorProfileHighlight}</span>
          </h2>
          <p className="mt-3 max-w-[62rem] text-[13px] leading-snug text-slate-600">
            Each card links observable campaigns to the same sector economics
            and technology stack as the assessed organisation. Coverage spans
            European energy majors, industrial gases, hydrogen mobility, and
            adjacent engineering procurement so executives can judge whether
            their exposure is generic internet noise or materially parallel to
            confirmed intrusions.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-4">
            {SECTOR_THREAT_CAMPAIGNS.map((card, idx) => (
              <article
                key={`${card.title}-${idx}`}
                className={`overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm ${sectorThreatAccentClass(card.severity)}`}
              >
                <div className="px-4 py-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-[8px] font-semibold uppercase leading-none tracking-[0.1em] text-slate-500">
                      {card.category}
                    </p>
                    <span
                      className={`shrink-0 ${sectorThreatTagClass(card.severity)}`}
                    >
                      {card.severity}
                    </span>
                  </div>
                  <h3 className="mt-1.5 text-[16px] font-bold leading-tight tracking-tight text-slate-900">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-snug text-slate-600">
                    {card.body}
                  </p>
                  <hr className="mt-3 border-0 border-t border-slate-200" />
                  <div className="mt-2 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 text-[11px] leading-tight text-slate-500">
                    <span>{card.mapsTo}</span>
                    <span className="font-medium tabular-nums text-slate-500">
                      {card.metric}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          className="break-after-page bg-white pl-6 pr-8 pb-10 pt-8 text-left font-sans"
          aria-label="90-day action roadmap"
        >
          <div className="flex flex-col gap-1">
            <span className="text-2xl font-medium tabular-nums leading-none text-slate-400">
              05
            </span>
            <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-slate-400">
              90-day action roadmap
            </p>
          </div>

          <h2 className="mt-5 max-w-[56rem] text-2xl font-bold leading-tight tracking-tight text-[#102A43]">
            Defender Actions by{" "}
            <span className="text-emerald-600">Execution Horizon</span>
          </h2>
          <p className="mt-3 max-w-[62rem] text-[13px] leading-snug text-slate-600">
            Each action below cross-references the finding register (F-001
            onward) so owners can trace work to evidence, tier, and HORIZON
            layer without opening secondary spreadsheets.
          </p>

          <div className="mt-7 grid grid-cols-3 gap-3">
            {ACTION_ROADMAP_COLUMNS.map((col) => (
              <div
                key={col.key}
                className={`min-w-0 ${col.wrapClass} p-4 shadow-sm`}
              >
                <p
                  className={`text-[10px] font-bold uppercase tracking-[0.14em] ${col.horizonClass}`}
                >
                  {col.horizon}
                </p>
                <p className="mt-0.5 text-[13px] font-bold leading-tight text-black">
                  {col.phaseTitle}
                </p>
                <div className="mt-4 divide-y divide-dashed divide-slate-300/90">
                  {col.items.map((item) => (
                    <div key={item.num} className="py-2.5 first:pt-0 last:pb-0">
                      <RoadmapActionItem item={item} />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 px-5 py-4">
            <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-500">
              <span className="mr-1" aria-hidden>
                •
              </span>
              Owner map · suggested
            </p>
            <div className="mt-4 grid grid-cols-3 gap-6 text-sm leading-relaxed text-slate-600">
              {ACTION_ROADMAP_OWNER_MAP.map((block) => (
                <div key={block.title} className="min-w-0">
                  <p
                    className={`text-[11px] font-bold uppercase tracking-[0.06em] ${block.titleClass}`}
                  >
                    {block.title}
                  </p>
                  <p className="mt-2">{block.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          className="break-after-page print-preserve-colors min-h-[260mm] border-t border-slate-700/50 bg-[#0b1e3b] pl-12 pr-12 pb-14 pt-10 text-left font-sans"
          aria-label="Technical appendix"
        >
          <header className="flex items-center justify-between gap-6">
            <div className="flex min-w-0 items-center gap-3">
              <img
                src="/icon/logo-dark-small.svg"
                width={36}
                height={36}
                alt=""
                className="h-9 w-9 shrink-0"
              />
              <span className="text-[15px] font-semibold tracking-tight text-white">
                Infosec K2K
              </span>
            </div>
            <p className="shrink-0 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#94a3b8]">
              {technicalAppendixHeaderMeta}
            </p>
          </header>

          <p className="mt-10 text-[12px] font-bold uppercase tracking-[0.2em] text-[#00d1ff]">
            Appendices A-G
          </p>
          <h2 className="mt-2 font-sans text-[2.25rem] font-bold leading-tight tracking-tight">
            <span className="text-white">Technical </span>
            <span className="text-[#00d1ff]">Appendix</span>
          </h2>
          <p className="mt-5 max-w-[52rem] text-[15px] font-light leading-normal text-white">
            Full evidence pack for security operations, IAM, DNS, and
            infrastructure teams. Cross-referenced to finding numbers in the
            main report. Every row in this section is auditable from the
            underlying collection partners.
          </p>

          <div className="mt-10 rounded-lg border border-[#1e293b] p-8">
            <div className="grid grid-cols-2 gap-x-12 gap-y-8">
              {TECH_APPENDIX_ITEMS.map((row) => (
                <div key={row.key} className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#00d1ff]">
                    {row.label}
                  </p>
                  <p className="mt-1.5 text-[15px] font-medium leading-snug text-white">
                    {row.title}
                  </p>
                </div>
              ))}
              <div className="min-w-0" aria-hidden />
            </div>
          </div>
        </section>

        <section
          className="break-after-page bg-white pl-6 pr-8 pb-10 pt-8 text-left font-sans text-slate-900"
          aria-label="Appendix A HORIZON sub-factor rubric"
        >
          <div className="flex items-start justify-between gap-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#00AEEF]">
              APPENDIX A
            </p>
            <p className="shrink-0 text-[11px] font-normal text-slate-500">
              A - 25 sub-factors
            </p>
          </div>
          <h2 className="mt-2 max-w-[56rem] font-sans text-2xl font-bold leading-tight tracking-tight text-[#102A43]">
            HORIZON Sub-Factor Rubric: Full Evidence
          </h2>
          <p className="mt-2 max-w-[52rem] text-[11px] font-normal leading-snug text-slate-500">
            Complete decomposition of all 25 sub-factors across 5 layers. Each
            row is auditable from the underlying collection.
          </p>
          <AppendixHorizonRubricTable />
        </section>

        <section
          className="break-after-page bg-white pl-6 pr-8 pb-10 pt-8 text-left font-sans text-slate-900"
          aria-label="Appendix B credential exposure"
        >
          <div className="flex items-start justify-between gap-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-sky-500">
              APPENDIX B
            </p>
            <p className="shrink-0 text-[11px] font-normal text-slate-500">
              B - 17 accounts · 25 sources
            </p>
          </div>
          <h2 className="mt-2 max-w-[56rem] font-sans text-[1.625rem] font-bold leading-tight tracking-tight text-slate-900">
            Credential Exposure: Full Evidence
          </h2>
          <p className="mt-2 max-w-[52rem] text-sm font-normal leading-snug text-slate-500">
            Complete identity, source and timeline evidence behind findings
            F-001 through F-012.
          </p>
          <hr className="mt-4 border-0 border-t border-slate-200" />
          <p className="mt-6 mb-3 text-[11px] font-bold uppercase tracking-wide text-slate-500">
            B.1 EXPOSED ACCOUNTS (ALL 17)
          </p>
          <div className="print-preserve-colors">
            <AppendixCredentialExposureTable />
          </div>
        </section>

        <section
          className="break-after-page bg-white pl-6 pr-8 pb-10 pt-8 text-left font-sans text-slate-900"
          aria-label="Appendix B breach sources and risk breakdown"
        >
          <div className="flex items-start justify-between gap-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-sky-500">
              APPENDIX B
            </p>
            <p className="shrink-0 text-[11px] font-normal text-slate-500">
              B - 17 accounts · 25 sources
            </p>
          </div>
          <hr className="mt-4 border-0 border-t border-slate-200" />
          <AppendixBContinuedPage />
        </section>

        <section
          className="break-after-page bg-white pl-6 pr-8 pb-10 pt-8 text-left font-sans text-slate-900"
          aria-label="Appendix C domain intelligence"
        >
          <div className="flex items-start justify-between gap-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-sky-500">
              APPENDIX C
            </p>
            <p className="shrink-0 text-[11px] font-normal text-slate-500">
              C · 4 lookalikes · 30 sentiment records
            </p>
          </div>
          <h2 className="mt-2 max-w-[56rem] font-sans text-[1.625rem] font-bold leading-tight tracking-tight text-[#102A43]">
            Domain Intelligence: Spoofing &amp; Sentiment
          </h2>
          <p className="mt-2 max-w-[52rem] text-sm font-normal leading-snug text-slate-600">
            Lookalike domain detail, risk indicators, and sentiment validation
            behind findings F-013 through F-017.
          </p>
          <hr className="mt-4 border-0 border-t border-slate-200" />

          <p className="mt-6 text-[13px] font-bold uppercase tracking-wide text-sky-500">
            C.1 spoofed domain detail
          </p>
          <div className="mt-3">
            <AppendixCSpoofedDomainTable />
          </div>

          <p className="mt-8 text-[13px] font-bold uppercase tracking-wide text-sky-500">
            C.2 domain risk indicators
          </p>
          <div className="mt-3">
            <AppendixCDomainRiskTable />
          </div>

          <p className="mt-8 text-[13px] font-bold uppercase tracking-wide text-sky-500">
            C.3 sentiment signals: validated vs excluded
          </p>
          <div className="mt-3">
            <AppendixCSentimentMergedTable />
          </div>

          <p className="mt-8 text-[9px] font-medium uppercase leading-relaxed tracking-[0.04em] text-slate-400">
            {APPENDIX_C_FOOTER_NOTE}
          </p>
        </section>

        <section
          className="break-after-page bg-white pl-6 pr-8 pb-10 pt-8 text-left font-sans"
          aria-label="Appendix D infrastructure evidence"
        >
          <div className="flex items-start justify-between gap-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-sky-500">
              APPENDIX D
            </p>
            <p
              className="shrink-0 text-[11px] font-normal"
              style={{ color: appendixDColors.muted }}
            >
              D · 151 subdomains
            </p>
          </div>
          <h2
            className="mt-2 max-w-[56rem] font-sans text-[1.625rem] font-bold leading-tight tracking-tight"
            style={{ color: appendixDColors.text }}
          >
            Infrastructure Evidence
          </h2>
          <p
            className="mt-2 max-w-[52rem] text-sm font-normal leading-snug"
            style={{ color: appendixDColors.muted }}
          >
            Risk score breakdown, hosting concentration, geographic
            distribution, and the complete subdomain register (151 entries).
          </p>
          <hr
            className="mt-4 border-0 border-t"
            style={{ borderColor: appendixDColors.rowLine }}
          />

          <div className="mt-8 grid grid-cols-2 gap-8">
            <div className="flex min-w-0 flex-col gap-8">
              <div>
                <p className="text-[13px] font-bold uppercase tracking-wide text-sky-500">
                  D.1 infrastructure risk score breakdown
                </p>
                <div className="mt-3">
                  <AppendixDRiskScoreBreakdownTable />
                </div>
              </div>
              <div>
                <p className="text-[13px] font-bold uppercase tracking-wide text-sky-500">
                  D.3 geographic distribution
                </p>
                <div className="mt-3">
                  <AppendixDGeoDistributionTable />
                </div>
              </div>
            </div>
            <div className="flex min-w-0 flex-col gap-8">
              <div>
                <p className="text-[13px] font-bold uppercase tracking-wide text-sky-500">
                  D.2 hosting &amp; cloud providers
                </p>
                <div className="mt-3">
                  <AppendixDHostingProvidersTable />
                </div>
              </div>
              <div>
                <p className="text-[13px] font-bold uppercase tracking-wide text-sky-500">
                  D.5 website reputation
                </p>
                <div className="mt-3">
                  <AppendixDWebsiteReputationTable />
                </div>
              </div>
              <div>
                <p className="text-[13px] font-bold uppercase tracking-wide text-sky-500">
                  D.4 subdomain categories
                </p>
                <div className="mt-3">
                  <AppendixDSubdomainCategoriesTable />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <AppendixDSubdomainRegisterPreview />
          </div>
        </section>

        <Appendix26SubdomainRegisterPage page={1} />
        <Appendix26SubdomainRegisterPage page={2} />
        <Appendix26SubdomainRegisterPage page={3} />

        <AppendixEDnsSecurityAuditPage />

        <AppendixFMitreSightPage />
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
