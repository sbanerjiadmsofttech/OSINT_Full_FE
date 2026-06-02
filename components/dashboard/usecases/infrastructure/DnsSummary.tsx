import { Mail, Server, Shield } from 'lucide-react'
import React from 'react'

const DnsSummary = ({ data }: {
    data: any

}) => {
    const sections: any[] = data?.sections || []

    // Extract specific sections for detailed displays
    const spfSection = sections.find((s: any) => s.section === "SPF")!
    const dkimSection = sections.find((s: any) => s.section === "DKIM")!
    const dmarcSection = sections.find((s: any) => s.section === "DMARC")!
    const nsSection = sections.find((s: any) => s.section === "Nameserver Security")!
    const emailSection = sections.find((s: any) => s.section === "Advanced Email Security")!

    // Extract MX records from email section
    const mxCheck = emailSection?.checks?.find((c: any) => c.id === "EM-003")
    const mxRecords = mxCheck?.data?.records as { priority: number; host: string }[] | undefined

    // Extract nameserver data
    const nsCountCheck = nsSection?.checks?.find((c: any) => c.id === "NS-001")
    const nsHosts = nsCountCheck?.data?.hosts as string[] | undefined
    const nsDiversityCheck = nsSection?.checks?.find((c: any) => c.id === "NS-002")
    const nsIpMap = nsDiversityCheck?.data?.ipMap as Record<string, string> | undefined
    return (
        <div className='p-4'>
            <div className='flex items-center gap-2'>
                <Shield className='w-12 h-12 text-[--high] bg-[--high-bg] rounded-full p-3' />
                <div>
                    <h2 className='text-[--theme-text] text-[16px] font-thin'>Infrastructure Summary</h2>
                    {/* <p className='text-[--theme-text-label] text-[14px] font-thin'>test</p> */}
                </div>
            </div>
            <div className='grid grid-cols-1 lg:grid-cols-2 gap-2 mt-2 px-2'>
                {/* Nameservers */}
                <div className="bg-[--table-header-bg] rounded-lg">
                    <div className="flex items-center justify-between px-4 pt-4 pb-2 border-b border-[--table-border]">
                        <div className="flex items-center gap-2">
                            <Server className='w-4 h-4 text-[--theme-text]' />
                            <span className="font-medium text-[--theme-text]">Nameservers</span>
                            <span className="bg-[--action-btn-bg] text-xs text-[--theme-text-label] py-0.5 px-2 rounded">2</span>
                        </div>
                    </div>
                    <div className="divide-y divide-[--table-border]">
                        {nsHosts?.map((host: string) => (
                            <div className="flex justify-between items-center px-4 py-2 ">
                                <span className="font-mono truncate text-[--theme-text-secondary]">{host}</span>
                                <span className="text-xs text-[--theme-text-label] font-mono">{nsIpMap?.[host]}</span>
                            </div>
                        ))}

                    </div>
                </div>

                {/* MX Records */}
                <div className="bg-[--table-header-bg] rounded-lg">
                    <div className="flex items-center justify-between px-4 pt-4 pb-2 border-b border-[--table-border]">
                        <div className="flex items-center gap-2">
                            <Mail className='w-4 h-4 text-[--theme-text]' />
                            <span className="font-medium text-[--theme-text]">MX Records</span>
                            <span className="bg-[--action-btn-bg] text-xs text-[--theme-text-label] py-0.5 px-2 rounded">4</span>
                        </div>
                    </div>
                    <div className="divide-y divide-[--table-border]">
                        {mxRecords?.map((record: any) => (
                            <div className="flex justify-between items-center px-4 py-2 ">
                                <div className="flex items-center gap-2">
                                    <span className="bg-[--action-btn-bg] text-[--theme-text-label] rounded text-xs font-mono px-2 py-0.5 border border-[--table-border]">{record?.priority}</span>
                                    <span className="font-mono text-[--theme-text-secondary]">{record?.host}</span>
                                </div>
                                <span className="ml-2 text-[10px] font-semibold rounded py-0.5 px-2 bg-[--input-bg] text-[--high]">{record?.isPrimary ? "Primary" : "Secondary"}</span>
                            </div>
                        ))}
                    </div>
                </div>


            </div>
        </div>
    )
}

export default DnsSummary