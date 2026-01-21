import ShowPassword from "@/components/customComponents/ShowPassword";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import React from "react";

const ExposedAccountsSection = ({ data }: { data: any[] }) => {
  if (!data || data.length === 0) return null;
  return (
    <>
      <h2 className="dashboard-section-title mt-5">Exposed Accounts</h2>
      <p className="dashboard-section-description mb-2">
        Detailed view of exposed accounts
      </p>
      <Table
        className="w-full dashboard-table"
        containerClassName="max-h-[400px] overflow-y-auto mt-4 scrollbar-thin"
      >
        <TableHeader>
          <TableRow>
            <TableHead className="w-[130px]">Email</TableHead>
            <TableHead className="w-[150px]">Password</TableHead>
            <TableHead className="w-[200px]">Source</TableHead>
            <TableHead className="w-[150px] ">Date</TableHead>
            <TableHead className="w-[100px] text-right">Criticality</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody className="max-h-[400px] overflow-y-auto">
          {data?.map((account: any, index: number) => (
            <TableRow
              key={index}
              className={
                account["Breach Name"] === "MASKED_DATA" ? "masked" : ""
              }
            >
              <TableCell>{account["Email"] || "Unknown"}</TableCell>
              <TableCell>{account["Password"] ? <ShowPassword password={account["Password"]} /> : "Unknown"}</TableCell>
              <TableCell>{account["Breach Name"] || "Unknown"}</TableCell>
              <TableCell>{account["Breachdate"] || "Unknown"}</TableCell>
              <TableCell className="text-right">
                {account["Criticality"] || "Unknown"}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </>
  );
};

export default ExposedAccountsSection;
