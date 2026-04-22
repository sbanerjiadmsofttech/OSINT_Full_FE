"use client";

import { motion } from "framer-motion";
import { 
  Search, 
  Database, 
  Brain, 
  BarChart3,
  KeyRound,
  Globe,
  Network,
  FileWarning,
  AtSign,
  Server,
  ShieldAlert,
  TrendingUp,
  Building2,
  Lightbulb,
  FileText,
  type LucideIcon
} from "lucide-react";

const steps = [
  {
    icon: Search,
    title: "Enter a domain",
    description: "Input any domain to begin analysis. No agents to install, no configuration required.",
  },
  {
    icon: Database,
    title: "Collect intelligence",
    description: "Aggregate findings from multiple OSINT sources in parallel, covering credentials, reputation, and infrastructure.",
  },
  {
    icon: Brain,
    title: "Correlate and score",
    description: "AI-powered correlation engine connects signals, deduplicates data, and calculates risk scores.",
  },
  {
    icon: BarChart3,
    title: "Generate insights",
    description: "Receive prioritized dashboards, actionable recommendations, and executive-ready reports.",
  },
];

interface RawDataItem {
  label: string;
  icon: LucideIcon;
}

const rawDataTypes: RawDataItem[] = [
  { label: "Breach Records", icon: KeyRound },
  { label: "DNS Records", icon: Globe },
  { label: "Subdomains", icon: Network },
  { label: "Lookalike Domains", icon: FileWarning },
  { label: "Email Patterns", icon: AtSign },
  { label: "Open Ports", icon: Server },
  { label: "SSL Certificates", icon: ShieldAlert },
  { label: "Web Mentions", icon: TrendingUp },
];

interface OutputItem {
  label: string;
  icon: LucideIcon;
}

const outputs: OutputItem[] = [
  { label: "Exposure", icon: ShieldAlert },
  { label: "Reputation", icon: TrendingUp },
  { label: "Infrastructure", icon: Building2 },
  { label: "Recommendations", icon: Lightbulb },
  { label: "Report", icon: FileText },
];

export function HowItWorks() {
  return (
    <section className="relative py-24 bg-[#0e0e11] overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#7748ff]/5 rounded-full blur-[150px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            How it works
          </h2>
          <p className="text-lg text-[#ffffffb6] max-w-2xl mx-auto">
            From domain input to actionable intelligence in four streamlined steps.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative"
            >
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-[60%] w-[80%] h-[2px] bg-gradient-to-r from-[#7748ff]/50 to-transparent" />
              )}

              <div className="relative h-full bg-[#18181b] rounded-2xl border border-[#333333] p-6 hover:border-[#7748ff]/50 transition-colors">
                {/* Step number */}
                <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-[#7748ff] flex items-center justify-center text-sm font-bold text-white">
                  {i + 1}
                </div>

                <div className="w-12 h-12 rounded-xl bg-[#7748ff]/10 flex items-center justify-center mb-4">
                  <step.icon className="w-6 h-6 text-[#7748ff]" />
                </div>

                <h3 className="text-lg font-semibold text-white mb-2">{step.title}</h3>
                <p className="text-sm text-[#ffffffb6] leading-relaxed">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Visual Diagram */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative bg-[#18181b] rounded-2xl border border-[#333333] p-8 md:p-12"
        >
          <div className="grid md:grid-cols-3 gap-8 items-center">
            {/* Raw Data Types */}
            <div className="space-y-3">
              <h4 className="text-sm font-medium text-[#ffffffb6] mb-4 text-center md:text-left">
                Raw Information
              </h4>
              <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                {rawDataTypes.map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.05 }}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-[#222222] rounded-lg border border-[#333333] text-xs text-[#ffffffb6]"
                  >
                    <item.icon className="w-3 h-3 text-[#7748ff]" />
                    {item.label}
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Center - AI Engine */}
            <div className="flex flex-col items-center">
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, type: "spring" }}
                className="relative"
              >
                {/* Glow */}
                <div className="absolute inset-0 bg-[#7748ff]/30 rounded-full blur-2xl" />
                
                {/* Animated Ring */}
                <div className="relative w-36 h-36">
                  {/* Rotating border */}
                  <motion.div
                    className="absolute inset-0 rounded-full"
                    style={{
                      background: "conic-gradient(from 0deg, #7748ff, #a18fff, #4c39ac, #7748ff)",
                      padding: "2px",
                    }}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                  >
                    <div className="w-full h-full rounded-full bg-[#18181b]" />
                  </motion.div>
                  
                  {/* Inner content */}
                  <div className="absolute inset-2 rounded-full bg-[#7748ff]/10 flex flex-col items-center justify-center">
                    <Brain className="w-10 h-10 text-[#7748ff] mb-1" />
                    <span className="text-sm font-medium text-white">AI Engine</span>
                  </div>
                </div>

                {/* Animated connector lines */}
                <motion.div
                  className="absolute top-1/2 -translate-y-1/2 -left-8 w-6 h-0.5 bg-gradient-to-r from-transparent to-[#7748ff]"
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
                <motion.div
                  className="absolute top-1/2 -translate-y-1/2 -right-8 w-6 h-0.5 bg-gradient-to-l from-transparent to-[#7748ff]"
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
                />
                
                {/* Connector dots */}
                <motion.div
                  className="absolute top-1/2 -translate-y-1/2 -left-2 w-2 h-2 bg-[#7748ff] rounded-full"
                  animate={{ scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
                <motion.div
                  className="absolute top-1/2 -translate-y-1/2 -right-2 w-2 h-2 bg-[#7748ff] rounded-full"
                  animate={{ scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
                />
              </motion.div>
              <p className="mt-4 text-xs text-[#ffffffb6] text-center max-w-[200px]">
                Correlation • Summarization • Prioritization
              </p>
            </div>

            {/* Intelligence Outputs */}
            <div className="space-y-3">
              <h4 className="text-sm font-medium text-[#ffffffb6] mb-4 text-center md:text-right">
                Intelligence Outputs
              </h4>
              <div className="flex flex-wrap gap-2 justify-center md:justify-end">
                {outputs.map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.05 }}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-[#7748ff]/10 rounded-lg border border-[#7748ff]/30 text-xs text-[#a18fff]"
                  >
                    <item.icon className="w-3 h-3" />
                    {item.label}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
