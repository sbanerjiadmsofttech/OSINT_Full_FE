"use client";

import { motion } from "framer-motion";
import { Play, Search, Globe, AlertTriangle, Server, Key } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnimatedCounter } from "./animated-counter";
import { RiskScoreRing } from "./risk-score-ring";
import { MiniChart } from "./mini-chart";
import { WorldMap } from "./world-map";
import { useRouter } from "next/navigation";

const sourceBadges = [
  "Breach Data",
  "DNS Intel",
  "Port Scans",
  "SSL Certs",
  "Lookalikes",
  "Web Mentions",
];

const findings = [
  { type: "critical", text: "admin@acme.com exposed in 3 breaches", time: "2m ago" },
  { type: "high", text: "acme-login.com spoofed domain active", time: "5m ago" },
  { type: "medium", text: "Port 22 exposed on 3.14.159.26", time: "8m ago" },
  { type: "low", text: "SSL certificate expires in 14 days", time: "12m ago" },
];

export function Hero() {
  const router = useRouter();
  return (
    <section className="relative min-h-screen pt-32 pb-20 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[#0e0e11]">
        {/* Gradient Orbs */}
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-[#7748ff]/20 rounded-full blur-[150px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-[#4c39ac]/20 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: "1s" }} />

        {/* Grid Pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(#7748ff 1px, transparent 1px), linear-gradient(90deg, #7748ff 1px, transparent 1px)`,
            backgroundSize: "50px 50px",
          }}
        />

        {/* Scanline Effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-b from-transparent via-[#7748ff]/5 to-transparent h-[2px]"
          animate={{ top: ["0%", "100%"] }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
            >
              See what the internet{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#a18fff] via-[#7748ff] to-[#4c39ac]">
                already knows
              </span>{" "}
              about your domain.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-lg text-[#ffffffb6] mb-8 leading-relaxed max-w-xl"
            >
              Uncover exposed credentials, spoofed lookalikes, risky infrastructure,
              public reputation signals, and attack surface weaknesses — powered by
              multi-source OSINT and automated analysis.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap gap-4 mb-8"
            >
              <Button
                size="lg"
                className="bg-[#7748ff] hover:bg-[#6339e0] text-white px-8"
                onClick={() => router.push("/search")}
              >
                Try Now
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-[--theme-color] text-[#ffffff] hover:bg-white/5 hover:border-[--theme-color]/50 hover:text-[--theme-color]"
                onClick={() => router.push("/search")}
              >
                <Play className="w-4 h-4 mr-2" />
                Watch Platform Tour
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap items-center gap-4 text-sm text-[#ffffffb6]"
            >
              <span className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-[#4aaf56]" />
                Free + paid intelligence sources
              </span>
              <span className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-[#7748ff]" />
                Analyst-ready dashboards
              </span>
              <span className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-[#a18fff]" />
                Executive-ready reports
              </span>
            </motion.div>
          </motion.div>

          {/* Right Column - Animated Dashboard Preview */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            {/* Glow Effect */}
            <div className="absolute -inset-4 bg-gradient-to-r from-[#7748ff]/20 via-[#4c39ac]/10 to-transparent rounded-3xl blur-2xl" />

            {/* Dashboard Container */}
            <div className="relative bg-[#18181b] rounded-2xl border border-[#333333] overflow-hidden shadow-2xl">
              {/* Header */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-[#333333]">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#e70000]" />
                  <div className="w-3 h-3 rounded-full bg-[#e78300]" />
                  <div className="w-3 h-3 rounded-full bg-[#4aaf56]" />
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 bg-[#222222] rounded-lg border border-[#333333]">
                  <Search className="w-3.5 h-3.5 text-[#ffffffb6]" />
                  <span className="text-sm text-white">acme.com</span>
                </div>
                <div className="text-xs text-[#ffffffb6]">Live Analysis</div>
              </div>

              {/* Dashboard Content */}
              <div className="p-4 space-y-4">
                {/* Top Stats Row */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                  <StatCard
                    icon={<Key className="w-4 h-4 text-[#e70000]" />}
                    label="Exposed Accounts"
                    value={247}
                    delay={0.5}
                  />
                  <StatCard
                    icon={<Globe className="w-4 h-4 text-[#e78300]" />}
                    label="Spoofed Domains"
                    value={18}
                    delay={0.6}
                  />
                  <StatCard
                    icon={<Server className="w-4 h-4 text-[#7748ff]" />}
                    label="Internet Hosts"
                    value={56}
                    delay={0.7}
                  />
                  <StatCard
                    icon={<AlertTriangle className="w-4 h-4 text-[#e70000]" />}
                    label="Critical Findings"
                    value={12}
                    delay={0.8}
                  />
                </div>

                {/* Middle Row */}
                <div className="grid grid-cols-3 gap-3">
                  {/* Risk Score */}
                  <div className="bg-[#222222] rounded-xl p-4 border border-[#333333]">
                    <div className="text-xs text-[#ffffffb6] mb-2">Risk Score</div>
                    <RiskScoreRing score={78} />
                  </div>

                  {/* Activity Chart */}
                  <div className="col-span-2 bg-[#222222] rounded-xl p-4 border border-[#333333]">
                    <div className="text-xs text-[#ffffffb6] mb-2">Exposure Activity</div>
                    <MiniChart />
                  </div>
                </div>

                {/* Findings Table */}
                <div className="bg-[#222222] rounded-xl border border-[#333333] overflow-hidden">
                  <div className="px-3 py-2 border-b border-[#333333]">
                    <span className="text-xs text-[#ffffffb6]">Recent Findings</span>
                  </div>
                  <div className="divide-y divide-[#333333]">
                    {findings.map((finding, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 1 + i * 0.1 }}
                        className="px-3 py-2 flex items-center justify-between"
                      >
                        <div className="flex items-center gap-2">
                          <div
                            className={`w-2 h-2 rounded-full ${finding.type === "critical"
                              ? "bg-[#e70000]"
                              : finding.type === "high"
                                ? "bg-[#e78300]"
                                : finding.type === "medium"
                                  ? "bg-[#e6d96b]"
                                  : "bg-[#4aaf56]"
                              } animate-pulse`}
                          />
                          <span className="text-xs text-white truncate max-w-[200px]">
                            {finding.text}
                          </span>
                        </div>
                        <span className="text-xs text-[#ffffffb6]">{finding.time}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* World Map */}
                <div className="bg-[#222222] rounded-xl p-4 border border-[#333333]">
                  <div className="text-xs text-[#ffffffb6] mb-2">Geographic Distribution</div>
                  <WorldMap />
                </div>

                {/* Source Badges */}
                <div className="flex flex-wrap gap-2">
                  {sourceBadges.map((badge, i) => (
                    <motion.div
                      key={badge}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 1.5 + i * 0.1 }}
                      className="px-2 py-1 bg-[#7748ff]/10 border border-[#7748ff]/30 rounded text-xs text-[#a18fff]"
                    >
                      {badge}
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Ambient Glow Edge */}
              <div className="absolute top-0 right-0 w-1 h-full bg-gradient-to-b from-[#7748ff]/50 via-transparent to-[#7748ff]/50" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function StatCard({
  icon,
  label,
  value,
  delay,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="bg-[#222222] rounded-xl p-3 border border-[#333333]"
    >
      <div className="flex items-center gap-2 mb-1">
        {icon}
        <span className="text-xs text-[#ffffffb6]">{label}</span>
      </div>
      <div className="text-xl font-bold text-white">
        <AnimatedCounter value={value} delay={delay} />
      </div>
    </motion.div>
  );
}
