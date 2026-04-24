"use client"

import { Shield, Server, Lock, Mail, Key, Globe, AlertTriangle, CheckCircle, FileText } from "lucide-react"
import { cn } from "@/lib/utils"

const sectionIcons: Record<string, any> = {
    "Zone Transfer": Shield,
    "Nameserver Security": Server,
    "DNSSEC": Lock,
    "SPF": Mail,
    "DMARC": Mail,
    "DKIM": Key,
    "Advanced Email Security": Mail,
    "Certificate & Web DNS": Globe,
    "Infrastructure Exposure": AlertTriangle,
    "Blacklist / Reputation": CheckCircle,
    "Compliance & Governance": FileText
}

interface DnsSecuritySectionsOverviewProps {
    sections: any[]
    activeSection?: string
    onSectionClick?: (section: string) => void
    selectTab?: (tab: string) => void
}

export function DnsSecuritySectionsOverview({ sections, activeSection, onSectionClick, selectTab }: DnsSecuritySectionsOverviewProps) {
    const handleSelectSection = (section: string) => {
        onSectionClick?.(section);
        selectTab?.("all-checks");
    }
    return (
        <div>
            {/* <h2 className='text-[--theme-text] text-[16px] font-thin'>Sections Overview</h2> */}

            <div className="grid grid-cols-1 md:grid-cols-2  gap-2 mt-1">

                {sections.map((section) => {
                    const Icon = sectionIcons[section.section] || Shield
                    const totalChecks = section.checks.length
                    const passRate = Math.round((section.pass / totalChecks) * 100)
                    const hasFails = section.fail > 0
                    const hasWarns = section.warn > 0

                    let statusColor = "border-[var(--low)]"
                    let statusBg = "bg-[var(--low-bg)]"
                    if (hasFails) {
                        statusColor = "border-[var(--high)]"
                        statusBg = "bg-[var(--high-bg)]"
                    } else if (hasWarns) {
                        statusColor = "border-[var(--medium)]"
                        statusBg = "bg-[var(--medium-bg)]"
                    }

                    return (
                        <button
                            key={section.section}
                            onClick={() => handleSelectSection(section.section)}
                            className={cn(
                                "p-4 rounded-lg text-left transition-all hover:shadow-md",
                                // statusColor,
                                statusBg,
                                activeSection === section.section && "ring-2 ring-primary"
                            )}
                        >
                            <h3 className="font-normal text-sm line-clamp-1 leading-tight flex items-center gap-2 text-[--theme-text]">
                                <Icon size={20} className="" />
                                {section.section}
                            </h3>
                            <div className="mt-2 flex items-center justify-between">
                                <span className="text-md text-[--theme-text-secondary]">{passRate}%</span>
                                <div className="flex items-center gap-2 text-xs">
                                    {section.fail > 0 && (
                                        <span className="text-[--high]">{section.fail} Failed</span>
                                    )}
                                    {section.warn > 0 && (
                                        <span className="text-[--medium]">{section.warn} Warnings</span>
                                    )}
                                </div>
                            </div>
                        </button>
                    )
                })}
            </div>
        </div>
    )
}
