"use client";

import { TrendingUp } from "lucide-react";
import { Label, Pie, PieChart, Sector } from "recharts";
import { PieSectorDataItem } from "recharts/types/polar/Pie";

import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { getRandomChartColor } from "@/lib/utils";

export const description = "A donut chart with an active sector";

const CustomTooltip = ({
  active,
  payload,
  label,
}: {
  active: any | undefined;
  payload: any | undefined;
  label: any | undefined;
}) => {
  if (active && payload && payload.length) {
    // console.log(payload);
    return (
      <>
        <div className="custom-tooltip flex  gap-2">
          <div
            className="w-[6px] h-[37px] rounded-sm"
            style={{ backgroundColor: payload[0].payload.fill }}
          ></div>
          <div className="">
            <p className="text-sm font-medium capitalize text-[#fff]">
              {payload[0].payload.severity}
            </p>
            <p className="text-[10px] font-light text-[#A8A8A8]">
              {payload[0].payload.value} Passwords
            </p>
          </div>
          {/* <p className="text-[12px] font-light">Click to see data</p> */}
        </div>
      </>
    );
  }
  return null;
};

const chartData = [
  { browser: "chrome", visitors: 275, fill: "var(--color-chrome)" },
  { browser: "safari", visitors: 200, fill: "var(--color-safari)" },
  { browser: "firefox", visitors: 187, fill: "var(--color-firefox)" },
  { browser: "edge", visitors: 173, fill: "var(--color-edge)" },
  { browser: "other", visitors: 90, fill: "var(--color-other)" },
];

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
} satisfies ChartConfig;

export function PasswordStrengthAnalysisPieChart({ data }: { data: any }) {
  if (!data) return null;
  const chartData = data.map((item: any, index: number) => ({
    title: item.title,
    severity: item.severity || "Unknown",
    value: item.value,
    fill: getRandomChartColor(index),
  }));

  return (
    <>
      <ChartContainer
        config={chartConfig}
        className="mx-auto aspect-square max-h-[250px]"
      >
        <PieChart>
          <ChartTooltip
            cursor={false}
            content={
              <CustomTooltip
                active={undefined}
                payload={undefined}
                label={undefined}
              />
            }
          />
          <Pie
            data={chartData}
            dataKey="value"
            nameKey="severity"
            innerRadius={60}
            strokeWidth={5}
            activeIndex={0}
            activeShape={({ outerRadius = 0, ...props }: PieSectorDataItem) => (
              <Sector {...props} outerRadius={outerRadius + 10} />
            )}
          />
        </PieChart>
      </ChartContainer>
      <div className="grid grid-cols-3 gap-4">
        {chartData.map((item: any, index: number) => (
          <div
            key={index}
            className={`flex items-end justify-center align-baseline gap-2`}
          >
            <span
              className="text-2xl font-medium leading-none"
              style={{ color: item.fill }}
            >
              {item.value}
            </span>
            <span className="text-sm mb-[1px] leading-none text-[--theme-text-secondary]">
              {item.severity}
            </span>
          </div>
        ))}
      </div>
    </>
  );
}
