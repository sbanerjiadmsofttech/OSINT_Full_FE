"use client";

import { motion } from "framer-motion";
import { FileText, Layout, BarChart3, Lightbulb, Download, ShieldCheck } from "lucide-react";

const outputs = [
  {
    icon: FileText,
    title: "Executive summary",
    description: "Leadership-ready overview with risk scores, key findings, and strategic recommendations.",
  },
  {
    icon: Layout,
    title: "Analyst investigation workspace",
    description: "Deep-dive dashboards with filterable tables, charts, and evidence drill-downs.",
  },
  {
    icon: BarChart3,
    title: "Exposure and risk scoring",
    description: "Quantified risk metrics with severity rankings and trend analysis.",
  },
  {
    icon: Lightbulb,
    title: "Recommendation plans",
    description: "Prioritized action items with remediation guidance and impact assessment.",
  },
  {
    icon: Download,
    title: "Downloadable report",
    description: "Export-ready PDF and JSON reports for documentation and compliance.",
  },
  {
    icon: ShieldCheck,
    title: "Evidence-backed findings",
    description: "Every finding linked to source data for verification and audit trails.",
  },
];

export function OutputsSection() {
  return (
    <section className="relative py-24 bg-[#0e0e11]">
      <div className="absolute inset-0 bg-gradient-to-t from-[#7748ff]/5 via-transparent to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Outputs your team can act on
          </h2>
          <p className="text-lg text-[#ffffffb6] max-w-2xl mx-auto">
            Move from scattered OSINT to decision-ready intelligence in minutes.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {outputs.map((output, i) => (
            <motion.div
              key={output.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative group h-full"
            >
              <div className="flex items-start gap-4 p-5 bg-[#18181b] rounded-xl border border-[#333333] hover:border-[#7748ff]/40 transition-all duration-300 h-full">
                <div className="w-10 h-10 rounded-lg bg-[#7748ff]/10 flex items-center justify-center flex-shrink-0">
                  <output.icon className="w-5 h-5 text-[#7748ff]" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-white mb-1">{output.title}</h3>
                  <p className="text-sm text-[#ffffffb6] leading-relaxed">{output.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Visual connector */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-16 flex justify-center"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-[#7748ff]/20 blur-xl rounded-full" />
            <div className="relative px-6 py-3 bg-[#18181b] rounded-full border border-[#7748ff]/30 text-sm text-[#a18fff]">
              All outputs export to PDF, JSON, and integrations
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
