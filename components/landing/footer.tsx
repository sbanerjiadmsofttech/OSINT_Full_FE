"use client";

import { motion } from "framer-motion";
import { Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openBookDemoForm } from "@/components/landing/book-demo-modal";

const productLinks = [
  { label: "Platform Overview", href: "#platform" },
  { label: "Credential Exposure", href: "#reports" },
  { label: "Brand Reputation", href: "#reports" },
  { label: "Infrastructure", href: "#reports" },
  { label: "Data Sources", href: "#data-sources" },
  { label: "Pricing", href: "#pricing" },
];

const useCaseLinks = [
  { label: "Third-Party Risk", href: "#use-cases" },
  { label: "Brand Protection", href: "#use-cases" },
  { label: "Attack Surface", href: "#use-cases" },
  { label: "Credential Monitoring", href: "#use-cases" },
];

const resourceLinks = [
  { label: "Documentation", href: "#" },
  { label: "API Reference", href: "#" },
  { label: "Blog", href: "#" },
  { label: "Security", href: "#" },
];

const companyLinks = [
  { label: "About", href: "#" },
  { label: "Careers", href: "#" },
  { label: "Contact", href: "#" },
  { label: "Privacy", href: "#" },
];

export function Footer() {
  return (
    <footer className="relative bg-[#0a0a0c] border-t border-[#333333]/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main footer content */}
        <div className="py-16 grid grid-cols-2 md:grid-cols-6 gap-8">
          {/* Brand column */}
          <div className="col-span-2">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="mb-6"
            >
              <a href="#" className="flex items-center gap-2 group">
                <div className="relative">
                  <div className="absolute inset-0 bg-[#7748ff] blur-lg opacity-50 group-hover:opacity-75 transition-opacity" />
                  <Shield className="w-8 h-8 text-[#7748ff] relative" />
                </div>
                <span className="text-xl font-bold text-white">K2K Discovery</span>
              </a>
            </motion.div>
            <p className="text-sm text-[#ffffffb6] mb-6 max-w-xs leading-relaxed">
              External intelligence for domains, brands, and attack surfaces. Surface exposures. Prioritize risk. Act with confidence.
            </p>
            <Button
              className="bg-[#7748ff] hover:bg-[#6339e0] text-white"
              onClick={openBookDemoForm}
            >
              Book a Demo
            </Button>
          </div>

          {/* Product links */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Product</h4>
            <ul className="space-y-3">
              {productLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-[#ffffffb6] hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Use Cases links */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Use Cases</h4>
            <ul className="space-y-3">
              {useCaseLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-[#ffffffb6] hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources links */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Resources</h4>
            <ul className="space-y-3">
              {resourceLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-[#ffffffb6] hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company links */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Company</h4>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-[#ffffffb6] hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="py-6 border-t border-[#333333]/50 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-[#ffffffb6]">
            © {new Date().getFullYear()} K2K Discovery. All rights reserved.
          </p>
          <p className="text-sm text-[#ffffffb6]">
            External intelligence for domains, brands, and attack surfaces.
          </p>
        </div>
      </div>
    </footer>
  );
}
