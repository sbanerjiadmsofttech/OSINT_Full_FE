import React from 'react'
import data from "./account.json";
import { Progress } from '@/components/ui/progress';

const TopDomainsByConsumption = ({ data = [] }: { data: any[] }) => {
    const topDomainsByConsumption = data;
    return (
        <div className="bg-[--theme-card-bg] rounded-lg p-4">
            <div className="bg-[--theme-card-bg] rounded-lg p-4">
                <h2 className="dashboard-card-title text-[--theme-text]">Top Domains by Consumption</h2>
            </div>
            <ul>
                {topDomainsByConsumption.map((domain) => (
                    <li key={domain.domain} className='px-3 py-2'>
                        <div className='flex justify-between items-center w-full mb-2'>
                            <p className='text-sm font-medium text-[var(--theme-text)]'>sclowy.com <span className='text-[var(--theme-text-secondary)] text-xs'>({domain.searches} searches)</span></p>
                            <p className='text-sm font-medium text-[var(--theme-text)]'>{domain.credits} credits</p>
                        </div>
                        <Progress value={domain.percentage} className='h-2 w-full' gradient='var(--theme-gradient)' />
                    </li>
                ))}
            </ul>

        </div>
    )
}

export default TopDomainsByConsumption