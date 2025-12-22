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

const SubdomainsList = ({
  data,
  handleSelectDomain,
}: {
  data: any[];
  handleSelectDomain: (domain: any) => void;
}) => {
  //   if (!data || data.length === 0) {
  //     return null;
  //   }
  const handleSelectDomainClick = (domain: any) => {
    handleSelectDomain(domain);
  };
  return (
    <div className="p-[24px]">
      <h2 className="text-[24px] font-semibold text-[#fff]">Subdomains List</h2>
      <p className="text-[16px] font-normal text-[#A8A8A8] mt-2">
        List of subdomains found in the infrastructure
      </p>
      <Table
        className="w-full custom-table"
        containerClassName="max-h-[350px] overflow-y-auto mt-3"
      >
        <TableHeader>
          <TableRow>
            <TableHead className="w-[250px]">Domain</TableHead>
            <TableHead className="w-[100px]">IP Address</TableHead>
            <TableHead className="w-[120px]">Risk Score</TableHead>
            <TableHead className="w-[120px]">Risk Level</TableHead>
            {/* <TableHead className="w-[100px]">Status</TableHead> */}
            <TableHead className="">Registrar</TableHead>
            <TableHead className="w-[100px]">DNS A Records</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((item: any, index: number) => (
            <TableRow
              className={`cursor-pointer ${
                item.domain === "MASKED_DATA" ? "masked" : ""
              }`}
              key={index}
            >
              <TableCell className="w-[250px]">
                <span
                  className="flex items-center gap-2  "
                  onClick={() => handleSelectDomainClick(item)}
                >
                  {item.domain}

                  <MdOutlineInfo className="text-[20px]  hover:text-[#77a9ff] cursor-pointer" />
                </span>
              </TableCell>
              <TableCell className="w-[100px]">{item.ip || "---"}</TableCell>
              <TableCell className="w-[120px]">
                {item.risk_score || "---"}
              </TableCell>
              <TableCell className="w-[120px]">
                {item.risk_level || "---"}
              </TableCell>
              {/* <TableCell className="w-[100px]">{item.status}</TableCell> */}
              <TableCell className="">{item.registrar || "---"}</TableCell>
              <TableCell className="w-[100px]">
                {item.dns_a?.join(", ")}
              </TableCell>
              {/* <TableCell className="w-[100px]">
                {item.dns_mx?.join(", ")}
              </TableCell> */}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default SubdomainsList;
