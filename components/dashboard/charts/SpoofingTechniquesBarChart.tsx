"use client";

import { TrendingUp } from "lucide-react";
import { Bar, BarChart, CartesianGrid, XAxis, Legend, YAxis } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
const chartData = [
  {
    severity: "Critical",
    cveCount: 186,
    cweCount: 80,
    attackPatterns: 100,
  },
  {
    severity: "High",
    cveCount: 305,
    cweCount: 200,
    attackPatterns: 200,
  },
  { severity: "Medium", cveCount: 237, cweCount: 120, attackPatterns: 120 },
  { severity: "Low", cveCount: 73, cweCount: 190, attackPatterns: 190 },
];

const chartConfig = {
  cveCount: {
    label: "No. of CVEs",
    color: "red",
  },
  cweCount: {
    label: "No. of CWE",
    color: "blue",
  },
  attackPatterns: {
    label: "Attack Patterns",
    color: "green",
  },
  count: {
    label: "Count",
    color: "#5c92ed",
  },
};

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
          <div className="flex flex-col gap-2">
            <p className="text-sm font-medium capitalize">
              {payload[0].payload.technique}
            </p>
            <p className="text-sm flex items-center gap-2">
              <span className="text-[#afc1ff]">{payload[0].payload.count}</span>
              <span className="text-[#b7c8ff]"> Domains</span>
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

export function SpoofingTechniquesBarChart({ data }: { data: any }) {
  // console.log(data);
  if (!data) return null;
  return (
    <ChartContainer config={chartConfig}>
      <BarChart
        accessibilityLayer
        data={data}
        margin={{
          left: 0,
          right: 0,
          top: 0,
          bottom: 0,
        }}
      >
        <CartesianGrid vertical={false} horizontal={false} />
        <Legend verticalAlign="top" height={36} color="black" />
        <XAxis
          dataKey="technique"
          tickLine={false}
          tickMargin={10}
          axisLine={false}
          //   tickFormatter={(value) => value.slice(0, 3)}
        />
        <YAxis
          // label={{
          //   value: "No. of Domains",
          //   fill: "#ffffff",
          //   fontSize: 12,
          //   fontWeight: "semibold",
          //   angle: -90,
          //   position: "left",
          //   offset: 0, // Increase offset for more spacing from numbers
          // }}
          tickLine={false}
          tickMargin={0}
          axisLine={false}
          //   tickFormatter={(value) => value.slice(0, 3)}
        />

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
        <Bar dataKey="count" fill="#5c92ed" radius={8} />
        {/* <Bar dataKey="cweCount" fill="#ff4754" radius={4} /> */}
        {/* <Bar dataKey="attackPatterns" fill="#ff845e" radius={4} /> */}
      </BarChart>
    </ChartContainer>
  );
}
