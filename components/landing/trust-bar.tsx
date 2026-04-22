"use client";

import { motion } from "framer-motion";

const teams = [
  "SOC Teams",
  "MSSPs",
  "Threat Intelligence",
  "Red Teams",
  "Brand Protection",
  "Enterprise Security",
];

export function TrustBar() {
  return (
    <section className="relative py-12 border-y border-[#333333]/50 bg-[#0e0e11]/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="text-sm text-[#ffffffb6] mb-8">
            Built for teams that need fast, actionable external intelligence.
          </p>
          
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
            {teams.map((team, i) => (
              <motion.div
                key={team}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-2"
              >
                <div className="w-8 h-8 rounded bg-[#222222] border border-[#333333] flex items-center justify-center">
                  <div className="w-4 h-4 rounded bg-[#7748ff]/20" />
                </div>
                <span className="text-sm text-[#ffffffb6] font-medium">{team}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
