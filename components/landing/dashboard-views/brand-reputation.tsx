"use client";

import { motion } from "framer-motion";
import { AlertTriangle, Globe, Mail, Zap } from "lucide-react";

const stats = [
  { label: "Active Threats", value: "23", icon: AlertTriangle, color: "#e70000" },
  { label: "Lookalike Domains", value: "156", icon: Globe, color: "#e78300" },
  { label: "Email-Capable", value: "12", icon: Mail, color: "#e6d96b" },
  { label: "Techniques", value: "8", icon: Zap, color: "#7748ff" },
];

const spoofedDomains = [
  { domain: "n0rthstar.io", technique: "Homograph", risk: "critical" },
  { domain: "northstar-login.com", technique: "Phishing", risk: "critical" },
  { domain: "northstarr.io", technique: "Typosquat", risk: "high" },
  { domain: "north-star.io", technique: "Hyphenation", risk: "high" },
];

const keyFindings = [
  { finding: "Phishing campaign targeting users detected", severity: "critical" },
  { finding: "New lookalike domain with active MX records", severity: "critical" },
  { finding: "Brand mentioned in suspicious forum thread", severity: "high" },
  { finding: "Social media impersonation account found", severity: "high" },
];

export function BrandReputationView() {
  return (
    <div className="space-y-6">
      {/* Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-[#222222] rounded-xl p-4 border border-[#333333]"
          >
            <div className="flex items-center gap-2 mb-2">
              <stat.icon className="w-4 h-4" style={{ color: stat.color }} />
              <span className="text-xs text-[#ffffffb6]">{stat.label}</span>
            </div>
            <div className="text-2xl font-bold text-white">{stat.value}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Spoofed Domains List */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-[#222222] rounded-xl p-5 border border-[#333333]"
        >
          <h3 className="text-sm font-medium text-white mb-4">Detected Spoofed Domains</h3>
          <div className="space-y-3">
            {spoofedDomains.map((domain, i) => (
              <motion.div
                key={domain.domain}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.1 }}
                className="flex items-center justify-between py-2 border-b border-[#333333] last:border-0"
              >
                <div className="flex items-center gap-3">
                  <span className="text-sm text-white font-mono">{domain.domain}</span>
                  <span className="px-2 py-0.5 bg-[#7748ff]/10 text-[#a18fff] text-xs rounded">
                    {domain.technique}
                  </span>
                </div>
                <span
                  className={`px-2 py-0.5 text-xs rounded ${
                    domain.risk === "critical"
                      ? "bg-[#e70000]/20 text-[#e70000]"
                      : "bg-[#e78300]/20 text-[#e78300]"
                  }`}
                >
                  {domain.risk}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Key Findings */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="bg-[#222222] rounded-xl p-5 border border-[#333333]"
        >
          <h3 className="text-sm font-medium text-white mb-4">Key Findings</h3>
          <div className="space-y-3">
            {keyFindings.map((item, i) => (
              <motion.div
                key={item.finding}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                className="flex items-start gap-3"
              >
                <div
                  className={`mt-1 w-2 h-2 rounded-full flex-shrink-0 ${
                    item.severity === "critical" ? "bg-[#e70000]" : "bg-[#e78300]"
                  }`}
                />
                <span className="text-sm text-[#ffffffb6] leading-relaxed">{item.finding}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
