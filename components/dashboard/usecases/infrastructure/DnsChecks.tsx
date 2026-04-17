import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Progress } from '@/components/ui/progress'
import { AlertTriangle, CheckCircle, FileText, Globe, Key, Lock, Mail, Server, Shield } from 'lucide-react'
import React from 'react'

const section = {
    "section": "Zone Transfer",
    "pass": 3,
    "fail": 0,
    "warn": 0,
    "checks": [
        {
            "id": "ZT-001",
            "section": "Zone Transfer",
            "name": "AXFR blocked (ns56.domaincontrol.com)",
            "status": "PASS",
            "detail": "Refused",
            "remediation": "Restrict AXFR to authorised secondary NS IPs only",
            "data": {
                "nameserver": "ns56.domaincontrol.com",
                "allowed": false
            }
        },
        {
            "id": "ZT-001",
            "section": "Zone Transfer",
            "name": "AXFR blocked (ns55.domaincontrol.com)",
            "status": "PASS",
            "detail": "Refused",
            "remediation": "Restrict AXFR to authorised secondary NS IPs only",
            "data": {
                "nameserver": "ns55.domaincontrol.com",
                "allowed": false
            }
        },
        {
            "id": "ZT-002",
            "section": "Zone Transfer",
            "name": "ANY query amplification",
            "status": "PASS",
            "detail": "0 records returned",
            "remediation": "Configure minimal responses to ANY queries",
            "data": {
                "recordCount": 0
            }
        }
    ]
}

const sectionIcons = {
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

const SectionIcon = ({ section }: { section: string }) => {
    const Icon = sectionIcons[section as keyof typeof sectionIcons] || Shield
    return (
        <div className='w-10 h-10 bg-[--action-btn-bg] rounded-full flex items-center justify-center'>
            <Icon className="w-5 h-5 text-[--theme-text-secondary]" />
        </div>
    )
}


const DnsChecks = ({ allChecks }: { allChecks: any[] }) => {
    return (
        <div className='p-4'>
            {/* <div className='flex items-center gap-2'>
                <Shield className='w-12 h-12 text-[--high] bg-[--high-bg] rounded-full p-3' />
                <div>
                    <h2 className='text-[--theme-text] text-[16px] font-thin'>DNS Checks</h2>
                    <p className='text-[--theme-text-label] text-[14px] font-thin'>{allChecks.length} DNS checks found</p>
                </div>
            </div> */}

            <Accordion
                type="multiple"
                className="mt-2 h-[400px] overflow-y-auto scrollbar-thin pr-1"
            >
                {allChecks
                    .map((check, index) => {
                        return (

                            <AccordionItem
                                value={index.toString()}
                                className="overflow-hidden bg-transparent mb-2 border-none px-0 py-0 rounded-md"
                                key={index.toString()}
                            >
                                <AccordionTrigger className="hover:no-underline p-4 rounded-md bg-[--table-header-bg] mb-0 flex items-center">
                                    <div className="flex flex-col w-full gap-1">
                                        <div className='flex flex-row items-center gap-2'>
                                            <SectionIcon section={check.section} />
                                            <span className="text-[--theme-text] text-[16px] font-semibold flex-1">{check.section}</span>
                                            <span className="ml-2 text-green-600 font-medium text-[14px]">{check.pass} pass</span>
                                            <Progress value={(check.pass / (check.pass + check.fail + check.warn)) * 100} className='w-[200px] h-2'
                                                gradient='linear-gradient(to right, #38ef7d, #11998e)'

                                            />
                                            <span className="ml-1 text-green-600 text-[14px]">100%</span>
                                        </div>
                                    </div>
                                </AccordionTrigger>
                                <AccordionContent className="rounded-b-lg pt-1 pb-2 bg-[--theme-bg]">
                                    {/* {
            "id": "ZT-001",
            "section": "Zone Transfer",
            "name": "AXFR blocked (ns56.domaincontrol.com)",
            "status": "PASS",
            "detail": "Refused",
            "remediation": "Restrict AXFR to authorised secondary NS IPs only",
            "data": {
                "nameserver": "ns56.domaincontrol.com",
                "allowed": false
            }
        }, */}
                                    <div className="flex flex-col gap-2">
                                        {check.checks && check.checks.map((item: any, idx: number) => (
                                            <div
                                                key={item.id + idx}
                                                className=" border-b border-[--table-border] px-4 py-3 flex flex-col gap-1 mr-1 last:border-b-0"
                                            >
                                                <div className="flex items-center gap-2">
                                                    <code className="bg-[--action-btn-bg] bg-opacity-10 text-[--high] px-1.5 py-0.5 rounded text-xs font-semibold tracking-wide mr-2">{item.id}</code>
                                                    <span className="font-semibold text-[--theme-text]">{item.name}</span>
                                                    {item.status && (
                                                        <span
                                                            className={`text-[14px] font-normal ${item.status === 'PASS' ? 'text-green-600' : item.status === 'FAIL' ? 'text-red-600' : 'text-yellow-600'}`}>
                                                            {item.status.charAt(0) + item.status.slice(1).toLowerCase()}
                                                        </span>
                                                    )}
                                                </div>
                                                {item.detail && (
                                                    <div className="ml-0 pl-0 text-[--theme-text-secondary] text-[14px] font-normal">
                                                        Detail: {item.detail}
                                                    </div>
                                                )}
                                                {item.remediation && (
                                                    <div className="ml-0 pl-0 text-[--theme-text-secondary] text-[14px] font-normal">
                                                        Remediation: {item.remediation}
                                                    </div>
                                                )}
                                                {/* {item.data && (
                                                    <div className="ml-0 pl-0 text-[--theme-text-secondary] text-[14px] font-normal">
                                                        Data: {JSON.stringify(item.data)}
                                                    </div>
                                                )} */}
                                            </div>
                                        ))}
                                    </div>
                                </AccordionContent>
                            </AccordionItem>

                        )
                    })}
            </Accordion>



        </div>
    )
}

export default DnsChecks