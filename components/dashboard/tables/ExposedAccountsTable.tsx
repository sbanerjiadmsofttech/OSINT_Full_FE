import React from "react";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableCell,
  TableHead,
} from "@/components/ui/table";

const ExposedAccountsTable = ({
  data,
  filter,
}: {
  data: any[];
  filter: string;
}) => {
  if (!data || data.length === 0) return null;

  console.log(data, "data");

  const getFilteredData = () => {
    if (filter === "Total Exposures") {
      return data;
    } else if (filter === "Password Exposures") {
      const seenEmails = new Set();
      return data.filter((account: any) => {
        const email = account["Email"];
        const password = account["Password"];
        if (email && password !== null && !seenEmails.has(email)) {
          seenEmails.add(email);
          return true;
        }
        return false;
      });
    } else if (filter === "Breached Accounts") {
      // Find accounts with unique Email and select the first match, and add a count for how many times the email appears
      const emailCount: Record<string, number> = {};
      data.forEach((account: any) => {
        const email = account["Email"];
        if (email) {
          emailCount[email] = (emailCount[email] || 0) + 1;
        }
      });

      const seenEmails = new Set();
      return data
        .filter((account: any) => {
          const email = account["Email"];
          if (
            account["Breach Name"] !== null &&
            email &&
            !seenEmails.has(email)
          ) {
            seenEmails.add(email);
            return true;
          }
          return false;
        })
        .map((account: any) => ({
          ...account,
          count: emailCount[account["Email"]] || 1,
        }));
    } else if (filter === "Critical Risk") {
      const now = new Date();
      const oneYearAgo = new Date();
      oneYearAgo.setFullYear(now.getFullYear() - 1);

      return data.filter((account: any) => {
        const breachDateStr =
          account["Breach Date"] || account["Breachdate"] || "";
        const password = account["Password"];
        if (!breachDateStr || !password) return false;
        const breachDate = new Date(breachDateStr);
        // Breach date should be within the last 1 year and password should not be null or empty
        return (
          !isNaN(breachDate.getTime()) &&
          breachDate > oneYearAgo &&
          breachDate <= now &&
          password !== null &&
          password !== ""
        );
      });
    }
    return [];
  };
  return (
    <Table
      className="w-full custom-table"
      containerClassName="max-h-[300px] overflow-y-auto mt-3"
    >
      {/* <TableCaption>A list of your recent scans.</TableCaption> */}
      <TableHeader>
        <TableRow>
          <TableHead className="w-[130px]">Email</TableHead>
          <TableHead className="w-[150px]">Password</TableHead>

          {filter === "Breached Accounts" ? (
            <TableHead className="w-[100px]">Count</TableHead>
          ) : (
            <TableHead className="w-[150px] ">Date</TableHead>
          )}
        </TableRow>
      </TableHeader>
      <TableBody className="">
        {getFilteredData()?.map((account: any, index: number) => (
          <TableRow key={index}>
            <TableCell>{account["Email"] || "Unknown"}</TableCell>
            <TableCell>{account["Password"] || "Unknown"}</TableCell>
            {filter === "Breached Accounts" ? (
              <TableCell>{account["count"] || "Unknown"}</TableCell>
            ) : (
              <TableCell>{account["Breachdate"] || "Unknown"}</TableCell>
            )}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

export default ExposedAccountsTable;
