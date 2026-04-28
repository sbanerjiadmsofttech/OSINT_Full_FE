"use client";

import { motion } from "framer-motion";
import { Building2, Shield, Globe, Key, ArrowRight } from "lucide-react";

const useCases = [
  {
    icon: Building2,
    title: "Third-party risk reviews",
    audience: "Security teams evaluating vendors, partners, or acquisition targets",
    investigates: "Domain reputation, credential exposure, infrastructure posture, and public risk signals",
    outputs: "Risk assessment reports, due diligence documentation, comparative analysis",
    color: "#7748ff",
  },
  {
    icon: Shield,
    title: "Brand impersonation investigations",
    audience: "Brand protection teams, fraud investigators, and legal departments",
    investigates: "Spoofed domains, typosquatting variants, email-capable lookalikes, and phishing infrastructure",
    outputs: "Takedown evidence packages, domain monitoring alerts, impersonation trend analysis",
    color: "#e78300",
  },
  {
    icon: Globe,
    title: "External attack surface assessments",
    audience: "Red teams, penetration testers, and security architects",
    investigates: "Subdomains, exposed services, open ports, SSL posture, and cloud asset distribution",
    outputs: "Attack surface inventories, infrastructure maps, vulnerability prioritization",
    color: "#4aaf56",
  },
  {
    icon: Key,
    title: "Credential leak monitoring",
    audience: "SOC analysts, identity teams, and incident responders",
    investigates: "Breached corporate credentials, exposure timelines, password patterns, and leak sources",
    outputs: "Exposure alerts, identity risk reports, breach response documentation",
    color: "#e70000",
  },
];

export function UseCases() {
  return (
    <section id="use-cases" className="relative py-24 bg-[#0e0e11]">
      <div className="absolute inset-0">
        <div className="absolute bottom-0 left-1/3 w-[500px] h-[500px] bg-[#7748ff]/10 rounded-full blur-[200px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Built for critical use cases
          </h2>
          <p className="text-lg text-[#ffffffb6] max-w-2xl mx-auto">
            Purpose-built workflows for the investigations security teams run every day.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 items-stretch">
          {useCases.map((useCase, i) => (
            <motion.div
              key={useCase.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative h-full"
            >
              <div className="h-full bg-[#18181b] rounded-2xl border border-[#333333] overflow-hidden hover:border-[#7748ff]/40 transition-all duration-300">
                {/* Header */}
                <div
                  className="px-6 py-4 border-b border-[#333333]"
                  style={{ background: `linear-gradient(to right, ${useCase.color}10, transparent)` }}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: `${useCase.color}15` }}
                    >
                      <useCase.icon className="w-5 h-5" style={{ color: useCase.color }} />
                    </div>
                    <h3 className="text-lg font-semibold text-white">{useCase.title}</h3>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                  <div>
                    <h4 className="text-xs font-medium text-[#7748ff] uppercase tracking-wider mb-1">
                      Who it&apos;s for
                    </h4>
                    <p className="text-sm text-[#ffffffb6]">{useCase.audience}</p>
                  </div>

                  <div>
                    <h4 className="text-xs font-medium text-[#7748ff] uppercase tracking-wider mb-1">
                      What you investigate
                    </h4>
                    <p className="text-sm text-[#ffffffb6]">{useCase.investigates}</p>
                  </div>

                  <div>
                    <h4 className="text-xs font-medium text-[#7748ff] uppercase tracking-wider mb-1">
                      What you get
                    </h4>
                    <p className="text-sm text-[#ffffffb6]">{useCase.outputs}</p>
                  </div>

                  <div className="pt-2">
                    <button className="flex items-center gap-2 text-sm text-[#7748ff] hover:text-[#a18fff] transition-colors group/btn">
                      Learn more
                      <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>

                {/* Edge glow on hover */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ boxShadow: `inset 0 0 0 1px ${useCase.color}30` }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
