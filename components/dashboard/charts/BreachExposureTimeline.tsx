import React from "react";

import {
  ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { TrendingUp } from "lucide-react";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";

const chartData = [
  { label: "January", value: 80 },
  { label: "February", value: 200 },
  { label: "March", value: 120 },
  { label: "April", value: 190 },
  { label: "May", value: 130 },
  { label: "June", value: 140 },
];

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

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
    return (
      <>
        <div className="custom-tooltip flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <p className="text-sm font-medium text-[--theme-text]">{label} : </p>
            <p className="text-sm text-[--theme-text]">{payload[0].value} Leaks</p>
          </div>
          {/* <p className="text-[12px] font-light">Click to see data</p> */}
        </div>
      </>
    );
  }
  return null;
};

const chartConfig: ChartConfig = {
  value: {
    label: "Month",
    color: "var(--chart-2)",
    icon: TrendingUp,
  },
  options: {
    // scales: {
    //   x: {
    //     ticks: {
    //       color: "white",
    //     },
    //   },
    // },
  },
};

const BreachExposureTimeline = ({
  data,
  onValueClick,
  userType,
}: {
  data: any[];
  onValueClick: (value: any) => void;
  userType: number;
}) => {
  if (!data || data.length === 0) {
    return null;
  }

  let filteredData = data;

  if (userType === 0) {
    filteredData = filteredData.filter(
      (item: any) => item.year !== "MASKED_DATA"
    );
  }

  const handleClick = (val: any, index: any) => {
    if (userType === 0) {
      return;
    }
    onValueClick({
      year: val?.activePayload?.[0]?.payload.year,
      accounts: val?.activePayload?.[0]?.payload.accounts,
    });
  };

  return (
    <div className="p-[24px] dashboard-card">
      <h2 className="text-[24px] font-normal text-[--theme-text]">
        <span>Exposure Activity Over Time</span>
      </h2>
      <p className="text-[12px] font-normal text-[--theme-text-secondary] mt-1">
        Visualize the timeline of breach exposures over the years.
      </p>
      <ChartContainer config={chartConfig} className="w-[100%] h-[300px]">
        <AreaChart
          accessibilityLayer
          data={filteredData}
          margin={{
            left: 10,
            right: 10,
            top: 40,
            bottom: 10,
          }}
          className="text-[--theme-text] cursor-pointer"
          onClick={handleClick}
        >
          <CartesianGrid vertical={true} horizontal={true} stroke="#a8a8a827" />
          <XAxis
            // label={{
            //   value:
            //     "Click on a year to view detailed data." +
            //     (userType === 0 ? " (available for premium users only)" : ""),
            //   fill: "#ffffff88",
            //   fontSize: 12,
            //   fontWeight: "semibold",
            //   angle: 0,
            //   position: "bottom",
            //   offset: 20,
            // }}
            name="Year"
            dataKey="year"
            tickLine={false}
            axisLine={false}
            tickMargin={15}
            tickFormatter={(value) => value}
            fontSize={12}
            tick={{ fill: "var(--theme-text)", fontSize: 12, fontWeight: "bold" }}
          />
          <YAxis
            label={{
              value: "Breach Count",
              fill: "var(--theme-text)",
              fontSize: 12,
              fontWeight: "semibold",
              angle: -90,
              position: "left",
              offset: 0, // Increase offset for more spacing from numbers
            }}
            dataKey="count"
            tickLine={false}
            axisLine={true}
            tickMargin={15}
            tickFormatter={(value) => value}
            tick={{ fill: "var(--theme-text)", fontSize: 10, fontWeight: "bold" }}
          />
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
          <defs>
            <linearGradient id="fillValue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--chart-color1)" stopOpacity={1} />
              <stop offset="95%" stopColor="var(--chart-color2)" stopOpacity={1} />
            </linearGradient>
          </defs>
          <Area
            dataKey="count"
            type="natural"
            fill="url(#fillValue)"
            fillOpacity={1}
            stroke="#7748FF"
            strokeWidth={1}
            strokeOpacity={0.8}
            stackId="a"
          />

          {/* <ChartLegend
            content={
              <ChartLegendContent
                nameKey="Breach Count By Year"
                about="Click on a year to view detailed data."
              />
            }
          /> */}
        </AreaChart>
      </ChartContainer>
    </div>
  );
};

export default BreachExposureTimeline;
