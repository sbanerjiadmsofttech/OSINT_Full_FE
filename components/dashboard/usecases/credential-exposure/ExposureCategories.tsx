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
    <div className="col-span-1 lg:col-span-3 xl:col-span-3">
      <Table
        className="w-full dashboard-table"
        containerClassName="max-h-[425px] min-h-[425px] overflow-y-auto scrollbar-thin bg-[var(--theme-card-bg)] rounded-lg p-2"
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
                  className={`px-3 py-1 rounded-full bg-[#4e202024] text-[#FF4444] font-semibold text-xs`}
                >
                  {item.severity === "Critical" ? (
                    <span className="text-[#FF4444]">Critical</span>
                  ) : item.severity === "High" ? (
                    <span className="text-[#eb7200]">High</span>
                  ) : item.severity === "Medium" ? (
                    <span className="text-[#ffe677]">Medium</span>
                  ) : (
                    <span className="text-[#7a88c5]">Low</span>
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
