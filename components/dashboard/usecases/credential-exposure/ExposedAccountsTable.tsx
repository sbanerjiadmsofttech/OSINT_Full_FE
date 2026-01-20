import React from "react";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableCell,
  TableHead,
} from "@/components/ui/table";
import IdentityOverviewKpi from "./IdentityOverviewKpi";

const ExposedAccountsTable = ({
  data,
  filter,
  onBreachDataClick,
  sessionId,
  apolloData,
  userType,
}: {
  data: any[];
  filter: string;
  onBreachDataClick: (data: any) => void;
  sessionId: string;
  apolloData: any[];
  userType: number;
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

      // Return only unique emails that match critical risk (breach in last year and has a password)
      const seenEmails = new Set();
      return data.filter((account: any) => {
        const email = account["Email"];
        if (!email || seenEmails.has(email)) return false;

        const breachDateStr =
          account["Breach Date"] || account["Breachdate"] || "";
        const password = account["Password"];
        if (!breachDateStr || !password) return false;
        const breachDate = new Date(breachDateStr);
        // Breach date should be within the last 1 year and password should not be null or empty
        const matches =
          !isNaN(breachDate.getTime()) &&
          breachDate > oneYearAgo &&
          breachDate <= now &&
          password !== null &&
          password !== "";
        if (matches) seenEmails.add(email);
        return matches;
      });
    }
    return [];
  };
  const getFilteredApolloData = () => {
    const filteredEmails = getFilteredData().map(
      (account: any) => account["Email"]
    );
    return apolloData.filter((item: any) =>
      filteredEmails.includes(item["email"])
    );
  };
  // console.log(apolloData, "apolloData");
  // console.log(getFilteredApolloData(), "getFilteredApolloData");
  return (
    <>
      {/* <Table
        className="w-full dashboard-table"
        containerClassName="max-h-[300px] overflow-y-auto mt-3"
      >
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
      </Table> */}
      <IdentityOverviewKpi
        onBreachDataClick={onBreachDataClick}
        sessionId={sessionId}
        filteredEmails={getFilteredApolloData().map(
          (item: any) => item["email"]
        )}
        apolloData={getFilteredApolloData() || []}
        userType={userType}
      />
    </>
  );
};

export default ExposedAccountsTable;
