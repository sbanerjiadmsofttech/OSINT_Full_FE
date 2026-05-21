"use client";

import React, { useMemo, useState } from "react";

type ChecklistGroup = {
    title: string;
    icon: string;
    items: string[];
};

type ChecklistItem = {
    id: string;
    group: string;
    text: string;
};

type FilterMode = "all" | "open" | "fixed";

type CheckedState = Record<string, boolean>;

const groups: ChecklistGroup[] = [
    {
        title: "Spelling errors & typos",
        icon: "✎",
        items: [
            "Page 2 — Add missing spaces in compound phrases: Strengthenauthentication, HardenDNS, Patchand isolate, Containand monitor, Reduceexposure, Improvevisibility.",
            "Page 4 — Fix missing spaces in: bottom line:exposure, endpoint.Average loss, and 0 - 0EUR.",
            "Page 8 — Align heading NOW · 0–12H with executive summary/TOC reference 0–72h.",
            "Page 8 — Add space after every technique reference closing parenthesis before Apply controls.",
            "Page 17 — Fix jammed risk-card labels: Attacksurface, Serviceexposure, Websitereputation, Infrastructurediversity, Geographicspread, Subdomainrisk, Dnsaudit.",
            "Pages 17/31 — Standardise DNS Records, DNS Record, SSL Certificate with all-caps DNS/SSL.",
            "Page 30 — Remove leaked Markdown asterisks from a single year**).",
            "Page 39 — Correct Bundesamt fur Sicherheit to Bundesamt für Sicherheit.",
            "Page 7 — Fix orphan possessive in Active Campaigns Targeting 's Sector Profile.",
            "Page 4 — Insert missing recipient/org name in What the gathered intelligence means for ...",
            "Page 31 — Add missing noun in validated as relevant to after entity disambiguation.",
            "Page 21 — Verify alumini.westfalen.com, likely typo of alumni.",
            "Pages 20/35 — Verify ssiggas.westfalen.com, likely truncated fluessiggas."
        ]
    },
    {
        title: "Heading / numbering mismatches",
        icon: "#",
        items: [
            "Cover vs TOC vs metadata — Fix page count mismatch: cover says Page 1 / 44 but file has 43 pages.",
            "TOC vs body — Add missing Section 3.1 or renumber Page 6 body from 3.2 Spoofed Domains & Sentiment.",
            "TOC vs body — Align 5.1 Now · 0–72 hours with Page 8 NOW · 0–12H.",
            "Page 6 — Resolve Complete Finding Register: 58 Findings vs only 6 findings shown.",
            "Fix finding ID captions: F-1 → F-4 vs F-012 → F-015; F-5 → F-6 vs F-023/F-025.",
            "Appendix A — Fix references to F-001 through F-004 that do not exist in body.",
            "Appendix B — Fix header references to F-001 through F-012 where F-001 to F-011 never appear.",
            "Appendix C — Define or remove F-016/F-017 references.",
            "Appendix E — Define or remove F-018 through F-031 references.",
            "Fix appendix-prefix collisions: I uses G.4.x, J uses G.5.x, K uses H.x, Contact reuses C.x, Legal Notices collides with Glossary L.",
            "Page 28 — Add missing G.1 section or renumber G.2.x headings."
        ]
    },
    {
        title: "Number / data discrepancies",
        icon: "!",
        items: [
            "Resolve total exposures mismatch: Page 2 = 60, Page 14 = 136, Page 11 = 124.",
            "Resolve breached accounts mismatch: Page 2 = 33, Appendix B = 17.",
            "Resolve breach sources mismatch: Pages 11/13 = 25, Page 38 footer = 12.",
            "Resolve lookalike domains mismatch: Page 2 = 4, Page 31 = 12, text = 8 observations.",
            "Resolve senior identity profiles mismatch: Page 2 = 5, Page 11 = 6.",
            "Resolve evidence records mismatch: Pages 2/32 = 339, Pages 11/23 = 331.",
            "Resolve sentiment records mismatch: 29 vs 30 vs 58 across Pages 11, 17, 31, 32.",
            "Resolve news articles mismatch: Page 32 = 29, Page 11 = 30.",
            "Resolve MITRE technique count mismatch: Page 23 says 8 but table lists 10.",
            "Resolve action count mismatch: Page 2 says five actions but lists 8; Page 8 lists 10.",
            "Resolve HORIZON layer mismatch: described as five layers/four of five but table shows 7.",
            "Correct era distribution percentages: 5% + 29% + 19% + 49% = 102%; expected 5/28/18/48.",
            "Resolve hosting providers mismatch: Page 17 only Amazon/Azure; Page 11 lists five providers.",
            "Resolve most recent breach mismatch: Page 11 says 2025-06-20 but Page 13 lists 2026 incident.",
            "Resolve confidence average mismatch: Page 11 = 82%, Page 26 = 0%.",
            "Fix risk-score weights: D.1 WEIGHT column shows 0% despite non-zero contribution.",
            "Fix password strength weights: 33% + 33% + 33% = 99%, not 100%.",
            "Resolve material findings mismatch: verdict references 4 findings/F-001 to F-004, but actual top-tier IDs are F-012 to F-015.",
            "Fix DNS audit totals on Page 22: displayed totals 24/8/8/6 do not match actual sums 24 pass, 7 fail, 8 warn, 0 info."
        ]
    },
    {
        title: "Critical credibility bugs",
        icon: "⚠",
        items: [
            "Page 23 — Serialize threat-actor fields instead of rendering [object Object].",
            "Pages 5, 7, 41 — Remove leaked placeholder/user name saiprathek from client-facing prose.",
            "Page 4 — Populate or remove Average loss: 0 - 0EUR placeholders.",
            "Page 26 — Fix Average confidence 0% contradiction against 82% on Page 11.",
            "Page 23 — Give each hypothesis row a distinct title instead of repeating Targeted phishing preparation against employees.",
            "Page 7 — Remove internal editorial note: Sector card impact value not supplied by sector-intel generator.",
            "Pages 8, 9, 23, 24, 28, 29, 30 — Remove leaked Markdown asterisks from rendered PDF.",
            "Pages 2, 3, 4, 7, 8, 9, 11, 17, 22, 28, 32, 33, 39, 42, 43 — Fix (cid:0) glyph fallback artifacts.",
            "Pages 1, 5, 8, 11, 21, 28, 39, 41 — Fix PDF font-descriptor FontBBox errors."
        ]
    },
    {
        title: "Severity vs content mismatches",
        icon: "⚖",
        items: [
            "F-015 CRITICAL — Do not classify a source saying westfalen.com is legit and safe as critical risk.",
            "F-012 CRITICAL — Reclassify/remove 24-year-old EU cartel court case as cyber risk.",
            "F-013 CRITICAL — Remove unrelated Berlin recruiter complaint.",
            "F-014 CRITICAL — Remove unrelated door-to-door cable sales scam.",
            "Page 16 — Fix entity-disambiguation failures involving West Elm, Westfalen-Therme, Hotel Westfalen Hof, SMS Westfalen, unrelated apps, breeding content, and regional Reddit thread.",
            "Page 15 — Do not treat generic privacy-policy boilerplate as sentiment record."
        ]
    },
    {
        title: "Punctuation & grammar",
        icon: ";",
        items: [
            "Fix missing spaces after colons throughout: Verdict:HORIZON, Owner:Security, Important caveat:Zero.",
            "Page 39 — Standardise glossary spacing: BKA.Bundeskriminalamt, BSI.Bundesamt, CAA.Certification, DKIM.DomainKeys vs entries with spaces.",
            "Page 32 — Change Zero observations in this table does not prove absence to do not.",
            "Page 5 — Fix pluralisation: CRITICAL 5 layers HIGH 1 layers MODERATE 1 layers.",
            "Page 16 — Standardise smart quotes and ASCII quotes.",
            "Page 2 — Top Five Risks heading shows only four risks; add fifth or rename heading.",
            "Pages 2/5 — Avoid repeating the verdict sentence verbatim in two places."
        ]
    },
    {
        title: "Broken references",
        icon: "↗",
        items: [
            "Page 39 — Glossary says IOC is Appendix H, but IOCs are in Appendix K.",
            "Appendix B — Fix references to F-001–F-012 that do not exist.",
            "Appendix C — Fix references to F-013–F-017 where F-016/F-017 are missing.",
            "Appendix E — Fix references to F-018–F-031 where none are defined.",
            "Page 2 — Complete truncated citation: Case T-303/02 Westfalen Gassen Nederland BV v ... - EUR-Lex."
        ]
    },
    {
        title: "Layout / UI issues",
        icon: "▦",
        items: [
            "Page 8 roadmap — Distribute actions across NOW, 30-day, and 90-day columns instead of placing all under NOW.",
            "Page 9 — Add owners for Actions 03–10 in Owner Map.",
            "Page 12 B.1 — Fill empty Title and Organisation for Kirsten Herzig or remove row.",
            "Page 22 — Move D.5 WEBSITE REPUTATION heading out of D.1 risk-score table.",
            "Page 27 — Remove or contextualise orphan single SHA-256 checksum row.",
            "Page 30 — Fix bar chart label alignment where bars sorted descending but year labels read ascending.",
            "Page 33 — Populate H.1 Most Recent column for all 17 rows.",
            "Pages 33–38 — Populate H.3 RECOMMENDATION column.",
            "Page 36 — Fix duplicated HTTP status code: karriere.westfalen.com 130.214.193.81 200 (200)."
        ]
    },
    {
        title: "Inconsistent terminology",
        icon: "A",
        items: [
            "Standardise British vs US spelling: organisation/organisational vs organizational.",
            "Standardise date formats across the document.",
            "Standardise source naming: Data Troll vs DataTrollStealerLogs.",
            "Disambiguate Westfalen AG vs Westfalen Gassen Nederland BV vs Westfalen-Therme for the reader."
        ]
    },
    {
        title: "Contact & company info contradictions",
        icon: "☎",
        items: [
            "Resolve office mismatch: Page 40 lists Hyderabad/London/Singapore; Page 43 lists UK/Germany/Ahmedabad and no Singapore.",
            "Page 43 — Confirm whether same +44 number should be used for both 24/7 incident line and business-hours engagement.",
            "Page 1 footer — Add missing terminal period after All rights reserved."
        ]
    }
];

function getAllItems(sourceGroups: ChecklistGroup[]): ChecklistItem[] {
    return sourceGroups.flatMap((group, groupIndex) =>
        group.items.map((text, itemIndex) => ({
            id: `${groupIndex}-${itemIndex}`,
            group: group.title,
            text
        }))
    );
}

type FilteredGroup = Omit<ChecklistGroup, "items"> & {
    items: { id: string; text: string }[];
};

function filterGroups(
    sourceGroups: ChecklistGroup[],
    checked: CheckedState,
    query: string,
    mode: FilterMode
): FilteredGroup[] {
    const normalisedQuery = query.trim().toLowerCase();

    return sourceGroups
        .map((group, groupIndex) => ({
            ...group,
            items: group.items
                .map((text, itemIndex) => ({ id: `${groupIndex}-${itemIndex}`, text }))
                .filter((item) => {
                    const matchesQuery =
                        !normalisedQuery ||
                        `${group.title} ${item.text}`.toLowerCase().includes(normalisedQuery);
                    const isDone = Boolean(checked[item.id]);
                    const matchesMode =
                        mode === "all" || (mode === "open" && !isDone) || (mode === "fixed" && isDone);
                    return matchesQuery && matchesMode;
                })
        }))
        .filter((group) => group.items.length > 0);
}

function runSelfTests() {
    const items = getAllItems(groups);
    const uniqueIds = new Set(items.map((item) => item.id));

    console.assert(groups.length === 10, "Expected 10 checklist groups.");
    console.assert(items.length === 86, `Expected 86 checklist items, received ${items.length}.`);
    console.assert(uniqueIds.size === items.length, "Each checklist item should have a unique id.");
    console.assert(filterGroups(groups, {}, "FontBBox", "all").length === 1, "Search should find the FontBBox issue group.");
    console.assert(filterGroups(groups, { "0-0": true }, "", "fixed")[0].items.length === 1, "Fixed filter should show checked items only.");
    console.assert(
        filterGroups(groups, { "0-0": true }, "", "open").some((group) => group.title === "Spelling errors & typos"),
        "Open filter should keep groups with remaining open items."
    );
}

declare global {
    interface Window {
        __fixTrackerTestsRan?: boolean;
    }
}

if (typeof window !== "undefined" && !window.__fixTrackerTestsRan) {
    window.__fixTrackerTestsRan = true;
    runSelfTests();
}

const allItems = getAllItems(groups);

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
    return <div className={`rounded-3xl bg-white shadow-sm ${className}`}>{children}</div>;
}

function Button({
    children,
    active = false,
    onClick,
    title
}: {
    children: React.ReactNode;
    active?: boolean;
    onClick?: () => void;
    title?: string;
}) {
    return (
        <button
            type="button"
            title={title}
            onClick={onClick}
            className={`rounded-2xl border px-4 py-2 text-sm font-medium transition ${active
                    ? "border-slate-900 bg-slate-900 text-white"
                    : "border-slate-200 bg-white text-slate-700 hover:border-slate-400 hover:bg-slate-50"
                }`}
        >
            {children}
        </button>
    );
}

function StatCard({ label, value }: { label: string; value: React.ReactNode }) {
    return (
        <div className="rounded-2xl bg-slate-100 p-4 text-center">
            <div className="text-3xl font-bold text-slate-950">{value}</div>
            <div className="mt-1 text-xs font-medium uppercase tracking-wide text-slate-500">{label}</div>
        </div>
    );
}

export default function FixTrackerTodoUi() {
    const [checked, setChecked] = useState<CheckedState>({});
    const [query, setQuery] = useState("");
    const [mode, setMode] = useState<FilterMode>("all");

    const total = allItems.length;
    const done = Object.values(checked).filter(Boolean).length;
    const open = total - done;
    const progress = total === 0 ? 0 : Math.round((done / total) * 100);

    const filteredGroups = useMemo(
        () => filterGroups(groups, checked, query, mode),
        [checked, query, mode]
    );

    const toggle = (id: string) =>
        setChecked((previous) => ({ ...previous, [id]: !previous[id] }));
    const reset = () => setChecked({});

    return (
        <main className="min-h-screen bg-slate-50 p-4 text-slate-900 md:p-8">
            <div className="mx-auto max-w-6xl space-y-6">
                <header className="rounded-3xl bg-white p-6 shadow-sm md:p-8">
                    <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                        <div>
                            <p className="text-sm font-medium uppercase tracking-wide text-slate-500">
                                PDF remediation tracker
                            </p>
                            <h1 className="mt-2 text-3xl font-bold tracking-tight md:text-5xl">Fix checklist</h1>
                            <p className="mt-3 max-w-2xl text-slate-600">
                                Tick each issue once it has been fixed. Use search and filters to focus on a page,
                                category, issue ID, or keyword.
                            </p>
                        </div>
                        <div className="grid grid-cols-3 gap-3 lg:min-w-[360px]">
                            <StatCard label="Fixed" value={done} />
                            <StatCard label="Open" value={open} />
                            <StatCard label="Done" value={`${progress}%`} />
                        </div>
                    </div>
                    <div className="mt-6 h-3 overflow-hidden rounded-full bg-slate-100" aria-label={`Progress: ${progress}%`}>
                        <div
                            className="h-full rounded-full bg-slate-900 transition-all duration-300"
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                </header>

                <Card>
                    <div className="p-4 md:p-5">
                        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                            <label className="relative flex-1">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">⌕</span>
                                <span className="sr-only">Search checklist</span>
                                <input
                                    value={query}
                                    onChange={(event) => setQuery(event.target.value)}
                                    placeholder="Search by page, ID, category, or keyword..."
                                    className="w-full rounded-2xl border border-slate-200 bg-white py-3 pl-10 pr-4 outline-none transition focus:border-slate-400"
                                />
                            </label>
                            <div className="flex flex-wrap gap-2">
                                {(
                                    [
                                        ["all", "All"],
                                        ["open", "Open"],
                                        ["fixed", "Fixed"]
                                    ] as const
                                ).map(([value, label]) => (
                                    <Button key={value} active={mode === value} onClick={() => setMode(value)}>
                                        {label}
                                    </Button>
                                ))}
                                <Button onClick={reset} title="Clear all checked items">
                                    ↺ Reset
                                </Button>
                            </div>
                        </div>
                    </div>
                </Card>

                <section className="grid gap-5" aria-label="Checklist groups">
                    {filteredGroups.map((group) => {
                        const groupDone = group.items.filter((item) => checked[item.id]).length;
                        return (
                            <Card key={group.title}>
                                <div className="flex flex-col gap-3 border-b border-slate-100 p-5 md:flex-row md:items-center md:justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-100 text-lg font-bold text-slate-700">
                                            {group.icon}
                                        </div>
                                        <div>
                                            <h2 className="text-xl font-semibold">{group.title}</h2>
                                            <p className="text-sm text-slate-500">
                                                {groupDone} of {group.items.length} visible items fixed
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="divide-y divide-slate-100">
                                    {group.items.map((item) => {
                                        const isDone = Boolean(checked[item.id]);
                                        return (
                                            <button
                                                key={item.id}
                                                type="button"
                                                onClick={() => toggle(item.id)}
                                                className="flex w-full gap-4 p-5 text-left transition hover:bg-slate-50 focus:bg-slate-50 focus:outline-none"
                                                aria-pressed={isDone}
                                            >
                                                <span
                                                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-sm font-bold ${isDone
                                                            ? "border-slate-900 bg-slate-900 text-white"
                                                            : "border-slate-300 bg-white text-transparent"
                                                        }`}
                                                    aria-hidden="true"
                                                >
                                                    ✓
                                                </span>
                                                <span
                                                    className={`leading-relaxed ${isDone ? "text-slate-400 line-through" : "text-slate-700"
                                                        }`}
                                                >
                                                    {item.text}
                                                </span>
                                            </button>
                                        );
                                    })}
                                </div>
                            </Card>
                        );
                    })}
                </section>

                {filteredGroups.length === 0 && (
                    <div className="rounded-3xl bg-white p-10 text-center shadow-sm">
                        <p className="text-lg font-medium">No matching checklist items</p>
                        <p className="mt-2 text-slate-500">
                            Try a different search term or switch the filter back to All.
                        </p>
                    </div>
                )}
            </div>
        </main>
    );
}
