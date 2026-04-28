import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Shield } from 'lucide-react'
import React from 'react'

const SecirityFindings = ({ findings }: { findings: any[] }) => {
    if (findings.length === 0) {
        return (
            <div>
                <h3 className='text-[--theme-text-secondary] text-[20px] font-thin p-8'>No security findings found</h3>
            </div>
        )
    }
    return (
        <div className='p-4'>
            <div className='flex items-center gap-2'>
                <Shield className='w-12 h-12 text-[--high] bg-[--high-bg] rounded-full p-3' />
                <div>
                    <h2 className='text-[--theme-text] text-[16px] font-thin'>Security Findings</h2>
                    <p className='text-[--theme-text-label] text-[14px] font-thin'>{findings.length} security findings found</p>
                </div>
            </div>
            <div className='grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-2 mt-2 px-2'>
                <div>
                    <h3 className='text-[--theme-text] text-[16px] font-thin flex items-end gap-2'>Critical Issues
                        <span className='text-[--high] text-[14px] font-normal mt-1'>({findings.filter((finding) => finding.status === 'FAIL').length} Failed)</span>
                    </h3>
                    {/* {
            "id": "DS-006",
            "section": "DNSSEC",
            "name": "NSEC3 (prevents zone walking)",
            "status": "WARN",
            "detail": "Denial-of-existence type: Unknown",
            "remediation": "Switch to NSEC3",
            "data": {
                "nsecType": "Unknown"
            }
        }, */}
                    <Accordion
                        type="multiple"
                        className="mt-2 h-[400px] overflow-y-auto scrollbar-thin"
                    >
                        {findings
                            .filter((finding) => finding.status === "PASS")
                            .map((finding, index) => (
                                <AccordionItem
                                    value={index.toString()}
                                    className=" overflow-hidden bg-[--table-header-bg] mb-2 border-none px-4 py-0 rounded-md"
                                    key={index.toString()}
                                >
                                    <AccordionTrigger className="hover:no-underline ">
                                        <div className="flex flex-col w-full gap-2">
                                            {/* Issue id and remove/close button */}
                                            <div className='flex items-center gap-1'>

                                                <code className="bg-[--action-btn-bg] bg-opacity-10 text-[--high] px-1.5 py-0.5 rounded text-sm font-semibold tracking-wide mr-2">
                                                    {finding.id}
                                                </code>
                                                <code className="text-[--theme-text-secondary] text-xs font-normal leading-tight">
                                                    {finding.section}
                                                </code>
                                            </div>
                                            <p className="text-[--theme-text] text-sm font-semibold mt-[2px] ">
                                                {finding.name}
                                            </p>
                                            <p className="text-[--theme-text-secondary] text-[12px] font-normal">{finding?.description}</p>
                                        </div>
                                    </AccordionTrigger>
                                    <AccordionContent className=" rounded-b-lg pt-3 relative">
                                        {/* Details / Nameservers */}
                                        <div>
                                            <div className="text-[13px] mb-2 font-medium text-[--theme-text-secondary]">
                                                Details: <span className="text-[--theme-text] font-normal">{finding.detail}</span>
                                            </div>

                                            {
                                                finding.dataRows?.length > 0 && <div>
                                                    {
                                                        finding.dataRows?.map((data: any) => (
                                                            <>
                                                                <p className="text-[--theme-text-secondary] text-[13px]">{data?.title}: <span className="text-[--theme-text] font-normal">{data?.value}</span></p>
                                                            </>
                                                        ))
                                                    }
                                                </div>
                                            }
                                            <p className="mb-0.5 text-[--theme-text-secondary] text-[13px]">
                                                Remediation: <span className="text-[--theme-text] font-normal">{finding.remediation}</span>
                                            </p>
                                            <p className="mb-0.5 text-[--theme-text-secondary] text-[13px]">
                                                Expected: <span className="text-[--theme-text] font-normal">{finding.expected}</span>
                                            </p>

                                        </div>
                                    </AccordionContent>
                                </AccordionItem>

                            ))}
                    </Accordion>

                </div>
                <div>
                    <h3 className='text-[--theme-text] text-[16px] font-thin flex items-end gap-2'>Warnings
                        <span className='text-[--medium] text-[14px] font-normal mt-1'>({findings.filter((finding) => finding.status === 'WARN').length} Warnings)</span>
                    </h3>
                    <Accordion
                        type="multiple"
                        className="mt-2 h-[400px] overflow-y-auto scrollbar-thin"
                    >
                        {findings
                            .filter((finding) => finding.status === "PASS")
                            .map((finding, index) => (
                                <AccordionItem
                                    value={index.toString()}
                                    className=" overflow-hidden bg-[--table-header-bg] mb-2 border-none px-4 py-0 rounded-md"
                                    key={index.toString()}
                                >
                                    <AccordionTrigger className="hover:no-underline ">
                                        <div className="flex flex-col w-full gap-2">
                                            {/* Issue id and remove/close button */}
                                            <div className='flex items-center gap-1'>

                                                <code className="bg-[--action-btn-bg] bg-opacity-10 text-[--medium] px-1.5 py-0.5 rounded text-sm font-semibold tracking-wide mr-2">
                                                    {finding.id}
                                                </code>
                                                <code className="text-[--theme-text-secondary] text-xs font-normal leading-tight">
                                                    {finding.section}
                                                </code>
                                            </div>
                                            <p className="text-[--theme-text] text-sm font-semibold mt-[2px] ">
                                                {finding.name}
                                            </p>
                                            <p className="text-[--theme-text-secondary] text-[12px] font-normal">{finding?.description}</p>
                                        </div>
                                    </AccordionTrigger>
                                    <AccordionContent className=" rounded-b-lg pt-3 relative">
                                        {/* Details / Nameservers */}
                                        <div>
                                            <div className="text-[13px] mb-2 font-medium text-[--theme-text-secondary]">
                                                Details: <span className="text-[--theme-text] font-normal">{finding.detail}</span>
                                            </div>

                                            {
                                                finding.dataRows?.length > 0 && <div>
                                                    {
                                                        finding.dataRows?.map((data: any) => (
                                                            <>
                                                                <p className="text-[--theme-text-secondary] text-[13px]">{data?.title}: <span className="text-[--theme-text] font-normal">{data?.value}</span></p>
                                                            </>
                                                        ))
                                                    }
                                                </div>
                                            }
                                            <p className="mb-0.5 text-[--theme-text-secondary] text-[13px]">
                                                Remediation: <span className="text-[--theme-text] font-normal">{finding.remediation}</span>
                                            </p>
                                            <p className="mb-0.5 text-[--theme-text-secondary] text-[13px]">
                                                Expected: <span className="text-[--theme-text] font-normal">{finding.expected}</span>
                                            </p>

                                        </div>
                                    </AccordionContent>
                                </AccordionItem>

                            ))}
                    </Accordion>
                </div>
                <div>
                    <h3 className='text-[--theme-text] text-[16px] font-thin flex items-end gap-2'>Passed
                        <span className='text-[--low] text-[14px] font-normal mt-1'>({findings.filter((finding) => finding.status === 'PASS').length} Passed)</span>
                    </h3>
                    <Accordion
                        type="multiple"
                        className="mt-2 h-[400px] overflow-y-auto scrollbar-thin"
                    >
                        {findings
                            .filter((finding) => finding.status === "PASS")
                            .map((finding, index) => (
                                <AccordionItem
                                    value={index.toString()}
                                    className=" overflow-hidden bg-[--table-header-bg] mb-2 border-none px-4 py-0 rounded-md"
                                    key={index.toString()}
                                >
                                    <AccordionTrigger className="hover:no-underline ">
                                        <div className="flex flex-col w-full gap-2">
                                            {/* Issue id and remove/close button */}
                                            <div className='flex items-center gap-1'>

                                                <code className="bg-[--action-btn-bg] bg-opacity-10 text-[--low] px-1.5 py-0.5 rounded text-sm font-semibold tracking-wide mr-2">
                                                    {finding.id}
                                                </code>
                                                <code className="text-[--theme-text-secondary] text-xs font-normal leading-tight">
                                                    {finding.section}
                                                </code>
                                            </div>
                                            <p className="text-[--theme-text] text-sm font-semibold mt-[2px] ">
                                                {finding.name}
                                            </p>
                                            <p className="text-[--theme-text-secondary] text-[12px] font-normal">{finding?.description}</p>
                                        </div>
                                    </AccordionTrigger>
                                    <AccordionContent className=" rounded-b-lg pt-3 relative">
                                        {/* Details / Nameservers */}
                                        <div>
                                            <div className="text-[13px] mb-2 font-medium text-[--theme-text-secondary]">
                                                Details: <span className="text-[--theme-text] font-normal">{finding.detail}</span>
                                            </div>

                                            {
                                                finding.dataRows?.length > 0 && <div>
                                                    {
                                                        finding.dataRows?.map((data: any) => (
                                                            <>
                                                                <p className="text-[--theme-text-secondary] text-[13px]">{data?.title}: <span className="text-[--theme-text] font-normal">{data?.value}</span></p>
                                                            </>
                                                        ))
                                                    }
                                                </div>
                                            }
                                            <p className="mb-0.5 text-[--theme-text-secondary] text-[13px]">
                                                Remediation: <span className="text-[--theme-text] font-normal">{finding.remediation}</span>
                                            </p>
                                            <p className="mb-0.5 text-[--theme-text-secondary] text-[13px]">
                                                Expected: <span className="text-[--theme-text] font-normal">{finding.expected}</span>
                                            </p>

                                        </div>
                                    </AccordionContent>
                                </AccordionItem>

                            ))}
                    </Accordion>
                </div>
            </div>
        </div>
    )
}

export default SecirityFindings