"use client";

import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What does the platform analyze from a domain?",
    answer: "The platform analyzes three core dimensions: credential exposure (breached accounts, leaked passwords, exposure timelines), brand reputation (spoofed domains, typosquatting variants, phishing infrastructure), and infrastructure (subdomains, open ports, exposed services, SSL posture, DNS configuration). All findings are correlated and scored for risk prioritization.",
  },
  {
    question: "Which intelligence sources are used?",
    answer: "We aggregate data from 9+ premium OSINT sources including DeHashed for credential exposure, Have I Been Pwned for breach intelligence, Shodan for internet exposure, VirusTotal for reputation signals, dnstwist for spoofing detection, OWASP Amass for attack surface mapping, Apollo for enrichment, and Scrapingdog for public web collection. OpenAI powers our correlation and summarization layer.",
  },
  {
    question: "Is this built for analysts or leadership teams?",
    answer: "Both. The platform provides deep-dive investigation workspaces with filterable tables, raw data access, and technical details for security analysts. Simultaneously, it generates executive summaries, risk scores, and visual reports designed for leadership communication and board-level reporting.",
  },
  {
    question: "Can the platform help detect spoofed domains?",
    answer: "Yes, spoofing detection is a core capability. We identify typosquatting variants, homograph attacks, TLD manipulations, hyphenation abuse, and other brand impersonation techniques. Each variant is checked for active infrastructure, email capability (MX records), and registrar information to support takedown prioritization.",
  },
  {
    question: "Does it support credential exposure use cases?",
    answer: "Absolutely. We surface breached corporate credentials, track exposure timelines, identify password patterns and reuse, map geographic distribution of exposures, and provide MITRE ATT&CK context. All findings link back to original breach sources for verification and remediation tracking.",
  },
  {
    question: "Can I export results into a report?",
    answer: "Yes. Every investigation can be exported as a comprehensive PDF report suitable for executive briefings, compliance documentation, or third-party risk reviews. Raw data exports in JSON format are also available for integration with your existing security tooling and SIEM platforms.",
  },
  {
    question: "Is it suited for continuous monitoring?",
    answer: "Yes. Beyond one-time investigations, you can configure continuous monitoring for any domain. The platform will alert you to new credential exposures, newly registered spoofed domains, infrastructure changes, and emerging risk signals. Monitoring frequency and alert thresholds are fully configurable.",
  },
];

export function FAQSection() {
  return (
    <section id="faq" className="relative py-24 bg-[#0e0e11]">
      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Frequently asked questions
          </h2>
          <p className="text-lg text-[#ffffffb6]">
            Everything you need to know about the platform.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="bg-[#18181b] rounded-xl border border-[#333333] px-6 overflow-hidden data-[state=open]:border-[#7748ff]/40"
              >
                <AccordionTrigger className="text-left text-white hover:text-[#a18fff] py-4 text-base font-medium [&[data-state=open]>svg]:text-[#7748ff]">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-[#ffffffb6] text-sm leading-relaxed pb-4">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
