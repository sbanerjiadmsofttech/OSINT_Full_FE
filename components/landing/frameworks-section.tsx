"use client";

import { motion } from "framer-motion";
import {
    Layers,
    Shield,
    Radio,
    Gauge,
    Target
} from "lucide-react";

// K2K HORIZON Visual - Ordered list with bars spelling HORIZON from top to bottom
function HorizonVisual() {
    const horizonItems = [
        { letter: "H", label: "Harvestable" },
        { letter: "O", label: "Operable Access" },
        { letter: "R", label: "Reproducible" },
        { letter: "I", label: "Intent-signal" },
        { letter: "Z", label: "Zero-friction Pretext" },
        { letter: "O", label: "Organisational Leverage" },
        { letter: "N", label: "Network Reachability" },
    ];

    return (
        <div className="relative w-full flex flex-col gap-2 py-2">
            {horizonItems.map((item, i) => (
                <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.08 * i }}
                    className="flex items-center gap-3"
                >
                    <span className="w-4 text-xs font-bold text-[#7748ff]">{item.letter}</span>
                    <motion.div
                        className="flex-1 h-6 rounded flex items-center px-3"
                        style={{
                            background: "linear-gradient(to right, #7748ff, #4c39ac, #2d2255)",
                        }}
                        initial={{ opacity: 0, scaleX: 0 }}
                        whileInView={{ opacity: 1, scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.08 * i + 0.1, duration: 0.4, ease: "easeOut" }}
                    >
                        <span className="text-xs text-white font-medium">
                            {item.label}
                        </span>
                    </motion.div>
                </motion.div>
            ))}
        </div>
    );
}

// HIRR Visual - Risk score ring with sparkline
function HIRRVisual() {
    const score = 72;
    const circumference = 2 * Math.PI * 45;
    const offset = circumference - (score / 100) * circumference;

    const sparklineData = [45, 52, 48, 65, 58, 72, 68, 72];
    const maxVal = Math.max(...sparklineData);
    const points = sparklineData
        .map((val, i) => `${(i / (sparklineData.length - 1)) * 100},${100 - (val / maxVal) * 100}`)
        .join(" ");

    const contributors = ["Credential Exposure", "Infrastructure Weakness", "Spoofing Activity"];

    return (
        <div className="flex flex-col items-center gap-3">
            {/* Score Ring */}
            <div className="relative w-28 h-28">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="45" fill="none" stroke="#222222" strokeWidth="6" />
                    <motion.circle
                        cx="50"
                        cy="50"
                        r="45"
                        fill="none"
                        stroke="url(#hirrGradient)"
                        strokeWidth="6"
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        initial={{ strokeDashoffset: circumference }}
                        whileInView={{ strokeDashoffset: offset }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                    />
                    <defs>
                        <linearGradient id="hirrGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#7748ff" />
                            <stop offset="100%" stopColor="#a18fff" />
                        </linearGradient>
                    </defs>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-2xl font-bold text-white">{score}</span>
                    <span className="text-[9px] text-[#ffffffb6] uppercase tracking-wider">HORIZON Index</span>
                </div>
            </div>

            {/* Sparkline */}
            <div className="w-full h-8">
                <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <polyline
                        fill="none"
                        stroke="#7748ff"
                        strokeWidth="2"
                        points={points}
                    />
                    <polyline
                        fill="url(#sparkFill)"
                        stroke="none"
                        points={`0,100 ${points} 100,100`}
                    />
                    <defs>
                        <linearGradient id="sparkFill" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stopColor="#7748ff" stopOpacity="0.3" />
                            <stop offset="100%" stopColor="#7748ff" stopOpacity="0" />
                        </linearGradient>
                    </defs>
                </svg>
            </div>

            {/* Contributor chips */}
            <div className="flex flex-wrap justify-center gap-1.5">
                {contributors.map((c) => (
                    <span key={c} className="px-2 py-0.5 text-[9px] bg-[#7748ff]/10 border border-[#7748ff]/20 rounded text-[#a18fff]">
                        {c}
                    </span>
                ))}
            </div>
        </div>
    );
}

// MITRESight Visual - ATT&CK matrix fragment
function MITRESightVisual() {
    const tactics = [
        { name: "Recon", techniques: 4, priority: "high" },
        { name: "Initial Access", techniques: 3, priority: "critical" },
        { name: "Persistence", techniques: 5, priority: "medium" },
        { name: "Defense Evasion", techniques: 3, priority: "high" },
    ];

    const defenses = ["Monitor", "Detect", "Block", "Respond"];
    const defenseColors = ["#e78300", "#e6d96b", "#e70000", "#4aaf56"];

    return (
        <div className="space-y-4 py-2">
            {/* Mini matrix */}
            <div className="grid grid-cols-4 gap-2">
                {tactics.map((tactic) => (
                    <div key={tactic.name} className="space-y-1.5">
                        <div
                            className={`h-1.5 rounded-full ${tactic.priority === "critical"
                                    ? "bg-[#e70000]"
                                    : tactic.priority === "high"
                                        ? "bg-[#e78300]"
                                        : "bg-[#e6d96b]"
                                }`}
                        />
                        <div className="text-[10px] text-[#ffffffb6] truncate">{tactic.name}</div>
                        {[...Array(tactic.techniques)].map((_, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.05 * i }}
                                className={`h-5 rounded-sm ${tactic.priority === "critical"
                                        ? "bg-[#e70000]/30 border border-[#e70000]/50"
                                        : tactic.priority === "high"
                                            ? "bg-[#e78300]/30 border border-[#e78300]/50"
                                            : "bg-[#e6d96b]/20 border border-[#e6d96b]/30"
                                    }`}
                            />
                        ))}
                    </div>
                ))}
            </div>

            {/* Defense mapping nodes */}
            <div className="flex items-center justify-between pt-3 border-t border-[#333333]">
                {defenses.map((d, i) => (
                    <div key={d} className="flex items-center gap-1.5">
                        <div
                            className="w-2.5 h-2.5 rounded-full"
                            style={{ backgroundColor: defenseColors[i] }}
                        />
                        <span className="text-[10px] text-[#ffffffb6]">{d}</span>
                    </div>
                ))}
            </div>

            <div className="text-[10px] text-[#7748ff] text-center pt-1">
                Threat-informed response mapping
            </div>
        </div>
    );
}

interface FrameworkCardProps {
    name: string;
    shortDesc: string;
    keyPoints: string[];
    value: string;
    visual: React.ReactNode;
    icon: React.ElementType;
}

function FrameworkCard({ name, shortDesc, keyPoints, value, visual, icon: Icon }: FrameworkCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.3 }}
            className="relative group h-full"
        >
            {/* Glow effect on hover */}
            <div className="absolute -inset-px rounded-2xl bg-gradient-to-b from-[#7748ff]/0 via-[#7748ff]/0 to-[#7748ff]/0 group-hover:from-[#7748ff]/20 group-hover:via-[#7748ff]/10 group-hover:to-transparent transition-all duration-500 blur-sm" />

            <div className="relative h-full bg-[#18181b] rounded-2xl border border-[#333333] group-hover:border-[#7748ff]/50 transition-all duration-300 overflow-hidden flex flex-col">
                {/* Header */}
                <div className="p-6 pb-4">
                    <div className="flex items-center gap-2 mb-3">
                        <div className="w-8 h-8 rounded-lg bg-[#7748ff]/10 flex items-center justify-center">
                            <Icon className="w-4 h-4 text-[#7748ff]" />
                        </div>
                        <span className="text-[10px] uppercase tracking-wider text-[#7748ff] font-medium">
                            Proprietary Framework
                        </span>
                    </div>

                    <h3 className="text-xl font-bold text-white mb-3">{name}</h3>
                    <p className="text-sm text-[#ffffffb6] leading-relaxed">{shortDesc}</p>
                </div>

                {/* Visual */}
                <div className="px-6 py-4 border-y border-[#333333]/50 bg-[#0e0e11]/50 h-[280px] flex items-center">
                    <div className="w-full">
                        {visual}
                    </div>
                </div>

                {/* Key Points */}
                <div className="p-6 pt-4 flex-1">
                    <ul className="space-y-2">
                        {keyPoints.map((point, i) => (
                            <li key={i} className="flex items-start gap-2 text-xs text-[#ffffffb6]">
                                <div className="w-1 h-1 rounded-full bg-[#7748ff] mt-1.5 shrink-0" />
                                {point}
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Value strip */}
                <div className="p-4 bg-[#7748ff]/5 border-t border-[#7748ff]/20">
                    <p className="text-xs text-[#a18fff] font-medium">{value}</p>
                </div>
            </div>
        </motion.div>
    );
}

const frameworks: Omit<FrameworkCardProps, "visual">[] = [
    {
        name: "K2K HORIZON™",
        shortDesc: "K2K HORIZON™ is Infosec K2K's intelligence-led exposure framework. It structures external attack surface signals into clear, evidence-backed layers so teams can see where real attack pathways are forming.",
        keyPoints: [
            "Converts scattered security signals into a unified exposure narrative",
            "Uses layered, traceable evidence instead of black-box scoring",
            "Helps teams prioritize remediation based on practical attack relevance",
        ],
        value: "Gives leadership and security teams a clear, defensible picture of where the organization is vulnerable and why.",
        icon: Layers,
    },
    {
        name: "HIRR™",
        shortDesc: "HIRR™ stands for HORIZON Intelligence Risk Rating. It is Infosec K2K's composite risk metric, shown in reports as the HORIZON Index, and designed to quantify overall exposure posture in one board-friendly number.",
        keyPoints: [
            "Summarizes complex risk signals into a single trackable index",
            "Supports trend tracking and risk communication over time",
            "Links score movement to underlying exposure contributors",
        ],
        value: "Enables faster executive decision-making with a credible risk metric that is simple to read and meaningful to act on.",
        icon: Gauge,
    },
    {
        name: "MITRESight™",
        shortDesc: "MITRESight™ provides ATT&CK- and D3FEND-aligned threat intelligence to translate risk findings into practical defensive action. It highlights relevant techniques, likely threat hypotheses, and prioritized response direction.",
        keyPoints: [
            "Maps findings to known adversary behaviors and defensive controls",
            "Prioritizes high-impact scenarios for focused security action",
            "Improves alignment between technical teams and leadership priorities",
        ],
        value: "Turns threat intelligence into focused, actionable defense planning instead of generic recommendations.",
        icon: Target,
    },
];

const flowSteps = [
    {
        icon: Radio,
        title: "Signals",
        caption: "Credential leaks, spoofed domains, infrastructure exposure, public intelligence",
    },
    {
        icon: Layers,
        title: "Framework Logic",
        caption: "Layered exposure modeling, explainable scoring, threat-aligned interpretation",
    },
    {
        icon: Shield,
        title: "Action",
        caption: "Prioritized remediation, executive reporting, focused defensive planning",
    },
];

export function FrameworksSection() {
    return (
        <section className="py-24 relative overflow-hidden">
            {/* Background glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#7748ff]/5 rounded-full blur-3xl pointer-events-none" />

            <div className="container mx-auto px-4 relative z-10">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center max-w-3xl mx-auto mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 text-balance">
                        Proprietary Frameworks That Turn{" "}
                        <span className="text-[#7748ff]">Exposure Into Action</span>
                    </h2>
                    <p className="text-[#ffffffb6] leading-relaxed">
                        Infosec K2K combines three proprietary frameworks that help organizations understand external exposure, quantify cyber risk, and prioritize threat-informed defensive action.
                    </p>
                </motion.div>

                {/* Framework Cards */}
                <div className="grid md:grid-cols-3 gap-6 mb-16">
                    <FrameworkCard {...frameworks[0]} visual={<HorizonVisual />} />
                    <FrameworkCard {...frameworks[1]} visual={<HIRRVisual />} />
                    <FrameworkCard {...frameworks[2]} visual={<MITRESightVisual />} />
                </div>

                {/* Flow Connector Strip */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="relative bg-[#18181b] rounded-2xl border border-[#333333] p-8"
                >
                    <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                        {flowSteps.map((step, i) => (
                            <div key={step.title} className="flex items-center gap-4 md:gap-8">
                                <div className="flex flex-col items-center text-center max-w-[200px]">
                                    <div className="w-12 h-12 rounded-xl bg-[#7748ff]/10 flex items-center justify-center mb-3">
                                        <step.icon className="w-6 h-6 text-[#7748ff]" />
                                    </div>
                                    <h4 className="text-sm font-semibold text-white mb-1">{step.title}</h4>
                                    <p className="text-xs text-[#ffffffb6]">{step.caption}</p>
                                </div>
                                {i < flowSteps.length - 1 && (
                                    <motion.div
                                        className="hidden md:block w-16 h-0.5 bg-gradient-to-r from-[#7748ff] to-[#7748ff]/30"
                                        initial={{ scaleX: 0 }}
                                        whileInView={{ scaleX: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.3 + i * 0.2 }}
                                    />
                                )}
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Highlight Banner */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                    className="mt-12 relative"
                >
                    <div className="absolute -inset-px rounded-xl bg-gradient-to-r from-[#7748ff]/30 via-[#7748ff]/10 to-[#7748ff]/30 blur-sm" />
                    <div className="relative bg-[#18181b] rounded-xl border border-[#7748ff]/30 px-6 py-4 text-center">
                        <p className="text-sm text-[#a18fff] font-medium">
                            Not just more OSINT data — a defensible way to interpret it.
                        </p>
                    </div>
                </motion.div>

                {/* Legal Microcopy */}
                <p className="mt-8 text-[10px] text-[#ffffff40] text-center max-w-4xl mx-auto leading-relaxed">
                    K2K HORIZON™, HIRR™, and MITRESight™ are proprietary to Infosec K2K Ltd. HORIZON Index is the customer-facing label for the HORIZON Intelligence Risk Rating (HIRR™). MITRE ATT&CK® and MITRE D3FEND™ are MITRE projects; MITRESight™ is an Infosec K2K proprietary framework aligned to them.
                </p>
            </div>
        </section>
    );
}
