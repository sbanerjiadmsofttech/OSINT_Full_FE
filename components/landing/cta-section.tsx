"use client";

import { motion } from "framer-motion";

import { Button } from "@/components/ui/button";
import { openBookDemoForm } from "@/components/landing/book-demo-modal";

export function CTASection() {
  return (
    <section id="pricing" className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[#0e0e11]">
        <div className="absolute inset-0 bg-gradient-to-r from-[#7748ff]/10 via-transparent to-[#7748ff]/10" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#7748ff]/20 rounded-full blur-[200px]" />
        
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(#7748ff 1px, transparent 1px), linear-gradient(90deg, #7748ff 1px, transparent 1px)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Ready to investigate your{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#a18fff] to-[#7748ff]">
              external footprint?
            </span>
          </h2>
          <p className="text-lg text-[#ffffffb6] mb-10 max-w-2xl mx-auto">
            Start with a domain. Surface the exposures that matter. Prioritize action with confidence.
          </p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap justify-center gap-4"
          >
            <Button
              size="lg"
              className="bg-[#7748ff] hover:bg-[#6339e0] text-white px-8"
            >
              Try Now
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-[#333333] text-white hover:bg-white/5 hover:border-[#7748ff]/50"
              onClick={openBookDemoForm}
            >
              Book a Demo
            </Button>
          </motion.div>


        </motion.div>
      </div>
    </section>
  );
}
