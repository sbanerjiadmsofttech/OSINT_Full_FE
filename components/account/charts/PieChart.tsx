"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartConfig, ChartContainer } from "@/components/ui/chart"
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts"

const searchTypeData = [
    { usecase: "Credential Exposure", value: 12420, percentage: 42.5, color: "oklch(0.65 0.2 180)" },
    { usecase: "Brand Intelligence", value: 9850, percentage: 33.7, color: "oklch(0.7 0.18 280)" },
    { usecase: "Infrastructure Overview", value: 6950, percentage: 23.8, color: "oklch(0.75 0.16 60)" },
]

interface CustomTooltipProps {
    active?: boolean
    payload?: Array<{ payload: { usecase: string; value: number; percentage: number } }>
}

function CustomTooltip({ active, payload }: CustomTooltipProps) {
    if (active && payload && payload.length) {
        const data = payload[0].payload
        return (
            <div className="bg-popover border border-border rounded-lg p-3 shadow-xl">
                <p className="text-xs font-medium text-foreground mb-1">{data.usecase}</p>
                <p className="text-xs text-muted-foreground">
                    Credits: <span className="text-primary font-medium">{data.value.toLocaleString()}</span>
                </p>
                <p className="text-xs text-muted-foreground">
                    Share: <span className="text-foreground font-medium">{data.percentage}%</span>
                </p>
            </div>
        )
    }
    return null
}

const chartConfig = {
    visitors: {
        label: "Visitors",
    },
    chrome: {
        label: "Chrome",
        color: "var(--chart-1)",
    },
    safari: {
        label: "Safari",
        color: "var(--chart-2)",
    },
    firefox: {
        label: "Firefox",
        color: "var(--chart-3)",
    },
    edge: {
        label: "Edge",
        color: "var(--chart-4)",
    },
    other: {
        label: "Other",
        color: "var(--chart-5)",
    },
} satisfies ChartConfig


export function UsageByUsecaseChart({ title, description, data = [] }: { title: string, description: string, data: any[] }) {
    // console.log(data)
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
            <div className="flex items-center justify-center">
                <ChartContainer
                    config={chartConfig}
                    className=" h-[250px] w-1/2"
                >
                    <PieChart
                        margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
                    >
                        <Pie
                            data={data}
                            cx="50%"
                            cy="50%"
                            innerRadius={55}
                            outerRadius={100}
                            paddingAngle={2}
                            dataKey="value"
                            stroke="none"
                        >
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                        </Pie>
                        <Tooltip content={<CustomTooltip />} />
                    </PieChart>
                </ChartContainer>
                <div className="flex-1 space-y-2 w-1/2 pr-5">
                    {data.map((item, index) => (
                        <div key={index} className="flex items-center justify-between text-sm">
                            <div className="flex items-center gap-2">
                                <div className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                                <span className="text-muted-foreground text-xs">{item.usecase}</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="text-xs text-foreground font-medium">{item.value.toLocaleString()}</span>
                                <span className="text-xs text-muted-foreground w-12 text-right">{item.percentage}%</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

        </div>

    )
}
