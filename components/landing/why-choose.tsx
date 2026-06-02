"use client";

import { motion } from "framer-motion";
import { Layers, Target, Users, Scan, Clock, RefreshCw } from "lucide-react";

const values = [
  {
    icon: Layers,
    title: "Multi-source intelligence, one workflow",
    description: "Aggregate findings from 9+ OSINT sources without switching between tools or managing multiple subscriptions.",
  },
  {
    icon: Target,
    title: "From raw signals to clear priorities",
    description: "AI-powered correlation transforms scattered data points into risk-ranked findings with actionable context.",
  },
  {
    icon: Users,
    title: "Built for analysts and executives",
    description: "Technical deep-dives for investigators. Executive summaries for leadership. One platform serves both.",
  },
  {
    icon: Scan,
    title: "Track exposure across all dimensions",
    description: "Credentials, domains, infrastructure — understand your complete external footprint in a single investigation.",
  },
  {
    icon: Clock,
    title: "Faster reporting, less manual pivoting",
    description: "Generate investigation reports in minutes instead of hours. Spend time on analysis, not data collection.",
  },
  {
    icon: RefreshCw,
    title: "Designed for continuous monitoring",
    description: "Set up ongoing domain monitoring to catch new exposures, spoofed domains, and infrastructure changes as they happen.",
  },
];

export function WhyChoose() {
  return (
    <section className="relative py-24 bg-[#0e0e11]">
      <div className="absolute inset-0 bg-gradient-to-b from-[#7748ff]/5 via-transparent to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Why teams choose this platform
          </h2>
          <p className="text-lg text-[#ffffffb6] max-w-2xl mx-auto">
            Purpose-built for security teams that need fast, reliable external intelligence.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {values.map((value, i) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative h-full"
            >
              <div className="h-full bg-[#18181b] rounded-2xl border border-[#333333] p-6 hover:border-[#7748ff]/40 transition-all duration-300">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="w-12 h-12 rounded-xl bg-[#7748ff]/10 flex items-center justify-center mb-4"
                >
                  <value.icon className="w-6 h-6 text-[#7748ff]" />
                </motion.div>

                <h3 className="text-lg font-semibold text-white mb-2">{value.title}</h3>
                <p className="text-sm text-[#ffffffb6] leading-relaxed">{value.description}</p>

                {/* Hover gradient */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-gradient-to-br from-[#7748ff]/5 via-transparent to-transparent" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
