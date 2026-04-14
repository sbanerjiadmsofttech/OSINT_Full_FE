import React from 'react'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import accountMockData from "./account.json";
import { Progress } from '@/components/ui/progress';

const DomainWiseConsumption = ({ data = [] }: { data: any[] }) => {
    // const domainConsumption = accountMockData?.domainConsumption;
    const domainConsumption = data;
    return (
        <div className="bg-[--theme-card-bg] rounded-lg p-4 my-4">
            <div className="bg-[--theme-card-bg] rounded-lg p-4">
                <h2 className="dashboard-card-title text-[--theme-text]">Domain & Usecase Wise Consumption</h2>
            </div>
            <div className='max-h-[300px] overflow-y-auto scrollbar-thin px-4'>
                <Accordion
                    type="multiple"
                    className={`rounded-lg mb-2  shadow-md `}
                >
                    {domainConsumption.map((item) => (
                        <AccordionItem value={item.domain} className=" border-[--table-border] " key={item.domain}>
                            <AccordionTrigger className=" hover:no-underline p-2 px-3">
                                <div className="flex flex-col text-left flex-1">
                                    <span className="font-medium text-[13px] tracking-wide text-[--theme-color]">{item.domain}</span>
                                    <span className="text-[10px] text-[--theme-text-secondary]">{item.searches} searches</span>
                                </div>
                                <div className="text-right flex-shrink-0 min-w-[70px]">
                                    <span className="text-[13px] font-semibold text-[--theme-text]">{item.totalCredits.toLocaleString()}</span>
                                    <span className="ml-1 text-[10px] text-[--theme-text-secondary]">CREDITS</span>
                                </div>
                            </AccordionTrigger>
                            <AccordionContent className="border-t border-[--table-border] p-2 pb-3">
                                <div className='w-full flex flex-col gap-2'>
                                    {item.usecases.map((usecase: any) => (
                                        <div key={usecase.usecase} className='py-1'>
                                            <div className='flex justify-between items-center w-full mb-2'>
                                                <p className='text-xs font-medium text-[var(--theme-text-secondary)]'>{usecase.usecase}</p>
                                                <p className='text-xs font-medium text-[var(--theme-text)]'>{usecase.credits} Credits <span className='text-[var(--theme-text-secondary)] text-xs'>({usecase.percentage}%)</span></p>
                                            </div>
                                            <Progress value={usecase.percentage} className='h-2 w-full' gradient='var(--progress-gradient)' />

                                        </div>
                                    ))}
                                </div>
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </div>

        </div>
    )
}

export default DomainWiseConsumption