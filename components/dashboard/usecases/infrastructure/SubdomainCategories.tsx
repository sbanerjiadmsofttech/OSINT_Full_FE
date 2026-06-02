"use client";

import { TrendingUp } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  LabelList,
  Legend,
  XAxis,
  YAxis,
} from "recharts";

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
import { getRandomChartColor } from "@/lib/utils";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export const description = "A bar chart with a custom label";

const chartData = [
  { month: "January", desktop: 186, mobile: 80 },
  { month: "February", desktop: 305, mobile: 200 },
  { month: "March", desktop: 237, mobile: 120 },
  { month: "April", desktop: 73, mobile: 190 },
  { month: "May", desktop: 209, mobile: 130 },
  { month: "June", desktop: 214, mobile: 140 },
];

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
        <div className="custom-tooltip flex  gap-2">
          <div
            className="w-[6px] h-[37px] rounded-sm"
            style={{ backgroundColor: payload[0].payload.fill }}
          ></div>
          <div className="">
            <p className="text-sm font-medium capitalize text-[#fff]">
              {payload[0].payload.category}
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

const chartConfig = {
  desktop: {
    label: "Desktop",
    color: "#4b99f2",
  },
  mobile: {
    label: "Mobile",
    color: "#e05555",
  },
  label: {
    color: "#ffffff",
  },
} satisfies ChartConfig;

export function SubdomainCategories({
  data,
  handleListDataClick,
}: {
  data: any;
  handleListDataClick: (data: any, title: string) => void;
}) {
  if (!data) return null;
  const chartData = data.map((item: any, index: number) => ({
    category: item.category,
    count: item.count,
    fill: getRandomChartColor(index),
    list: item.data,
  }));
  const handleClick = (val: any, index: any) => {
    handleListDataClick(
      val.list.map((item: any) => ({ ...item, category: val.category })),
      "Subdomain Categories"
    );
  };
  return (
    <>
      <h2 className="dashboard-section-title mt-5">
        Subdomain Categories
      </h2>
      <p className="dashboard-section-description mb-2">
        Service types and exposure patterns
      </p>
      {/* <ChartContainer config={chartConfig}>
        <BarChart
          accessibilityLayer
          data={chartData}
          layout="vertical"
          margin={{
            right: 16,
          }}
        >
          <CartesianGrid horizontal={false} vertical={false} />
          <YAxis
            dataKey="category"
            type="category"
            tickLine={false}
            tickMargin={0}
            axisLine={false}
            tick={{ fill: "#ffffff", fontSize: 12, fontWeight: "bold" }}
          // tickFormatter={(value) => value.slice(0, 3)}
          // hide
          />
          <XAxis dataKey="count" type="number" hide />
          <ChartTooltip
            cursor={false}
            cursorStyle={{
              borderRight: "2px solid #4b99f2",
            }}
            content={
              <CustomTooltip
                active={undefined}
                payload={undefined}
                label={undefined}
              />
            }
          />
          <Bar
            dataKey="count"
            layout="vertical"
            // fill="var(--color-desktop)"
            radius={4}
            onClick={handleClick}
          >
           
            <LabelList
              dataKey="count"
              position="right"
              offset={8}
              className="fill-[#ffffff]"
              fontSize={12}
            />
          </Bar>
        </BarChart>
      </ChartContainer> */}
      <Table className="dashboard-table" containerClassName="max-h-[400px] overflow-y-auto mt-4 scrollbar-thin">
        <TableHeader>
          <TableRow>
            <TableHead>Category</TableHead>
            <TableHead>Subdomains Count</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {chartData.map((item: any, index: number) => (
            <TableRow key={index}>
              <TableCell className="text-[--theme-text] text-[14px] font-normal cursor-pointer hover:text-[--theme-color] hover:underline"
                onClick={() => handleListDataClick(item.list, "Subdomain Categories")}>{item.category}</TableCell>
              <TableCell>{item.count}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </>
  );
}
