"use client";

import { TrendingUp } from "lucide-react";
import { Legend, Pie, PieChart } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { getRandomChartColor } from "@/lib/utils";

export const description = "A pie chart with a label";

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
              {payload[0].payload.provider}
            </p>
            <p className="text-[10px] font-light text-[#A8A8A8]">
              {payload[0].payload.count} Subdomains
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
  { browser: "chrome", visitors: 275, fill: "#1e40af" },
  { browser: "safari", visitors: 200, fill: "#3b82f6" },
  { browser: "firefox", visitors: 187, fill: "#60a5fa" },
  { browser: "edge", visitors: 173, fill: "#93c5fd" },
  { browser: "other", visitors: 90, fill: "#bfdbfe" },
];

const chartConfig = {
  visitors: {
    label: "Visitors",
  },
  chrome: {
    label: "Chrome",
    color: "#1e40af",
  },
  safari: {
    label: "Safari",
    color: "#3b82f6",
  },
  firefox: {
    label: "Firefox",
    color: "#60a5fa",
  },
  edge: {
    label: "Edge",
    color: "#93c5fd",
  },
  other: {
    label: "Other",
    color: "#bfdbfe",
  },
} satisfies ChartConfig;

export function HostingProvidersDistribution({
  data,
  handleListDataClick,
}: {
  data: any;
  handleListDataClick: (data: any, title: string) => void;
}) {
  if (!data) return null;

  // Deduplicate data by host_ip_str + cloud_provider
  const chartData = data.map((item: any, index: number) => {
    const seen = new Set();
    const itemData = item.data.filter((item: any) => {
      const key = `${item.host_ip_str}_${item.cloud_provider}`;
      if (seen.has(key)) {
        return false;
      }
      seen.add(key);
      return true;
    });
    return {
      provider: item.provider,
      count: item.count,
      percentage: item.percentage,
      fill: getRandomChartColor(index),
      list: itemData,
    };
  });

  const handleClick = (val: any, index: any) => {
    handleListDataClick(val.list, "Hosting Providers");
  };

  return (
    <ChartContainer
      config={chartConfig}
      className="[&_.recharts-pie-label-text]:fill-[#ffffff] mx-auto aspect-square max-h-[350px] pb-0"
    >
      <PieChart>
        <ChartTooltip
          cursor={true}
          cursorStyle={
            {
              // borderRight: "2px solid red",
            }
          }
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
          dataKey="count"
          label
          nameKey="provider"
          onClick={handleClick}
        />
        <Legend verticalAlign="bottom" height={36} color="black" />
      </PieChart>
    </ChartContainer>
  );
}
