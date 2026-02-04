import React from 'react'
import { SpoofingTechniquesBarChart } from '../../charts/SpoofingTechniquesBarChart'

const SpoofingTechniqueAnalysis = ({ spoofingTechniquesData, riskDistributionData }
    : { spoofingTechniquesData: any, riskDistributionData: any }) => {
    return (
        <div className='col-span-2'>
            <h2 className="dashboard-section-title">
                Spoofing Technique Analysis
            </h2>
            <p className="dashboard-section-description mb-1">
                Analysis of the impersonation techniques used by attackers to create lookalike domains resembling the brand.
            </p>
            <div className='grid grid-cols-5 lg:grid-cols-10 gap-4 mt-5'>
                <div className='col-span-5 lg:col-span-6 p-[16px] bg-[--theme-card-bg] rounded-[16px] border border-[--table-border]'>
                    <h2 className='text-[24px] font-normal text-[--theme-text-primary]'>Applicable Spoofing Techniques</h2>

                    <SpoofingTechniquesBarChart data={spoofingTechniquesData} />
                </div>
                <div className='col-span-5 lg:col-span-4 grid grid-rows-4 gap-2'>
                    {
                        riskDistributionData.map((item: any) => (<div className='p-[12px] px-[16px] bg-[--theme-card-bg] rounded-[16px] border border-[--table-border] grid grid-cols-12 gap-2'>
                            <p className='text-[40px] font-medium text-[--theme-text-primary] col-span-1 flex items-center justify-center'>{item.count}</p>
                            <div className='col-span-9 h-full flex flex-col justify-center'>
                                <p className='text-[18px] font-medium text-[--theme-text-primary] mt-1'>Domains</p>
                                <p className='text-[12px] font-normal text-[--theme-text-secondary] mt-1'>{item.description}</p>
                            </div>
                            <p className='text-[14px] font-normal text-[--theme-text-primary] col-span-2 flex items-center '>{item.criticality}</p>
                        </div>))
                    }

                </div>
            </div>
        </div>
    )
}

export default SpoofingTechniqueAnalysis