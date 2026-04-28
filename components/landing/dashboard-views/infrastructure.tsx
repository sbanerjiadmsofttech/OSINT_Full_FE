"use client";

import { motion } from "framer-motion";
import { Server, Network, Lock, Globe, Cloud, CheckCircle2, XCircle } from "lucide-react";

const stats = [
  { label: "Subdomains", value: "128", icon: Network, color: "#7748ff" },
  { label: "Hosts Detected", value: "47", icon: Server, color: "#e78300" },
  { label: "Open Services", value: "156", icon: Globe, color: "#a18fff" },
  { label: "SSL Certificates", value: "34", icon: Lock, color: "#4aaf56" },
];

const cloudDistribution = [
  { provider: "AWS", count: 18, percentage: 38 },
  { provider: "Cloudflare", count: 12, percentage: 26 },
  { provider: "Google Cloud", count: 9, percentage: 19 },
  { provider: "Azure", count: 8, percentage: 17 },
];

const securityChecks = [
  { check: "DNSSEC Enabled", status: true },
  { check: "SPF Record", status: true },
  { check: "DMARC Policy", status: true },
  { check: "DKIM Configured", status: true },
  { check: "CAA Record", status: false },
  { check: "MTA-STS", status: false },
];

export function InfrastructureView() {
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
        {/* Cloud Distribution */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-[#222222] rounded-xl p-5 border border-[#333333]"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-white">Cloud Distribution</h3>
            <Cloud className="w-4 h-4 text-[#7748ff]" />
          </div>
          <div className="space-y-3">
            {cloudDistribution.map((provider, i) => (
              <div key={provider.provider} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-[#ffffffb6]">{provider.provider}</span>
                  <span className="text-white">{provider.count} hosts</span>
                </div>
                <motion.div className="h-2 bg-[#333333] rounded-full overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: "linear-gradient(to right, #7748ff, #a18fff)" }}
                    initial={{ width: 0 }}
                    animate={{ width: `${provider.percentage}%` }}
                    transition={{ delay: 0.4 + i * 0.1, duration: 0.5 }}
                  />
                </motion.div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* DNS Security */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="bg-[#222222] rounded-xl p-5 border border-[#333333]"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-white">DNS & Email Security</h3>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-[#4aaf56]">67/100</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {securityChecks.map((check, i) => (
              <motion.div
                key={check.check}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 + i * 0.05 }}
                className="flex items-center gap-2"
              >
                {check.status ? (
                  <CheckCircle2 className="w-4 h-4 text-[#4aaf56]" />
                ) : (
                  <XCircle className="w-4 h-4 text-[#e70000]" />
                )}
                <span className="text-xs text-[#ffffffb6]">{check.check}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
