import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TableFooter,
} from "@/components/ui/table";

const ExposureCategories = ({ data }: { data: any[] }) => {
  if (!data || data.length === 0) return null;
  return (
    <div className="col-span-1 lg:col-span-3 xl:col-span-3 bg-[var(--theme-card-bg)] rounded-lg p-2">
      <h2 className="text-[24px] font-semibold text-[--theme-text]">
        Exposure Categories
      </h2>
      <p className="text-[16px] font-normal text-[--theme-text-secondary] mt-2">
        Identifying and categorizing exposed credentials
      </p>
      <Table
        className="w-full dashboard-table"
        containerClassName="max-h-[425px] min-h-[400px] overflow-y-auto scrollbar-thin mt-3"
      >
        <TableHeader>
          <TableRow>
            <TableHead>Exposure Type</TableHead>
            <TableHead>Count</TableHead>
            <TableHead>Severity</TableHead>
            <TableHead>Description</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((item: any, index: number) => (
            <TableRow
              key={index}
            //   style={{
            //     borderBottom:
            //       index !== data.length - 1
            //         ? "1px solid var(--theme-color) !important"
            //         : "none !important",
            //   }}
            >
              <TableCell
                style={{
                  padding: "25px 15px",
                }}
              >
                {item.type}
              </TableCell>
              <TableCell>{item.count}</TableCell>
              <TableCell>
                <span
                  className={`px-3 py-1 rounded-full ${item.severity === "Critical" ? "bg-[var(--critical-bg)]" : item.severity === "High" ? "bg-[var(--high-bg)]" : item.severity === "Medium" ? "bg-[var(--medium-bg)]" : "bg-[var(--low-bg)]"} font-semibold text-xs`}
                >
                  {item.severity === "Critical" ? (
                    <span className="text-[--critical]">Critical</span>
                  ) : item.severity === "High" ? (
                    <span className="text-[--high]">High</span>
                  ) : item.severity === "Medium" ? (
                    <span className="text-[--medium]">Medium</span>
                  ) : (
                    <span className="text-[--low]">Low</span>
                  )}
                </span>
              </TableCell>
              <TableCell>{item.description}</TableCell>
            </TableRow>
          ))}
        </TableBody>
        <TableFooter></TableFooter>
      </Table>
    </div>
  );
};

export default ExposureCategories;
