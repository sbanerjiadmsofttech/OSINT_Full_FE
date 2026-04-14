import React from 'react'
import data from "./account.json";
import { Progress } from '@/components/ui/progress';

const TopUsecasesByCredits = ({ data = [] }: { data: any[] }) => {
    const topUsecasesByCredits = data;
    return (
        <div className="bg-[--theme-card-bg] rounded-lg p-4">
            <div className="bg-[--theme-card-bg] rounded-lg p-4">
                <h2 className="dashboard-card-title text-[--theme-text]">Top Usecases by Consumption</h2>
            </div>
            <ul>
                {topUsecasesByCredits.map((usecase) => (
                    <li key={usecase.usecase} className='px-3 py-2'>
                        <div className='flex justify-between items-center w-full mb-2'>
                            <p className='text-sm font-medium text-[var(--theme-text)]'>{usecase.usecase} <span className='text-[var(--theme-text-secondary)] text-xs'>({usecase.searches} searches)</span></p>
                            <p className='text-sm font-medium text-[var(--theme-text)]'>{usecase.credits} credits <span className='text-[--high] text-xs'>({usecase.cost} $)</span></p>
                        </div>
                        <Progress value={usecase.percentage} className='h-2 w-full' gradient='var(--theme-gradient)' />
                    </li>
                ))}
            </ul>

        </div>
    )
}

export default TopUsecasesByCredits