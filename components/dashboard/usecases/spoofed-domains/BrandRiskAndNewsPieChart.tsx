import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart'
import React from 'react'
import { LabelList, Legend, Pie, PieChart, Sector } from 'recharts'
import { getRandomChartColor } from "@/lib/utils";
import { PieSectorDataItem } from 'recharts/types/polar/Pie';


// const chartData = [
//     { browser: "chrome", visitors: 275, fill: "var(--color-chrome)" },
//     { browser: "safari", visitors: 200, fill: "var(--color-safari)" },
//     { browser: "firefox", visitors: 187, fill: "var(--color-firefox)" },
//     { browser: "edge", visitors: 173, fill: "var(--color-edge)" },
//     { browser: "other", visitors: 90, fill: "var(--color-other)" },
// ]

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

const CustomTooltip = ({
    active,
    payload,
    label,
}: {
    active: any | undefined;
    payload: any | undefined;
    label: any | undefined;
}) => {
    // console.log(payload);
    if (active && payload && payload.length) {
        return (
            <>
                <div className="custom-tooltip flex flex-col gap-2">
                    <div className="flex flex-col ">
                        <p className="text-[10px] font-medium capitalize">
                            {payload[0].payload.tag}
                        </p>
                        <p className="text-[10px] flex items-center gap-2">
                            <span className="text-[#ffffff]">{payload[0].payload.count}</span>
                            <span className="text-[#ffffff]"> Risks</span>
                        </p>
                        {/* <p className="text-sm">
                {payload[0].technique} {payload[0].count}
              </p> */}
                    </div>
                    {/* <p className="text-[12px] font-light">Click to see data</p> */}
                </div>
            </>
        );
    }
    return null;
};

const BrandRiskAndNewsPieChart = ({ data, categories }: { data: any, categories: string[] }) => {

    const chartData = categories.map((tag: any, index: number) => {
        let count = 0;
        data.forEach((risk: any) => {
            if (risk.tag === tag) {
                count++;
            }
        });
        return {
            tag: tag,
            count: count,
            fill: getRandomChartColor(index),
        };
    });
    return (
        <ChartContainer
            config={chartConfig}
            className="[&_.recharts-text]:fill-background mx-auto aspect-square max-h-[350px]"
        >
            <PieChart margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
                <ChartTooltip
                    cursor={true}
                    content={<CustomTooltip active={undefined} payload={undefined} label={undefined} />}
                />
                <Pie data={chartData} dataKey="count" innerRadius={0} strokeWidth={5}
                // activeIndex={0} activeShape={({ outerRadius = 0, ...props }: PieSectorDataItem) => (
                //     <Sector {...props} outerRadius={outerRadius + 10} />
                // )}
                >
                    <LabelList
                        dataKey="tag"
                        className="fill-white"
                        stroke="none"
                        fontSize={6}
                        fontWeight="bold"
                        formatter={(value: keyof typeof chartConfig) =>
                            value
                        }
                    />
                </Pie>
                <Legend verticalAlign="bottom" height={0} color="black" payload={chartData.map((item: any) => ({
                    id: item.tag,
                    value: item.tag,
                    color: item.fill,
                }))} />
            </PieChart>
        </ChartContainer>
    )
}

export default BrandRiskAndNewsPieChart