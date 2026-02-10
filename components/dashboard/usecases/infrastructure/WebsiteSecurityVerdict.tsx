import React from "react";
import {
  Label,
  PolarGrid,
  PolarRadiusAxis,
  RadialBar,
  RadialBarChart,
} from "recharts";

import { SlCheck, SlQuestion } from "react-icons/sl";

import { ChartContainer } from "@/components/ui/chart";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { AnimatedCircularProgressBar } from "@/components/ui/animated-circular-progress-bar";

const chartData = [
  {
    browser: "safari",
    blacklisted: 50,
    fill: "var(--color-safari)",
    percent: 0,
    total: 97,
  },
];
const chartConfig = {
  visitors: {
    label: "Visitors",
  },
  blacklisted: {
    label: "Blacklisted",
    color: "#e05555",
  },
  safari: {
    label: "Safari",
    color: "#e05555",
  },
};

const WebsiteSecurityVerdict = ({
  data: websiteSecurity = {
    data: [],
    analysisStats: {},
    lastAnalysisDate: "",
    registrar: "",
  },
  domain = "",
  userType,
}: {
  data: any;
  domain: string;
  userType: number;
}) => {
  //   if (!data) return null;
  const total =
    websiteSecurity?.analysisStats?.malicious +
    websiteSecurity?.analysisStats?.suspicious +
    websiteSecurity?.analysisStats?.undetected +
    websiteSecurity?.analysisStats?.harmless +
    websiteSecurity?.analysisStats?.timeout;
  const chartData = [
    {
      blacklisted:
        websiteSecurity?.analysisStats?.malicious +
        websiteSecurity?.analysisStats?.suspicious,
      fill: "#e05555",
      percent: 0,
      total: total,
    },
  ];

  const endAngle =
    ((websiteSecurity?.analysisStats?.malicious +
      websiteSecurity?.analysisStats?.suspicious) /
      total) *
    360;
  return (
    <>
      <h2 className="dashboard-section-title mt-5">Website Security Verdict</h2>
      <p className="dashboard-section-description mb-2">
        Summarize whether the website infrastructure is associated with malicious or suspicious activity based on threat intelligence checks.
      </p>

      <div className="w-full h-full grid grid-cols-3 lg:grid-cols-6 gap-4 py-3">
        <div className="col-span-2 flex items-center  align-middle gap-2">
          <div className="flex items-end gap-1 bg-[#4AAF561A] border border-[#4AAF56] rounded-full p-4 px-8">
            <span className="text-[32px] font-medium text-[#4AAF56] p-0 leading-none">
              0
            </span>
            <span className="text-[16px] font-medium text-[--theme-text]">/ 95</span>
          </div>
          <div className="pl-1">
            <p className="text-[--theme-text] text-[24px] font-normal">Clean</p>
            <p className="text-[--theme-text-label] text-[14px] font-normal">Vendors flagged malicious activity</p>
          </div>
        </div>
        <div className="col-span-1">

        </div>
        <div className="col-span-1">
          <label htmlFor="" className="text-[--theme-text-label] text-[14px] font-medium">Target Domain</label>
          <p className="text-[--theme-text] text-[20px] font-normal">{domain || "N/A"}</p>
        </div>
        <div className="col-span-1">
          <label htmlFor="" className="text-[--theme-text-label] text-[14px] font-medium">Domain Registrar</label>
          <p className="text-[--theme-text] text-[14px] font-normal">{websiteSecurity?.registrar || "N/A"}</p>
        </div>
        <div className="col-span-1">
          <label htmlFor="" className="text-[--theme-text-label] text-[14px] font-medium">Last Analysis Date</label>
          <p className="text-[--theme-text] text-[14px] font-normal">{websiteSecurity?.lastAnalysisDate || "N/A"}</p>
        </div>
      </div>
      {/* <div className="col-span-1 md:col-span-2 lg:col-span-1">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-[280px]"
        >
          <RadialBarChart
            data={chartData}
            startAngle={0}
            endAngle={endAngle}
            innerRadius={120}
            outerRadius={150}
          >
            <PolarGrid
              gridType="circle"
              radialLines={false}
              stroke="none"
              className="first:fill-[#242424] last:fill-[#161616]"
              polarRadius={[125, 113]}
            />
            <RadialBar dataKey="undetected" cornerRadius={10} />
            <PolarRadiusAxis tick={false} tickLine={false} axisLine={false}>
              <Label
                content={({ viewBox }) => {
                  if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                    if (
                      !viewBox ||
                      typeof viewBox.cx !== "number" ||
                      typeof viewBox.cy !== "number"
                    ) {
                      return null;
                    }

                    const { cx, cy } = viewBox;
                    return (
                      <text
                        x={cx}
                        y={cy}
                        textAnchor="middle"
                        dominantBaseline="middle"
                      >
                        <tspan
                          x={cx}
                          y={cy}
                          className={`font-bold bg-red-500 ${endAngle > 0 ? "fill-[#e05555]" : "fill-[#00cc66]"
                            }`}
                          style={{ display: "inline-block", width: "50px" }}
                        >
                          <tspan className="text-5xl">
                            {chartData[0].blacklisted}
                          </tspan>
                          <tspan className="text-4xl fill-[#f0f0f0] mt-2">
                            /{chartData[0].total}
                          </tspan>
                        </tspan>

                        <tspan x={cx} y={cy + 28} className="fill-[#cfcfcf]">
                          Vendors
                        </tspan>
                      </text>
                    );
                  }
                }}
              />
            </PolarRadiusAxis>
          </RadialBarChart>
        </ChartContainer>
        <div className="w-full pt-3 pb-2">
          <p className="text-[14px] text-[#fffefe]">
            <span className=" text-[#2ee06a]">
              {websiteSecurity?.summary || "N/A"}
            </span>{" "}
          </p>

          <div className="flex flex-col mt-4 border-t border-white/10 pt-4">
            <p className="text-[12px] text-[#cfcfcf] flex mt-1">
              Domain Registrar: {websiteSecurity?.registrar || "N/A"}
            </p>
            <p className="text-[12px] text-[#cfcfcf] mt-2">
              Scanned Domain: {domain || "N/A"}
            </p>
            <p className="text-[12px] text-[#cfcfcf] mt-2">
              Last Analysis Date: {websiteSecurity?.lastAnalysisDate || "N/A"}
            </p>
          </div>
        </div>

       
      </div> */}
      <Table
        className="dashboard-table mt-4 "
        containerClassName="max-h-[450px] overflow-y-auto scrollbar-thin"
      >
        <TableHeader>
          <TableRow>
            <TableHead className="bg-gray-500/10 text-white">
              Vendor
            </TableHead>
            <TableHead className="bg-gray-500/10 text-white">
              Detection Type
            </TableHead>
            <TableHead className="bg-gray-500/10 text-white">
              Engine Name
            </TableHead>
            <TableHead className="bg-gray-500/10 text-white">
              Category
            </TableHead>
            <TableHead className="bg-gray-500/10 text-white">
              Result
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {websiteSecurity?.data?.map((item: any, itemIndex: number) => (
            <TableRow
              key={itemIndex}
              className={`${item["Vendor"] === "MASKED_DATA" ? "masked" : ""
                } `}
            >
              <TableCell>{item["Vendor"]}</TableCell>
              <TableCell>{item["Detection Method"]}</TableCell>
              <TableCell>{item["Engine Name"]}</TableCell>
              <TableCell>{item["Category"]}</TableCell>
              <TableCell className="">
                {item["Result"] == "clean" ? (
                  <span className="text-[12px] text-[#1cb85d] flex items-start gap-2">
                    <SlCheck className="w-4 h-4 text-[#1cb85d] " />
                    {item["Result"]}
                  </span>
                ) : (
                  <span className="text-[12px] text-[--theme-text-secondary] flex items-start gap-2">
                    <SlQuestion className="w-4 h-4 text-[--theme-text-secondary] " />
                    {item["Result"]}
                  </span>
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </>


  );
};

export default WebsiteSecurityVerdict;
