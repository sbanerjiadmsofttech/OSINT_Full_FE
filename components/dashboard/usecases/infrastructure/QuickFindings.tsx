import { ArrowRight } from 'lucide-react'
import React from 'react'

const QuickFindings = ({ findings, selectTab }: { findings: any[], selectTab: (tab: string) => void }) => {
    const handleSelectAllFindings = () => {
        selectTab("findings");
    }
    return (
        <div>
            <h2 className='text-[--theme-text] text-[16px] font-thin '>Quick Findings</h2>
            <div className='grid grid-cols-1 mt-1 gap-2 border-l-2 border-[--table-border] pl-1'>
                {findings.slice(0, 10).map((finding) => (
                    <div
                        key={finding.id}
                        className={`p-2 px-3 rounded-lg text-sm ${finding.status === "FAIL"
                            ? " "
                            : " "
                            }`}
                    >
                        <div className="flex items-center gap-2 mb-1">
                            <code className="text-xs font-mono text-[--theme-text-label]">{finding.id}</code>
                            <span className={`text-xs ${finding.status === "FAIL" ? "text-[var(--high)]" : "text-[var(--medium)]"}`}>
                                {finding.status}
                            </span>
                            <p className="font-medium text-[--theme-text]">{finding.name}</p>
                        </div>
                    </div>
                ))}
                <div
                    className={`flex items-center gap-2 px-3 text-[--theme-text-label] rounded-lg text-sm hover:text-[--theme-text] cursor-pointer`}
                    onClick={handleSelectAllFindings}
                >
                    <p className="text-xs text-[--theme-text-secondary]">View all findings</p>
                    <ArrowRight className="w-4 h-4" />
                </div>
            </div>
        </div>
    )
}

export default QuickFindings