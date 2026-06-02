"use client";

import { motion } from "framer-motion";
import { Key, ShieldAlert, AlertTriangle, Lock, TrendingUp } from "lucide-react";

const stats = [
  { label: "Breached Accounts", value: "247", icon: Key, color: "#e70000" },
  { label: "Total Exposures", value: "1,892", icon: ShieldAlert, color: "#e78300" },
  { label: "Critical Risk", value: "34", icon: AlertTriangle, color: "#e70000" },
  { label: "Password Exposed", value: "156", icon: Lock, color: "#e6d96b" },
];

const keyFindings = [
  { finding: "Password reuse detected across 34 accounts", severity: "critical" },
  { finding: "Plaintext credentials found in 12 breaches", severity: "critical" },
  { finding: "Corporate emails exposed in LinkedIn breach", severity: "high" },
  { finding: "Admin credentials found in dark web dump", severity: "high" },
];

export function CredentialExposureView() {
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
        {/* Activity Chart */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-[#222222] rounded-xl p-5 border border-[#333333]"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-white">Exposure Activity</h3>
            <TrendingUp className="w-4 h-4 text-[#e70000]" />
          </div>
          <div className="h-36 flex items-end gap-2">
            {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 88].map((height, i) => (
              <motion.div
                key={i}
                className="flex-1 rounded-t"
                style={{
                  background: `linear-gradient(to top, #7748ff, #e70000)`,
                  opacity: 0.6 + (height / 100) * 0.4,
                }}
                initial={{ height: 0 }}
                animate={{ height: `${height}%` }}
                transition={{ delay: 0.5 + i * 0.05 }}
              />
            ))}
          </div>
          <div className="flex justify-between mt-2 text-xs text-[#ffffffb6]">
            <span>Jan</span>
            <span>Dec</span>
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
