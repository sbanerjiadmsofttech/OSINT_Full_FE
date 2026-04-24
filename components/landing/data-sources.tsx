"use client";

import { motion } from "framer-motion";
import {
  Database,
  ArrowRight,
  Zap,
  Key,
  Globe,
  Network,
  FileText,
  Shield,
  Search,
  Server,
  Mail,
  Building2
} from "lucide-react";

const rawDataTypes = [
  {
    category: "Credential & Breach Data",
    icon: Key,
    color: "#e70000",
    rawInputs: [
      "Email/password pairs from breach compilations",
      "Hashed and plaintext credential dumps",
      "Account presence in known leaks",
      "Breach metadata and timestamps",
    ],
    intelligenceOutputs: [
      "Credential exposure severity scores",
      "Exposed accounts inventory",
      "Breach timeline analysis",
      "Password pattern vulnerabilities",
    ],
  },
  {
    category: "Internet-Facing Infrastructure",
    icon: Globe,
    color: "#7748ff",
    rawInputs: [
      "Open ports and running services",
      "SSL/TLS certificate details",
      "Banner grabbing responses",
      "IP geolocation and ASN data",
    ],
    intelligenceOutputs: [
      "Attack surface inventory",
      "Certificate expiration alerts",
      "Misconfiguration detection",
      "Geographic risk distribution",
    ],
  },
  {
    category: "DNS & Subdomain Records",
    icon: Network,
    color: "#4aaf56",
    rawInputs: [
      "A, CNAME, MX, TXT records",
      "Subdomain enumeration results",
      "Zone transfer attempts",
      "Historical DNS changes",
    ],
    intelligenceOutputs: [
      "Complete subdomain inventory",
      "Dangling DNS vulnerabilities",
      "Email security posture (SPF/DKIM/DMARC)",
      "Shadow IT detection",
    ],
  },
  {
    category: "Domain Reputation Signals",
    icon: Shield,
    color: "#e78300",
    rawInputs: [
      "Malware association flags",
      "Phishing campaign references",
      "Blacklist presence data",
      "Community threat verdicts",
    ],
    intelligenceOutputs: [
      "Domain risk scoring",
      "Malicious activity alerts",
      "Reputation trend analysis",
      "Third-party risk indicators",
    ],
  },
  {
    category: "Lookalike & Typosquat Domains",
    icon: Search,
    color: "#e6d96b",
    rawInputs: [
      "Typosquatting permutations",
      "Homograph attack variants",
      "Newly registered lookalikes",
      "Email-capable spoofed domains",
    ],
    intelligenceOutputs: [
      "Brand impersonation threats",
      "Phishing domain watchlist",
      "Spoofing technique breakdown",
      "Takedown priority queue",
    ],
  },
  {
    category: "Public Web & Mentions",
    icon: FileText,
    color: "#a18fff",
    rawInputs: [
      "News article references",
      "Social media mentions",
      "Paste site appearances",
      "Dark web forum chatter",
    ],
    intelligenceOutputs: [
      "Reputation monitoring alerts",
      "Data leak early warnings",
      "Brand sentiment tracking",
      "Threat actor discussions",
    ],
  },
];

const transformationSteps = [
  { icon: Database, label: "Raw Data Collection", desc: "Multi-source data ingestion" },
  { icon: Zap, label: "Normalization", desc: "Schema standardization" },
  { icon: Server, label: "Correlation", desc: "Cross-source linking" },
  { icon: Shield, label: "Intelligence", desc: "Actionable insights" },
];

export function DataSources() {
  return (
    <section id="data-sources" className="relative py-24 bg-[#0e0e11]">
      <div className="absolute inset-0 bg-gradient-to-t from-[#7748ff]/5 via-transparent to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 text-balance">
            From raw data to actionable intelligence
          </h2>
          <p className="text-lg text-[#ffffffb6] max-w-2xl mx-auto text-pretty">
            We aggregate diverse data types from the open internet and transform them into security insights your team can act on.
          </p>
        </motion.div>

        {/* Transformation Pipeline Visual */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4">
            {transformationSteps.map((step, i) => (
              <div key={step.label} className="flex items-center gap-2 sm:gap-4">
                <div className="flex flex-col items-center gap-2">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-[#18181b] border border-[#333333] flex items-center justify-center">
                    <step.icon className="w-6 h-6 sm:w-7 sm:h-7 text-[#7748ff]" />
                  </div>
                  <div className="text-center">
                    <p className="text-xs sm:text-sm font-medium text-white">{step.label}</p>
                    <p className="text-[10px] sm:text-xs text-[#ffffffb6] hidden sm:block">{step.desc}</p>
                  </div>
                </div>
                {i < transformationSteps.length - 1 && (
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 text-[#7748ff]/50 shrink-0" />
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Data Type Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
          {rawDataTypes.map((dataType, i) => (
            <motion.div
              key={dataType.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="group relative h-full"
            >
              <div className="h-full bg-[#18181b] rounded-2xl border border-[#333333] p-5 hover:border-[#7748ff]/40 transition-all duration-300">
                {/* Header */}
                <div className="flex items-center gap-3 mb-5">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                    style={{ backgroundColor: `${dataType.color}15` }}
                  >
                    <dataType.icon className="w-5 h-5" style={{ color: dataType.color }} />
                  </div>
                  <h3 className="text-sm font-semibold text-white leading-tight">{dataType.category}</h3>
                </div>

                {/* Raw Inputs */}
                <div className="mb-5">
                  <div className="flex items-center gap-2 mb-3">
                    <Database className="w-3.5 h-3.5 text-[#ffffffb6]" />
                    <h4 className="text-xs font-medium text-[#ffffffb6] uppercase tracking-wider">
                      Raw Data Collected
                    </h4>
                  </div>
                  <ul className="space-y-1.5">
                    {dataType.rawInputs.map((item) => (
                      <li key={item} className="text-xs text-[#ffffffb6] flex items-start gap-2">
                        <div className="w-1 h-1 rounded-full bg-[#333333] mt-1.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Arrow Divider */}
                <div className="flex items-center gap-2 mb-5">
                  <div className="flex-1 h-px bg-gradient-to-r from-transparent via-[#7748ff]/30 to-transparent" />
                  <ArrowRight className="w-4 h-4 text-[#7748ff]" />
                  <div className="flex-1 h-px bg-gradient-to-r from-transparent via-[#7748ff]/30 to-transparent" />
                </div>

                {/* Intelligence Outputs */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Zap className="w-3.5 h-3.5 text-[#7748ff]" />
                    <h4 className="text-xs font-medium text-[#7748ff] uppercase tracking-wider">
                      Intelligence Output
                    </h4>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {dataType.intelligenceOutputs.map((item) => (
                      <span
                        key={item}
                        className="px-2 py-1 text-xs bg-[#7748ff]/10 rounded border border-[#7748ff]/20 text-white"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Hover glow */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: `radial-gradient(circle at center, ${dataType.color}08 0%, transparent 70%)`,
                  }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <p className="text-sm text-[#ffffffb6] max-w-xl mx-auto">
            Our intelligence pipeline continuously monitors <span className="text-white font-medium">50+ data categories</span> across the open, deep, and dark web to build a comprehensive view of your external attack surface.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
