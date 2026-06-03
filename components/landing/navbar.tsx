"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, X, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { openBookDemoForm } from "@/components/landing/book-demo-modal";

const navLinks = [
  { label: "Platform", href: "#platform" },
  { label: "Use Cases", href: "#use-cases" },
  { label: "Data Sources", href: "#data-sources" },
  { label: "Reports", href: "#reports" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
        ? "bg-[#0e0e11]/80 backdrop-blur-xl border-b border-[#333333]/50"
        : "lg:bg-transparent bg-[#0000009d] backdrop-blur-xl"
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Image
            src={"/img/k2k-horizon-logo-light.svg"}
            alt="logo"
            width={100}
            height={40}
            priority
            onClick={() => router.push("/")}
            className="cursor-pointer"
          />

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-[#ffffffb6] hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <Button
              variant="ghost"
              className="text-[#ffffffb6] hover:text-white hover:bg-white/5"
              onClick={openBookDemoForm}
            >
              Book a Demo
            </Button>
            <Button className="bg-[#7748ff] hover:bg-[#6339e0] text-white"
              onClick={() => router.push("/search")}>
              Try Now
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`lg:hidden py-4 border-t border-[#333333]/50 ${isScrolled ? "" : ""}`}
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm text-[#ffffffb6] hover:text-white transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              {/* <div className="flex flex-col gap-2 mt-4">
                <Button
                  variant="ghost"
                  className="text-[#ffffffb6] hover:text-white hover:bg-white/5 justify-start"
                  onClick={openBookDemoForm}
                >
                  Book a Demo
                </Button>
                <Button className="bg-[#7748ff] hover:bg-[#6339e0] text-white">
                  Try Now
                </Button>
              </div> */}
            </div>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
}
