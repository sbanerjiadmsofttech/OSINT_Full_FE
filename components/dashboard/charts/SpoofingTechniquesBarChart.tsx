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
  { browser: "chrome", visitors: 275, fill: "var(--color-chrome)" },
  { browser: "safari", visitors: 200, fill: "var(--color-safari)" },
  { browser: "firefox", visitors: 187, fill: "var(--color-firefox)" },
  { browser: "edge", visitors: 173, fill: "var(--color-edge)" },
  { browser: "other", visitors: 90, fill: "var(--color-other)" },
]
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
          <div className="flex flex-col gap-2">
            <p className="text-sm font-medium capitalize text-[--theme-text]">
              {payload[0].payload.technique}
            </p>
            <p className="text-sm flex items-center gap-2">
              <span className="text-[var(--theme-color)]">{payload[0].payload.count}</span>
              <span className="text-[var(--theme-text)]"> Domains</span>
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

// export function SpoofingTechniquesBarChart({ data }: { data: any }) {
//   // console.log(data);
//   if (!data) return null;
//   return (
//     <ChartContainer config={chartConfig}>
//       <BarChart
//         accessibilityLayer
//         data={data}
//         margin={{
//           left: 0,
//           right: 0,
//           top: 0,
//           bottom: 0,
//         }}
//         layout="horizontal"
//       >
//         <CartesianGrid vertical={false} horizontal={false} />
//         <Legend verticalAlign="top" height={36} color="black" />
//         <XAxis
//           dataKey="technique"
//           tickLine={false}
//           tickMargin={10}
//           axisLine={false}
//         //   tickFormatter={(value) => value.slice(0, 3)}
//         />
//         <YAxis
//           // label={{
//           //   value: "No. of Domains",
//           //   fill: "#ffffff",
//           //   fontSize: 12,
//           //   fontWeight: "semibold",
//           //   angle: -90,
//           //   position: "left",
//           //   offset: 0, // Increase offset for more spacing from numbers
//           // }}
//           tickLine={false}
//           tickMargin={0}
//           axisLine={false}
//         //   tickFormatter={(value) => value.slice(0, 3)}
//         />

//         <ChartTooltip
//           cursor={false}
//           content={
//             <CustomTooltip
//               active={undefined}
//               payload={undefined}
//               label={undefined}
//             />
//           }
//         />
//         <Bar dataKey="count" fill="#5c92ed" radius={8} />
//         {/* <Bar dataKey="cweCount" fill="#ff4754" radius={4} /> */}
//         {/* <Bar dataKey="attackPatterns" fill="#ff845e" radius={4} /> */}
//       </BarChart>
//     </ChartContainer>
//   );
// }
export function SpoofingTechniquesBarChart({ data }: { data: any }) {
  // console.log(data);
  if (!data) return null;
  return (
    <ChartContainer config={chartConfig} className="max-h-[300px]">
      <BarChart
        accessibilityLayer
        data={data}
        layout="vertical"
        margin={{
          left: 30,
          top: 20,
          bottom: 20,
          right: 20,
        }}
        barSize={20}
        barGap={20}
        barCategoryGap={20}
      >
        <YAxis
          dataKey="technique"
          type="category"
          tickLine={false}
          tickMargin={10}
          axisLine={false}
          tick={{ fill: "var(--theme-text)", fontSize: 12, fontWeight: "bold" }}
        // tickFormatter={(value) =>
        //   chartConfig[value as keyof typeof chartConfig]?.label
        // }
        />
        <XAxis dataKey="count" type="number" tick={{ fill: "var(--theme-text)", fontSize: 12, fontWeight: "bold" }} axisLine={false}
          tickMargin={5}
          tickLine={true}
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
        <Bar dataKey="count" layout="vertical" fill="var(--theme-color)" radius={8} />
      </BarChart>
    </ChartContainer>
  );
}
