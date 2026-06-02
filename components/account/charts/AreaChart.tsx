"use client"

import * as React from "react"
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts"

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import {
    ChartContainer,
    ChartLegend,
    ChartLegendContent,
    ChartTooltip,
    ChartTooltipContent,
    type ChartConfig,
} from "@/components/ui/chart"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"

import accountMockData from "@/app/(pages)/dashboard/profile/account.json"
export const description = "An interactive area chart"

const chartData = [
    { date: "2024-04-01", credits: 222, cost: 150 },
    { date: "2024-04-02", credits: 97, cost: 180 },
    { date: "2024-04-03", credits: 167, cost: 120 },
    { date: "2024-04-04", credits: 242, cost: 260 },
    { date: "2024-04-05", credits: 373, cost: 290 },
    { date: "2024-04-06", credits: 301, cost: 340 },
    { date: "2024-04-07", credits: 245, cost: 180 },
    { date: "2024-04-08", credits: 409, cost: 320 },
    { date: "2024-04-09", credits: 59, cost: 110 },
    { date: "2024-04-10", credits: 261, cost: 190 },
    { date: "2024-04-11", credits: 327, cost: 350 },
    { date: "2024-04-12", credits: 292, cost: 210 },
    { date: "2024-04-13", credits: 342, cost: 380 },
    { date: "2024-04-14", credits: 137, cost: 220 },
    { date: "2024-04-15", credits: 120, cost: 170 },
    { date: "2024-04-16", credits: 138, cost: 190 },
    { date: "2024-04-17", credits: 446, cost: 360 },
    { date: "2024-04-18", credits: 364, cost: 410 },
    { date: "2024-04-19", credits: 243, cost: 180 },
    { date: "2024-04-20", credits: 89, cost: 150 },
    { date: "2024-04-21", credits: 137, cost: 200 },
    { date: "2024-04-22", credits: 224, cost: 170 },
    { date: "2024-04-23", credits: 138, cost: 230 },
    { date: "2024-04-24", credits: 387, cost: 290 },
    { date: "2024-04-25", credits: 215, cost: 250 },
    { date: "2024-04-26", credits: 75, cost: 130 },
    { date: "2024-04-27", credits: 383, cost: 420 },
    { date: "2024-04-28", credits: 122, cost: 180 },
    { date: "2024-04-29", credits: 315, cost: 240 },
    { date: "2024-04-30", credits: 454, cost: 380 },
    { date: "2024-05-01", credits: 165, cost: 220 },
    { date: "2024-05-02", credits: 293, cost: 310 },
    { date: "2024-05-03", credits: 247, cost: 190 },
    { date: "2024-05-04", credits: 385, cost: 420 },
    { date: "2024-05-05", credits: 481, cost: 390 },
    { date: "2024-05-06", credits: 498, cost: 520 },
    { date: "2024-05-07", credits: 388, cost: 300 },
    { date: "2024-05-08", credits: 149, cost: 210 },
    { date: "2024-05-09", credits: 227, cost: 180 },
    { date: "2024-05-10", credits: 293, cost: 330 },
    { date: "2024-05-11", credits: 335, cost: 270 },
    { date: "2024-05-12", credits: 197, cost: 240 },
    { date: "2024-05-13", credits: 197, cost: 160 },
    { date: "2024-05-14", credits: 448, cost: 490 },
    { date: "2024-05-15", credits: 473, cost: 380 },
    { date: "2024-05-16", credits: 338, cost: 400 },
    { date: "2024-05-17", credits: 499, cost: 420 },
    { date: "2024-05-18", credits: 315, cost: 350 },
    { date: "2024-05-19", credits: 235, cost: 180 },
    { date: "2024-05-20", credits: 177, cost: 230 },
    { date: "2024-05-21", credits: 82, cost: 140 },
    { date: "2024-05-22", credits: 81, cost: 120 },
    { date: "2024-05-23", credits: 252, cost: 290 },
    { date: "2024-05-24", credits: 294, cost: 220 },
    { date: "2024-05-25", credits: 201, cost: 250 },
    { date: "2024-05-26", credits: 213, cost: 170 },
    { date: "2024-05-27", credits: 420, cost: 460 },
    { date: "2024-05-28", credits: 233, cost: 190 },
    { date: "2024-05-29", credits: 78, cost: 130 },
    { date: "2024-05-30", credits: 340, cost: 280 },
    { date: "2024-05-31", credits: 178, cost: 230 },
    { date: "2024-06-01", credits: 178, cost: 200 },
    { date: "2024-06-02", credits: 470, cost: 410 },
    { date: "2024-06-03", credits: 103, cost: 160 },
    { date: "2024-06-04", credits: 439, cost: 380 },
    { date: "2024-06-05", credits: 88, cost: 140 },
    { date: "2024-06-06", credits: 294, cost: 250 },
    { date: "2024-06-07", credits: 323, cost: 370 },
    { date: "2024-06-08", credits: 385, cost: 320 },
    { date: "2024-06-09", credits: 438, cost: 480 },
    { date: "2024-06-10", credits: 155, cost: 200 },
    { date: "2024-06-11", credits: 92, cost: 150 },
    { date: "2024-06-12", credits: 492, cost: 420 },
    { date: "2024-06-13", credits: 81, cost: 130 },
    { date: "2024-06-14", credits: 426, cost: 380 },
    { date: "2024-06-15", credits: 307, cost: 350 },
    { date: "2024-06-16", credits: 371, cost: 310 },
    { date: "2024-06-17", credits: 475, cost: 520 },
    { date: "2024-06-18", credits: 107, cost: 170 },
    { date: "2024-06-19", credits: 341, cost: 290 },
    { date: "2024-06-20", credits: 408, cost: 450 },
    { date: "2024-06-21", credits: 169, cost: 210 },
    { date: "2024-06-22", credits: 317, cost: 270 },
    { date: "2024-06-23", credits: 480, cost: 530 },
    { date: "2024-06-24", credits: 132, cost: 180 },
    { date: "2024-06-25", credits: 141, cost: 190 },
    { date: "2024-06-26", credits: 434, cost: 380 },
    { date: "2024-06-27", credits: 448, cost: 490 },
    { date: "2024-06-28", credits: 149, cost: 200 },
    { date: "2024-06-29", credits: 103, cost: 160 },
    { date: "2024-06-30", credits: 446, cost: 400 },
]

const chartConfig = {
    visitors: {
        label: "Visitors",
    },
    cost: {
        label: "Cost",
        color: "#fcba03",
    },
    credits: {
        label: "Credits",
        color: "#0384fc",
    },
} satisfies ChartConfig

export function UsageOverTimeChart({ title, description, data = [] }: { title: string, description: string, data: any[] }) {
    const [timeRange, setTimeRange] = React.useState("90d")



    // const filteredData = data.filter((item) => {
    //     const date = new Date(item.date)
    //     const referenceDate = new Date("2026-03-21")
    //     let daysToSubtract = 90
    //     if (timeRange === "30d") {
    //         daysToSubtract = 30
    //     } else if (timeRange === "7d") {
    //         daysToSubtract = 7
    //     }
    //     const startDate = new Date(referenceDate)
    //     startDate.setDate(startDate.getDate() - daysToSubtract)
    //     return date >= startDate
    // })

    const convertedData = data.map((item, index) => {
        return {
            date: item.date,
            credits: item.credits?.toFixed(0),
            cost: (item.cost * (index * 5))?.toFixed(0),
        }
    })

    return (
        <div className="bg-[--theme-card-bg] rounded-lg p-4">
            <div className="bg-[--theme-card-bg] rounded-lg p-4">
                <h2 className="dashboard-card-title text-[--theme-text]">{title}</h2>

                {/* <Select value={timeRange} onValueChange={setTimeRange}>
                    <SelectTrigger
                        className="hidden w-[160px] rounded-lg sm:ml-auto sm:flex"
                        aria-label="Select a value"
                    >
                        <SelectValue placeholder="Last 3 months" />
                    </SelectTrigger>
                    <SelectContent className="rounded-xl">
                        <SelectItem value="90d" className="rounded-lg">
                            Last 3 months
                        </SelectItem>
                        <SelectItem value="30d" className="rounded-lg">
                            Last 30 days
                        </SelectItem>
                        <SelectItem value="7d" className="rounded-lg">
                            Last 7 days
                        </SelectItem>
                    </SelectContent>
                </Select> */}
            </div>
            <div className="">
                <ChartContainer
                    config={chartConfig}
                    className="aspect-auto h-[250px] w-full"
                >
                    <AreaChart data={convertedData}
                        margin={{
                            left: 20,
                            right: 20,
                            top: 20,
                            bottom: 10,
                        }}
                    >
                        <defs>
                            <linearGradient id="fillGradient1" x1="0" y1="0" x2="0" y2="1">
                                <stop
                                    offset="5%"
                                    stopColor="#0084ffbb"
                                    stopOpacity={0.8}
                                />
                                <stop
                                    offset="95%"
                                    stopColor="#0084ffbb"
                                    stopOpacity={0.1}
                                />
                            </linearGradient>
                            <linearGradient id="fillGradient2" x1="0" y1="0" x2="0" y2="1">
                                <stop
                                    offset="5%"
                                    stopColor="#e5ff00bb"
                                    stopOpacity={0.8}
                                />
                                <stop
                                    offset="95%"
                                    stopColor="#e5ff00bb"
                                    stopOpacity={0.1}
                                />
                            </linearGradient>
                        </defs>
                        <CartesianGrid vertical={false} />
                        <XAxis
                            dataKey="date"
                            tickLine={true}
                            axisLine={false}
                            tickMargin={8}
                            minTickGap={32}
                            tickFormatter={(value) => {
                                const date = new Date(value)
                                return date.toLocaleDateString("en-US", {
                                    month: "short",
                                    day: "numeric",
                                })
                            }}
                        />
                        <ChartTooltip
                            cursor={false}
                            content={
                                <ChartTooltipContent
                                    className="text-[--theme-text] bg-[--theme-card-bg] border border-[--table-border] rounded-lg p-2 shadow-xl"

                                    labelFormatter={(value) => {
                                        return new Date(value).toLocaleDateString("en-US", {
                                            month: "short",
                                            day: "numeric",
                                        })
                                    }}
                                    indicator="dot"
                                />
                            }
                        />
                        <Area
                            dataKey="credits"
                            type="natural"
                            fill="url(#fillGradient1)"
                            stroke="#0384fc"
                            stackId="a"

                        />
                        <Area
                            dataKey="cost"
                            type="natural"
                            fill="url(#fillGradient2)"
                            stroke="#fcba03"
                            stackId="a"
                        />
                        <ChartLegend content={<ChartLegendContent />} />
                    </AreaChart>
                </ChartContainer>
            </div>
        </div>
    )
}
