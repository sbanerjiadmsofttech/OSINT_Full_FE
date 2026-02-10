import {
  Table,
  TableHead,
  TableHeader,
  TableRow,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import React from "react";

const BreachSourceAnalysisSection = ({
  data,
  handleBreachSourcesAnalysisClick,
}: {
  data: any[];
  handleBreachSourcesAnalysisClick: (args: {
    source: any;
    accounts: any[];
  }) => void;
}) => {
  return (
    <>
      <h2 className="dashboard-section-title mt-5">Breach Sources Analysis</h2>
      <p className="dashboard-section-description mb-2">
        Click on a source to view detailed account information
      </p>
      <Table
        className="w-full dashboard-table"
        containerClassName="max-h-[400px] overflow-y-auto mt-3 scrollbar-thin"
      >
        <TableHeader>
          <TableRow>
            <TableHead className="w-[200px]">Source</TableHead>
            <TableHead className="w-[120px]">Account Count</TableHead>
            <TableHead className="w-[100px]">Year</TableHead>
            <TableHead className="w-[120px] text-right">Risk Level</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody className="">
          {data?.map((source: any, index: number) => (
            <TableRow
              key={index}
              className={source.source === "MASKED_DATA" ? "masked" : ""}
            >
              <TableCell>
                <span
                  className="text-[--theme-text] font-bold cursor-pointer hover:text-[var(--theme-color)] hover:underline"
                  onClick={() =>
                    handleBreachSourcesAnalysisClick({
                      source: source.source,
                      accounts: source.accounts,
                    })
                  }
                >
                  {source.source}
                </span>
              </TableCell>
              <TableCell>{source?.accountCount || 0}</TableCell>
              <TableCell>{source?.year || "Unknown"}</TableCell>
              <TableCell className="text-right">
                <span className={`${source?.riskLevel === "critical" ? "text-[#FF2B55]" : source?.riskLevel === "high" ? "text-[#FFA500]" : source?.riskLevel === "medium" ? "text-[#FFA500]" : source?.riskLevel === "low" ? "text-[#9e9e9e]" : "text-[#9e9e9e]"} px-4 py-2 text-[12px]`}>
                  {source?.riskLevel || "Unknown"}
                </span>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </>
  );
};

export default BreachSourceAnalysisSection;
