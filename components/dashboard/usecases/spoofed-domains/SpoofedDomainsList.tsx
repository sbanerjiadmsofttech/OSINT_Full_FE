import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { MdOutlineInfo } from "react-icons/md";

const SpoofedDomainsList = ({
  data,
  handleSelectDomain,
  userType,
}: {
  data: any[];
  handleSelectDomain: (domain: any) => void;
  userType: number;
}) => {
  if (!data || data.length === 0) {
    return null;
  }
  const handleSelectDomainClick = (domain: any) => {
    handleSelectDomain(domain);
  };
  return (
    <>
      <h2 className="dashboard-section-title mt-5">Spoofed Domains</h2>
      <p className="dashboard-section-description mb-2">
        List of spoofed domains
      </p>
      <Table
        className="w-full dashboard-table"
        containerClassName="max-h-[400px] overflow-y-auto mt-3 border-b border-[var(--table-border)] rounded-lg"
      >
        <TableHeader>
          <TableRow>
            <TableHead className="w-[150px]">Domain</TableHead>
            <TableHead className="w-[150px]">IP Address</TableHead>
            <TableHead className="w-[120px]">Risk Score</TableHead>
            <TableHead className="w-[120px]">Risk Level</TableHead>
            <TableHead className="w-[100px]">Status</TableHead>
            <TableHead className="w-[100px]">Classification</TableHead>
            <TableHead className="">Registrar</TableHead>
            <TableHead className="w-[100px]">MX Records</TableHead>
            {/* <TableHead className="w-[100px]">More info</TableHead> */}
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((item: any, index: number) => (
            <TableRow
              className={`cursor-pointer ${item.domain === "MASKED_DATA" ? "masked" : ""
                }`}
              key={index}
            >
              <TableCell className="w-[150px]">
                <span
                  className="flex items-center gap-2  "
                  onClick={() => handleSelectDomainClick(item)}
                >
                  {item.domain}
                  {/* {item.dns_mx && (
                  <span className="flex items-center gap-1 border border-[#eca368] rounded-md px-2 py-1 text-[#eca368] text-[10px]">
                    <MdOutlineEmail className="text-sm" /> MX
                  </span>
                )} */}
                  <MdOutlineInfo className="text-[20px]  hover:text-[#77a9ff] cursor-pointer" />
                </span>
              </TableCell>
              <TableCell className="w-[150px]">{item.ip}</TableCell>
              <TableCell className="w-[120px]">{item.risk_score}</TableCell>
              <TableCell className="w-[120px]">{item.risk_level}</TableCell>
              <TableCell className="w-[100px]">{item.status}</TableCell>
              <TableCell className="">{item.website_classification}</TableCell>
              <TableCell className="">{item.registrar}</TableCell>
              <TableCell className="w-[100px]">
                {item.dns_mx?.join(", ")}
              </TableCell>
              {/* <TableCell className="w-[100px] flex justify-end">
              <Button onClick={() => handleSelectDomainClick(item)}>
                info
              </Button>
            </TableCell> */}
            </TableRow>
          ))}
          {/* <TableRow>
          <TableCell className="w-[150px]">
            <span className="flex items-center gap-2">
              {data[0].domain}
              {data[0].dns_mx && (
                <span className="flex items-center gap-1 border border-[#eca368] rounded-md px-2 py-1 text-[#eca368] text-[10px]">
                  <MdOutlineEmail className="text-sm" /> MX
                </span>
              )}
            </span>
          </TableCell>
          <TableCell className="w-[150px]">{data[0].ip}</TableCell>
          <TableCell className="w-[120px]">{data[0].risk_score}</TableCell>
          <TableCell className="w-[120px]">{data[0].risk_level}</TableCell>
          <TableCell className="w-[100px]">{data[0].status}</TableCell>
          <TableCell className="">{data[0].registrar}</TableCell>
          <TableCell className="w-[100px] flex justify-end">
            <Button onClick={() => handleSelectDomainClick(data[0])}>
              info
            </Button>
          </TableCell>
        </TableRow> */}
        </TableBody>
      </Table>
    </>
  );
};

export default SpoofedDomainsList;
