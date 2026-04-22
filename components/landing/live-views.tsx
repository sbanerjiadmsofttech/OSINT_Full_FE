"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Key, Globe, Server } from "lucide-react";
import { CredentialExposureView } from "./dashboard-views/credential-exposure";
import { BrandReputationView } from "./dashboard-views/brand-reputation";
import { InfrastructureView } from "./dashboard-views/infrastructure";

const tabs = [
  { id: "credentials", label: "Credential Exposure", icon: Key },
  { id: "brand", label: "Brand Reputation", icon: Globe },
  { id: "infrastructure", label: "Infrastructure Overview", icon: Server },
];

export function LiveViews() {
  const [activeTab, setActiveTab] = useState("credentials");

  return (
    <section id="reports" className="relative py-24 bg-[#0e0e11] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[#7748ff]/10 rounded-full blur-[200px]" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-[#4c39ac]/10 rounded-full blur-[150px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Live intelligence views
          </h2>
          <p className="text-lg text-[#ffffffb6] max-w-2xl mx-auto">
            Analyst-grade dashboards for every investigation dimension.
          </p>
        </motion.div>

        {/* Tabs */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex bg-[#18181b] rounded-xl border border-[#333333] p-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  activeTab === tab.id
                    ? "text-white"
                    : "text-[#ffffffb6] hover:text-white"
                }`}
              >
                {activeTab === tab.id && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-[#7748ff]/20 border border-[#7748ff]/40 rounded-lg"
                    transition={{ type: "spring", duration: 0.5 }}
                  />
                )}
                <tab.icon className="w-4 h-4 relative z-10" />
                <span className="relative z-10 hidden sm:inline">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Dashboard Preview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          {/* Glow effect */}
          <div className="absolute -inset-4 bg-gradient-to-r from-[#7748ff]/10 via-[#4c39ac]/5 to-[#7748ff]/10 rounded-3xl blur-xl" />

          {/* Container */}
          <div className="relative bg-[#18181b] rounded-2xl border border-[#333333] overflow-hidden shadow-2xl">
            {/* Window chrome */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-[#333333] bg-[#222222]">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#e70000]/80" />
                <div className="w-3 h-3 rounded-full bg-[#e78300]/80" />
                <div className="w-3 h-3 rounded-full bg-[#4aaf56]/80" />
              </div>
              <div className="text-xs text-[#ffffffb6]">northstar.io — Intelligence Report</div>
              <div className="w-16" />
            </div>

            {/* Content */}
            <div className="p-4 md:p-6 min-h-[380px]">
              <AnimatePresence mode="wait">
                {activeTab === "credentials" && (
                  <motion.div
                    key="credentials"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <CredentialExposureView />
                  </motion.div>
                )}
                {activeTab === "brand" && (
                  <motion.div
                    key="brand"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <BrandReputationView />
                  </motion.div>
                )}
                {activeTab === "infrastructure" && (
                  <motion.div
                    key="infrastructure"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <InfrastructureView />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Ambient edge glow */}
            <div className="absolute top-0 right-0 w-[2px] h-full bg-gradient-to-b from-[#7748ff]/50 via-[#7748ff]/20 to-[#7748ff]/50" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
