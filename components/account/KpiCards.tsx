"use client"
import { CircleAlert, CircleDollarSign, DollarSign, Wallet } from 'lucide-react'
import React, { useEffect, useState } from 'react'

import { CURRENCIES, getRealtimeCurrencyRates } from '@/lib/utils'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Progress } from '../ui/progress'


const KpiCards = ({ kpiCards }: { kpiCards: any }) => {
    // const paidProviders = providers.filter((provider) => provider.is_free === false).length;
    // const freeProviders = providers.filter((provider) => provider.is_free === true).length;
    const [currencies, setCurrencies] = useState<any>(CURRENCIES);
    const [selectedCurrency, setSelectedCurrency] = useState<typeof CURRENCIES[number]["code"]>("GBP");

    const convertToSelectedCurrency = (amount: number) => {
        return amount * currencies.find((c: any) => c.code === selectedCurrency)?.rate;
    }


    useEffect(() => {
        const getCurrencyRates = async () => {
            const rates = await getRealtimeCurrencyRates();
            const newCurrencies = currencies.map((c: any) => ({
                ...c,
                rate: rates[c.code as keyof typeof rates]
            }))
            setCurrencies(newCurrencies)

        }
        getCurrencyRates();
    }, []);
    // console.log("currencies", currencies);
    return (
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 py-4'>
            {/* Card 1 */}
            <div className="bg-[--theme-card-bg] rounded-lg p-4 flex flex-col gap-2  relative">
                <div className="flex justify-between items-center mb-3">
                    <span className="text-[--theme-text] text-[16px] font-semibold">
                        Utilization
                    </span>
                    <span className="text-[--theme-text]">
                        {/* Lucide icon: Use 'Wallet' to closely match the appearance */}
                        {/* Import at top: import { Wallet } from 'lucide-react' */}
                        <Wallet size={20} strokeWidth={1.75} className="opacity-80" />
                    </span>
                </div>
                <div className="flex flex-row items-end justify-between w-full mt-2">
                    <div className="flex items-center gap-2 flex-1">
                        <span className="text-[--theme-text] font-medium text-[32px] leading-none">{kpiCards?.utilization?.value}</span>
                        <span className="text-[14px] text-[--theme-text-secondary] font-medium mt-2">%</span>
                    </div>
                </div>
            </div>

            {/* Card 2 */}
            <div className="bg-[--theme-card-bg] rounded-lg p-4 flex flex-col gap-2  relative">
                <div className="flex justify-between items-center mb-3">
                    <span className="text-[--theme-text] text-[16px] font-semibold">
                        Average Cost Per Search
                    </span>
                    <span className="text-[--theme-text]">
                        {/* Lucide icon: Use 'Wallet' to closely match the appearance */}
                        {/* Import at top: import { Wallet } from 'lucide-react' */}
                        <CircleAlert strokeWidth={1.5} size={20} className="opacity-80" />
                    </span>
                </div>
                <div className="flex flex-row items-end justify-between w-full mt-2">
                    <div className="flex items-center gap-2 flex-1">
                        <span className="text-[--theme-text] font-medium text-[32px] leading-none">{kpiCards?.averageCostPerSearch?.value?.toFixed(4)}</span>
                        <span className="text-[14px] text-[--theme-text-secondary] font-medium mt-2">$</span>
                    </div>

                </div>
            </div>

            {/* Card 3 */}
            <div className="bg-[--theme-card-bg] rounded-lg p-4 flex flex-col gap-2  relative">
                <div className="flex justify-between items-center mb-3">
                    <span className="text-[--theme-text] text-[16px] font-semibold">
                        Credits Summary
                    </span>
                    <span className="text-[--theme-text]">
                        {/* Lucide icon: Use 'Wallet' to closely match the appearance */}
                        {/* Import at top: import { Wallet } from 'lucide-react' */}
                        <CircleDollarSign strokeWidth={1.5} size={20} className="opacity-80" />
                    </span>
                </div>
                <div className="flex flex-row items-end justify-between w-full">
                    <div className="flex items-center gap-2 flex-1">
                        <span className="text-[--theme-text] font-medium text-[32px] leading-none">{kpiCards?.creditsSummary?.remaining?.toFixed(0)}</span>
                        <span className="text-[14px] text-[--theme-text-secondary] font-medium mt-2">Remining</span>
                    </div>
                </div>
                {/* <div className="flex items-center gap-2 flex-1">
                    <p className="text-[14px] text-[--theme-text-secondary] font-medium mt-2"><span className='text-[--theme-color]'>{kpiCards?.creditsSummary?.used?.toFixed(0)} </span>Used Out of {kpiCards?.creditsSummary?.purchased?.toFixed(0)}</p>

                </div> */}
                <div className='w-full mt-2'>
                    <p className="text-[14px] text-[--theme-text-secondary] font-medium flex justify-between"><span className='text-[--theme-color]'>{kpiCards?.creditsSummary?.used?.toFixed(0)} Used </span>Out of {kpiCards?.creditsSummary?.purchased?.toFixed(0)}</p>

                    <Progress value={kpiCards?.creditsSummary?.used / kpiCards?.creditsSummary?.purchased * 100} className='h-2 w-full' gradient='var(--progress-gradient)' />
                </div>
            </div>

            {/* Card 4 */}
            <div className="bg-[--theme-card-bg] rounded-lg p-4 flex flex-col gap-2  relative">
                <div className="flex justify-between items-center mb-1">
                    <span className="text-[--theme-text] text-[16px] font-semibold">
                        Cost Overview
                    </span>
                    <Select value={selectedCurrency} onValueChange={(value) => setSelectedCurrency(value as typeof CURRENCIES[number]["code"])}>
                        <SelectTrigger className="w-[100px]">
                            <SelectValue placeholder="Select Currency" />
                        </SelectTrigger>
                        <SelectContent className="w-[100px]">
                            {currencies.map((currency: any) => (
                                <SelectItem key={currency.code} value={currency.code}>
                                    {
                                        currency.symbol
                                    }
                                    {" "}
                                    {currency.code}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                    <span className="text-[--theme-text]">
                        {/* Lucide icon: Use 'Wallet' to closely match the appearance */}
                        {/* Import at top: import { Wallet } from 'lucide-react' */}
                        <CircleDollarSign strokeWidth={1.5} size={20} className="opacity-80" />
                    </span>
                </div>
                <div className="flex flex-row items-end justify-between w-full">
                    <div className="flex items-center gap-2 flex-1">
                        <span className="text-[--theme-text] font-medium text-[32px] leading-none">{convertToSelectedCurrency(kpiCards?.costSummary?.remaining)?.toFixed(0) || 0}</span>
                        <span className="text-[16px] text-[--theme-text-secondary] font-medium mt-2">{currencies.find((c: any) => c.code === selectedCurrency)?.symbol}</span>

                        <span className="text-[14px] text-[--theme-text-secondary] font-medium mt-2">Remining</span>

                    </div>
                </div>
                {/* <div className="flex items-center gap-2 flex-1">
                    <p className="text-[14px] text-[--theme-text-secondary] font-medium mt-2">
                        <span className='text-[--theme-color]'>
                            {convertToSelectedCurrency(kpiCards?.costSummary?.used)?.toFixed(0)} {currencies.find((c: any) => c.code === selectedCurrency)?.symbol} </span>Used Out of {convertToSelectedCurrency(kpiCards?.costSummary?.purchased)?.toFixed(0)} {currencies.find((c: any) => c.code === selectedCurrency)?.symbol}</p>

                </div> */}
                <div className='w-full mt-2'>
                    <p className="text-[14px] text-[--theme-text-secondary] font-medium flex justify-between">
                        <span className='text-[--theme-color]'>{convertToSelectedCurrency(kpiCards?.costSummary?.used)?.toFixed(0)} {currencies.find((c: any) => c.code === selectedCurrency)?.symbol} Used
                        </span>Out of {convertToSelectedCurrency(kpiCards?.costSummary?.purchased)?.toFixed(0)} {currencies.find((c: any) => c.code === selectedCurrency)?.symbol}</p>
                    <Progress value={kpiCards?.costSummary?.used / kpiCards?.costSummary?.purchased * 100} className='h-2 w-full' gradient='var(--progress-gradient)' />
                </div>
            </div>
        </div>
    )
}

export default KpiCards