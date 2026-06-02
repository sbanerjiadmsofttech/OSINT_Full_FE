import React from 'react'
import accountMockData from "./account.json";
import { Progress } from '@/components/ui/progress';

const HistoricalComparison = ({ data = [] }: { data: any[] }) => {
    // const historicalComparison = accountMockData?.historicalComparison;
    const historicalComparison = data;
    // console.log(historicalComparison)
    return (
        <div className="bg-[--theme-card-bg] rounded-lg p-4 mt-4">
            <div className="bg-[--theme-card-bg] rounded-lg p-4">
                <h2 className="dashboard-card-title text-[--theme-text]">Historical Comparision</h2>
            </div>
            <ul className='max-h-[300px] overflow-y-auto scrollbar-thin px-3'>
                {historicalComparison.map((item) => (
                    <li
                        key={item.month}
                        className={`rounded-lg mb-2 ${item.isCurrent
                            ? "bg-[--theme-card-bg] border border-[--theme-color] shadow-lg"
                            : "bg-transparent"
                            }`}
                    >
                        <div className={`flex flex-col md:flex-row md:items-center md:justify-between w-full px-3 py-3`}>
                            {/* Month + "Current" tag if active */}
                            <div className="flex items-center gap-2 mb-2 md:mb-0">
                                <p className="text-sm font-semibold text-[var(--theme-text)]">{item.month}</p>
                                {item.isCurrent && (
                                    <span className="bg-[--action-btn-bg] text-[--theme-text] text-xs font-semibold px-2 py-0.5 rounded ml-2">
                                        Current
                                    </span>
                                )}
                            </div>
                            {/* Credits, Cost, Signals */}
                            <div className="grid grid-cols-3 gap-x-8 w-full md:w-auto">
                                {/* CREDITS */}
                                <div>
                                    <div className="text-[11px] text-[var(--theme-text-secondary)] mb-0.5 uppercase tracking-wide">CREDITS</div>
                                    <div className="text-lg font-semibold text-[--theme-text]">{item.credits?.toLocaleString()}</div>
                                    {/* Change indicator */}
                                    {typeof item.creditsChange === 'number' && <>
                                        {
                                            item.creditsChange < 0 ? (
                                                <div className="text-[11px] text-red-500 flex items-center gap-1">
                                                    <span>↓ {Math.abs(item.creditsChange).toLocaleString()}</span>
                                                </div>
                                            ) : (
                                                <div className="text-[11px] text-green-500 flex items-center gap-1">
                                                    <span>↑ {Math.abs(item?.creditsChange || 0).toLocaleString()}</span>
                                                </div>
                                            )
                                        }
                                    </>}
                                </div>
                                {/* COST */}
                                <div>
                                    <div className="text-[11px] text-[var(--theme-text-secondary)] mb-0.5 uppercase tracking-wide">COST</div>
                                    <div className="text-lg font-semibold text-[#faad4d]">
                                        ${item.cost?.toLocaleString()}
                                    </div>
                                    {/* Change indicator */}
                                    {typeof item.costChange === 'number' && <>
                                        {
                                            item.costChange < 0 ? (
                                                <div className="text-[11px] text-red-500 flex items-center gap-1">
                                                    <span>↓ {Math.abs(item.costChange).toLocaleString()}</span>
                                                </div>
                                            ) : (
                                                <div className="text-[11px] text-green-500 flex items-center gap-1">
                                                    <span>↑ {Math.abs(item?.costChange || 0).toLocaleString()}</span>
                                                </div>
                                            )
                                        }
                                    </>}
                                </div>
                                {/* SIGNALS */}
                                <div>
                                    <div className="text-[11px] text-[var(--theme-text-secondary)] mb-0.5 uppercase tracking-wide">SIGNALS</div>
                                    <div className="text-lg font-semibold text-[--theme-text]">{item.searches?.toLocaleString()}</div>
                                    {/* Change indicator */}
                                    {typeof item.searchesChange === 'number' && <>
                                        {
                                            item.searchesChange < 0 ? (
                                                <div className="text-[11px] text-red-500 flex items-center gap-1">
                                                    <span>↓ {Math.abs(item.searchesChange).toLocaleString()}</span>
                                                </div>
                                            ) : (
                                                <div className="text-[11px] text-green-500 flex items-center gap-1">
                                                    <span>↑ {Math.abs(item?.searchesChange || 0).toLocaleString()}</span>
                                                </div>
                                            )
                                        }
                                    </>}
                                </div>
                            </div>
                        </div>
                    </li>
                ))}
            </ul>

        </div>
    )
}

export default HistoricalComparison