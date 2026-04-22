"use client";

import { motion } from "framer-motion";
import { Key, Globe, Server, ChevronRight } from "lucide-react";

const features = [
  {
    icon: Key,
    title: "Credential Exposure",
    description: "Surface breached emails, exposed credentials, leak references, and password reuse indicators tied to your domain.",
    metrics: [
      { label: "Sources Checked", value: "12+" },
      { label: "Avg. Findings", value: "340" },
    ],
    bullets: [
      "Exposed accounts by source",
      "Breach timeline and recurrence",
      "Password risk indicators",
      "Geographic exposure patterns",
    ],
    color: "#e70000",
  },
  {
    icon: Globe,
    title: "Brand Reputation & Spoofing",
    description: "Detect lookalike domains, typosquatting variants, email-capable spoof domains, and reputation threats.",
    metrics: [
      { label: "Techniques", value: "8" },
      { label: "Avg. Variants", value: "156" },
    ],
    bullets: [
      "Spoofing technique analysis",
      "Domain variant monitoring",
      "Reputation and mention clustering",
      "Takedown-focused prioritization",
    ],
    color: "#e78300",
  },
  {
    icon: Server,
    title: "Infrastructure Overview",
    description: "Map subdomains, open ports, exposed services, DNS posture, SSL visibility, and cloud exposure.",
    metrics: [
      { label: "Asset Types", value: "15+" },
      { label: "Scan Depth", value: "Deep" },
    ],
    bullets: [
      "Host and service inventory",
      "Certificate and DNS checks",
      "Cloud/provider distribution",
      "External attack surface mapping",
    ],
    color: "#7748ff",
  },
];

export function FeaturesSection() {
  return (
    <section id="platform" className="relative py-24 bg-[#0e0e11]">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#7748ff]/5 to-transparent" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            What the platform analyzes
          </h2>
          <p className="text-lg text-[#ffffffb6] max-w-2xl mx-auto">
            Comprehensive domain intelligence across three critical dimensions of external risk.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 items-stretch">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="group relative h-full"
            >
              <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: `radial-gradient(circle at center, ${feature.color}10 0%, transparent 70%)`,
                }}
              />
              
              <div className="relative h-full bg-[#18181b] rounded-2xl border border-[#333333] p-6 hover:border-[#7748ff]/50 transition-all duration-300 flex flex-col">
                {/* Icon */}
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                  style={{ backgroundColor: `${feature.color}15` }}
                >
                  <feature.icon className="w-6 h-6" style={{ color: feature.color }} />
                </div>

                {/* Title */}
                <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>

                {/* Description */}
                <p className="text-sm text-[#ffffffb6] mb-4 leading-relaxed">
                  {feature.description}
                </p>

                {/* Bullets */}
                <ul className="space-y-2">
                  {feature.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-center gap-2 text-sm text-[#ffffffb6]">
                      <ChevronRight className="w-3 h-3 text-[#7748ff]" />
                      {bullet}
                    </li>
                  ))}
                </ul>

                {/* Metrics Strip - pushed to bottom with mt-auto */}
                <div className="flex items-center gap-4 pt-4 mt-auto border-t border-[#333333]">
                  {feature.metrics.map((metric) => (
                    <div key={metric.label} className="flex-1">
                      <div className="text-lg font-bold text-white">{metric.value}</div>
                      <div className="text-xs text-[#ffffffb6]">{metric.label}</div>
                    </div>
                  ))}
                </div>

                {/* Hover glow border */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{
                    boxShadow: `inset 0 0 0 1px ${feature.color}40`,
                  }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
