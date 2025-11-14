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
            <p className="text-sm font-medium">{label} : </p>
            <p className="text-sm">{payload[0].value} Leaks</p>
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
}: {
  data: any[];
  onValueClick: (value: any) => void;
}) => {
  if (!data || data.length === 0) {
    return null;
  }

  const handleClick = (val: any, index: any) => {
    onValueClick({
      year: val?.activePayload?.[0]?.payload.year,
      accounts: val?.activePayload?.[0]?.payload.accounts,
    });
    // openSheet(
    //   val?.activePayload?.[0]?.payload?.data,
    //   "table",
    //   `Leaks in Year: ${val?.activePayload?.[0]?.payload?.label}`
    // );
  };

  // const groupedByYear = data.reduce((acc, item) => {
  //   if (!item.data || item.data.length === 0) {
  //     item.data = [];
  //   }
  //   const year = new Date(item.label).getFullYear();
  //   if (!acc[year]) {
  //     acc[year] = {
  //       value: 0,
  //       data: [],
  //     };
  //   }
  //   acc[year].value += item.value;
  //   acc[year].data = [...acc[year].data, ...item.data];
  //   return acc;
  // }, {});

  // const resultByYear = Object.entries(groupedByYear).map(([year, payload]) => ({
  //   label: year,
  //   value: payload.value,
  //   data: payload.data,
  // }));

  return (
    <div className="p-[24px]">
      <h2 className="text-[24px] font-semibold text-[#fff]">
        <span>Breach Exposure Timeline</span>
      </h2>
      <p className="text-[16px] font-normal text-[#A8A8A8] mt-2">
        Visualize the timeline of breach exposures over the years.
      </p>
      <ChartContainer config={chartConfig} className="w-[100%] h-[400px]">
        <AreaChart
          accessibilityLayer
          data={data}
          margin={{
            left: 10,
            right: 10,
            top: 30,
            bottom: 30,
          }}
          className="text-white cursor-pointer"
          onClick={handleClick}
        >
          <CartesianGrid vertical={true} horizontal={true} stroke="#a8a8a827" />
          <XAxis
            label={{
              value: "Click on a year to view detailed data.",
              fill: "#ffffff88",
              fontSize: 12,
              fontWeight: "semibold",
              angle: 0,
              position: "bottom",
              offset: 20,
            }}
            name="Year"
            dataKey="year"
            tickLine={false}
            axisLine={false}
            tickMargin={15}
            tickFormatter={(value) => value}
            tick={{ fill: "#ffffff", fontSize: 12, fontWeight: "bold" }}
          />
          <YAxis
            label={{
              value: "Breach Count",
              fill: "#ffffff",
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
            tick={{ fill: "#ffffff", fontSize: 10, fontWeight: "bold" }}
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
              <stop offset="5%" stopColor="#428bff" stopOpacity={0.7} />
              <stop offset="95%" stopColor="#428bff" stopOpacity={0.1} />
            </linearGradient>
          </defs>
          <Area
            dataKey="count"
            type="natural"
            fill="url(#fillValue)"
            fillOpacity={1}
            stroke="rgba(66, 139, 255, 0.4)"
            strokeWidth={2}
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
