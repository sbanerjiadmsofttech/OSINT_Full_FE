import { WorldMapAcceternity } from "@/components/customComponents/WorldMapAcceternity";
import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const HostGoegraphicDistribution = ({
  data,
  userType,
}: {
  data: any;
  userType: number;
}) => {
  if (!data) return null;
  let dots = data.map((item: any) => ({
    start: {
      lat: item.latitude,
      lng: item.longitude,
      label: item.city,
      frequency: "high",
      ip: item.ip_str,
    },
  }));
  dots = dots.filter((item: any) => item.start.ip !== "MASKED_DATA" && item.start.ip !== null);

  let ipsByCountry = data.reduce((acc: Record<string, number>, item: any) => {
    const country =
      item.country_name && typeof item.country_name === "string"
        ? item.country_name
        : "Unknown";
    acc[country] = (acc[country] || 0) + 1;
    return acc;
  }, {});

  // console.log("ipsByCountry", ipsByCountry);
  return (
    <>
      <h2 className="dashboard-section-title mt-5">Host IP Location & Details</h2>
      <p className="dashboard-section-description mb-2">
        Geographical breakdown and technical details for hosting infrastructure,
        including IPs, ports, ISPs, and more.
      </p>

      <div className="w-full h-full mt-4">
        <div className="grid grid-cols-3 gap-4">
          <div className="col-span-2 p-2 bg-[var(--theme-card-bg)] rounded-lg border border-[var(--table-border)]">

            <WorldMapAcceternity
              dots={dots}
              showLines={false}
              frequencyColors={{
                high: "#FF3B30", // Red
                medium: "#FF9500", // Orange
                low: "#0ea5e9", // Blue
              }}
              containerClassName=""
            />
          </div>
          <div className="col-span-1 h-full">
            <Table
              className="dashboard-table  "
              containerClassName="w-full py-0 overflow-y-auto rounded-lg h-full bg-[--table-body-bg]"
            >
              <TableHeader>
                <TableRow>
                  <TableHead className="bg-gray-500/10 text-white/90">
                    Location
                  </TableHead>
                  <TableHead className="bg-gray-500/10 text-white/90">
                    Number of IPs
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {Object.entries(ipsByCountry).map(
                  ([country, count]: [string | null, any], index: number) =>
                    country && count && country !== "Unknown" ? (
                      <TableRow
                        key={index}
                        className={`${country === "MASKED_DATA" ? "masked" : ""
                          }`}
                      >
                        <TableCell>{country || "---"}</TableCell>
                        <TableCell>{count || 0}</TableCell>
                      </TableRow>
                    ) : null
                )}
              </TableBody>
            </Table>
          </div>
        </div>

        <Table
          className="dashboard-table"
          containerClassName="w-full py-0 max-h-[400px] overflow-y-auto mt-4 h-full"
        >
          <TableHeader>
            <TableRow>
              <TableHead className="">IP Address</TableHead>
              <TableHead className="">Open Ports</TableHead>
              <TableHead className="">Country</TableHead>
              <TableHead className="">City</TableHead>
              <TableHead className="">Org</TableHead>
              <TableHead className="">ISP</TableHead>
              <TableHead className="">ASN</TableHead>
              {/* <TableHead className="">Tags</TableHead> */}
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((item: any, itemIndex: number) => {
              if (item.ip_str) {
                return (
                  <TableRow
                    key={itemIndex}
                    className={`${item.ip_str === "MASKED_DATA" ? "masked" : ""
                      }`}
                  >
                    <TableCell>{item.ip_str || "---"}</TableCell>
                    <TableCell>{item.ports || "---"}</TableCell>
                    <TableCell>{item.country_name || "---"}</TableCell>
                    <TableCell>{item.city || "---"}</TableCell>
                    <TableCell>{item.org || "---"}</TableCell>
                    <TableCell>{item.isp || "---"}</TableCell>
                    <TableCell>{item.asn || "---"}</TableCell>
                    {/* <TableCell>{item.tags || "---"}</TableCell> */}
                  </TableRow>
                );
              }
              return null;
            })}
          </TableBody>
        </Table>
      </div>
    </>
  );
};

export default HostGoegraphicDistribution;
