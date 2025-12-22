"use client";
import React, { useEffect, useState } from "react";
import gepData from "./gep.json";
import sclowyData from "./sclowy.json";
import munichreData from "./munichre.json";
import attsolData from "./attsol.json";
import spectraforceData from "./spectraforce.json";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { SlCheck } from "react-icons/sl";
import { IoClose } from "react-icons/io5";
import { FaCheck } from "react-icons/fa6";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const page = () => {
  const [selectedDomain, setSelectedDomain] = useState<string>("sclowy");
  const [data, setData] = useState<any[]>(sclowyData);
  const check = (item: any) => {
    if (item) {
      return <FaCheck className="w-4 h-4 text-[#1cb85d]" />;
    } else {
      return <IoClose className="w-4 h-4 text-[#e23232]" />;
    }
  };
  const getCountOfField = (key: any) => {
    if (!key) return 0;
    // Support checking existence of nested keys like "organization.country"

    return data.filter((obj: any) => {
      // Split the key by '.' to handle nested properties
      const keys = key.split(".");
      let value = obj;
      for (const k of keys) {
        if (value == null || typeof value !== "object" || !(k in value)) {
          return false;
        }
        value = value[k];
      }
      return value !== undefined && value !== null && value !== "";
    }).length;
  };

  const getpercentageOfField = (num: any) => {
    return ((num / data.length) * 100).toFixed(2);
  };

  useEffect(() => {
    if (selectedDomain) {
      if (selectedDomain === "gep") {
        setData(gepData);
      } else if (selectedDomain === "sclowy") {
        setData(sclowyData);
      } else if (selectedDomain === "munichre") {
        setData(munichreData);
      } else if (selectedDomain === "attsol") {
        setData(attsolData);
      } else if (selectedDomain === "spectraforce") {
        setData(spectraforceData);
      } else {
        setData([]);
      }
    }
  }, [selectedDomain]);
  return (
    <div className="text-white p-5">
      {/* <h2>YouTube Video Player</h2>
      <YouTubeCustomPlayer
        src="https://www.youtube.com/embed/y8GarOCKJuo"
        // autoPlay={true}
        className="w-[700px] h-[300px]"
      /> */}
      <h3 className="flex items-center gap-3 mb-3">
        <span className="text-[20px] font-semibold">Appollo Data preview</span>
        <Select
          defaultValue="sclowy"
          onValueChange={(value) => setSelectedDomain(value)}
        >
          <SelectTrigger className="[&>span]:flex [&>span]:items-center [&>span]:gap-3 [&>span_svg]:shrink-0  w-[200px] outline-none border border-[#424242] h-full py-3 px-5 bg-black/20 rounded-full">
            <SelectValue placeholder="Select Domain" />
          </SelectTrigger>
          <SelectContent className="[&_*[role=option]>span>svg]:shrink-0  [&_*[role=option]>span]:end-2 [&_*[role=option]>span]:start-auto [&_*[role=option]>span]:flex [&_*[role=option]>span]:items-center [&_*[role=option]>span]:gap-3 [&_*[role=option]]:pe-8 [&_*[role=option]]:ps-2 bg-[#181818] text-white border border-[#424242] rounded-lg">
            <SelectItem value="sclowy" className="px-5">
              <span className="truncate">SCLOWY</span>
            </SelectItem>
            <SelectItem value="gep" className="px-5">
              <span className="truncate">GEP</span>
            </SelectItem>
            <SelectItem value="munichre" className="px-5">
              <span className="truncate">MUNICHRE</span>
            </SelectItem>
            <SelectItem value="attsol" className="px-5">
              <span className="truncate">ATTSOL</span>
            </SelectItem>
            <SelectItem value="spectraforce" className="px-5">
              <span className="truncate">SPECTRAFORCE</span>
            </SelectItem>
          </SelectContent>
        </Select>
      </h3>
      <Table
        className="w-full custom-table"
        containerClassName=" overflow-y-auto border border-[#2b2b2b] rounded-lg max-h-[90svh] text-nowrap"
      >
        <TableHeader>
          <TableRow className="text-[10px]">
            <TableHead className={`text-white text-center`}>Name</TableHead>
            <TableHead
              className={`text-white ${
                Number(getpercentageOfField(getCountOfField("email"))) > 70
                  ? "bg-[#1cb85dc0]"
                  : ""
              }`}
            >
              Email ({getCountOfField("email")})
            </TableHead>
            <TableHead
              className={`text-white ${
                Number(getpercentageOfField(getCountOfField("title"))) > 70
                  ? "bg-[#1cb85dc0]"
                  : ""
              }`}
            >
              Title ({getCountOfField("title")})
            </TableHead>
            <TableHead
              className={`text-white ${
                Number(getpercentageOfField(getCountOfField("photo_url"))) > 70
                  ? "bg-[#1cb85dc0]"
                  : ""
              }`}
            >
              Photo
            </TableHead>
            <TableHead
              className={`text-white ${
                Number(getpercentageOfField(getCountOfField("headline"))) > 70
                  ? "bg-[#1cb85dc0]"
                  : ""
              }`}
            >
              Headline ({getCountOfField("headline")})
            </TableHead>
            <TableHead
              className={`text-white ${
                Number(getpercentageOfField(getCountOfField("city"))) > 70
                  ? "bg-[#1cb85dc0]"
                  : ""
              }`}
            >
              City ({getCountOfField("city")})
            </TableHead>
            <TableHead
              className={`text-white ${
                Number(getpercentageOfField(getCountOfField("state"))) > 70
                  ? "bg-[#1cb85dc0]"
                  : ""
              }`}
            >
              State ({getCountOfField("state")})
            </TableHead>
            <TableHead
              className={`text-white ${
                Number(getpercentageOfField(getCountOfField("country"))) > 70
                  ? "bg-[#1cb85dc0]"
                  : ""
              }`}
            >
              Country ({getCountOfField("country")})
            </TableHead>
            <TableHead
              className={`text-white ${
                Number(
                  getpercentageOfField(getCountOfField("formatted_address"))
                ) > 70
                  ? "bg-[#1cb85dc0]"
                  : ""
              }`}
            >
              Formatted Address ({getCountOfField("formatted_address")})
            </TableHead>
            <TableHead
              className={`text-white ${
                Number(getpercentageOfField(getCountOfField("time_zone"))) > 70
                  ? "bg-[#1cb85dc0]"
                  : ""
              }`}
            >
              Time Zone ({getCountOfField("time_zone")})
            </TableHead>
            <TableHead
              className={`text-white ${
                Number(
                  getpercentageOfField(getCountOfField("employment_history"))
                ) > 70
                  ? "bg-[#1cb85dc0]"
                  : ""
              }`}
            >
              Employment History
            </TableHead>
            <TableHead
              className={`text-white ${
                Number(
                  getpercentageOfField(getCountOfField("personal_emails"))
                ) > 70
                  ? "bg-[#1cb85dc0]"
                  : ""
              }`}
            >
              Personal Emails ({getCountOfField("personal_emails")})
            </TableHead>
            <TableHead
              className={`text-white ${
                Number(
                  getpercentageOfField(getCountOfField("organization.name"))
                ) > 70
                  ? "bg-[#1cb85dc0]"
                  : ""
              }`}
            >
              Org Name ({getCountOfField("organization.name")})
            </TableHead>
            <TableHead
              className={`text-white ${
                Number(
                  getpercentageOfField(
                    getCountOfField("organization.website_url")
                  )
                ) > 70
                  ? "bg-[#1cb85dc0]"
                  : ""
              }`}
            >
              Org Website ({getCountOfField("organization.website_url")})
            </TableHead>
            <TableHead
              className={`text-white ${
                Number(
                  getpercentageOfField(getCountOfField("organization.logo_url"))
                ) > 70
                  ? "bg-[#1cb85dc0]"
                  : ""
              }`}
            >
              Org Logo ({getCountOfField("organization.logo_url")}){" "}
            </TableHead>
            <TableHead
              className={`text-white ${
                Number(
                  getpercentageOfField(
                    getCountOfField("organization.linkedin_url")
                  )
                ) > 70
                  ? "bg-[#1cb85dc0]"
                  : ""
              }`}
            >
              Org LinkedIn ({getCountOfField("organization.linkedin_url")})
            </TableHead>
            <TableHead
              className={`text-white ${
                Number(
                  getpercentageOfField(
                    getCountOfField("organization.twitter_url")
                  )
                ) > 70
                  ? "bg-[#1cb85dc0]"
                  : ""
              }`}
            >
              Org Twitter ({getCountOfField("organization.twitter_url")})
            </TableHead>
            <TableHead
              className={`text-white ${
                Number(
                  getpercentageOfField(
                    getCountOfField("organization.facebook_url")
                  )
                ) > 70
                  ? "bg-[#1cb85dc0]"
                  : ""
              }`}
            >
              Org Facebook ({getCountOfField("organization.facebook_url")})
            </TableHead>
            <TableHead
              className={`text-white ${
                Number(
                  getpercentageOfField(getCountOfField("organization.phone"))
                ) > 70
                  ? "bg-[#1cb85dc0]"
                  : ""
              }`}
            >
              Org Phone ({getCountOfField("organization.phone")})
            </TableHead>
            <TableHead
              className={`text-white ${
                Number(
                  getpercentageOfField(
                    getCountOfField("organization.alexa_ranking")
                  )
                ) > 70
                  ? "bg-[#1cb85dc0]"
                  : ""
              }`}
            >
              Org Ranking ({getCountOfField("organization.alexa_ranking")})
            </TableHead>
            <TableHead
              className={`text-white ${
                Number(
                  getpercentageOfField(
                    getCountOfField("organization.founded_year")
                  )
                ) > 70
                  ? "bg-[#1cb85dc0]"
                  : ""
              }`}
            >
              Org Founded Year ({getCountOfField("organization.founded_year")})
            </TableHead>
            <TableHead
              className={`text-white ${
                Number(
                  getpercentageOfField(
                    getCountOfField("organization.organization_revenue")
                  )
                ) > 70
                  ? "bg-[#1cb85dc0]"
                  : ""
              }`}
            >
              Org Revenue (
              {getCountOfField("organization.organization_revenue")})
            </TableHead>
            <TableHead
              className={`text-white ${
                Number(
                  getpercentageOfField(
                    getCountOfField("organization.raw_address")
                  )
                ) > 70
                  ? "bg-[#1cb85dc0]"
                  : ""
              }`}
            >
              Org Address ({getCountOfField("organization.raw_address")})
            </TableHead>
            <TableHead
              className={`text-white ${
                Number(
                  getpercentageOfField(
                    getCountOfField("organization.street_address")
                  )
                ) > 70
                  ? "bg-[#1cb85dc0]"
                  : ""
              }`}
            >
              Org Street Address (
              {getCountOfField("organization.street_address")})
            </TableHead>
            <TableHead
              className={`text-white ${
                Number(
                  getpercentageOfField(getCountOfField("organization.city"))
                ) > 70
                  ? "bg-[#1cb85dc0]"
                  : ""
              }`}
            >
              Org City ({getCountOfField("organization.city")})
            </TableHead>
            <TableHead
              className={`text-white ${
                Number(
                  getpercentageOfField(getCountOfField("organization.state"))
                ) > 70
                  ? "bg-[#1cb85dc0]"
                  : ""
              }`}
            >
              Org State ({getCountOfField("organization.state")})
            </TableHead>
            <TableHead
              className={`text-white ${
                Number(
                  getpercentageOfField(
                    getCountOfField("organization.postal_code")
                  )
                ) > 70
                  ? "bg-[#1cb85dc0]"
                  : ""
              }`}
            >
              Org Postal Code ({getCountOfField("organization.postal_code")})
            </TableHead>
            <TableHead
              className={`text-white ${
                Number(
                  getpercentageOfField(getCountOfField("organization.country"))
                ) > 70
                  ? "bg-[#1cb85dc0]"
                  : ""
              }`}
            >
              Org Country ({getCountOfField("organization.country")})
            </TableHead>
            <TableHead
              className={`text-white ${
                Number(getpercentageOfField(getCountOfField("email"))) > 70
                  ? "bg-[#1cb85dc0]"
                  : ""
              }`}
            >
              SIC Codes ({getCountOfField("organization.sic_codes")})
            </TableHead>
            <TableHead
              className={`text-white ${
                Number(
                  getpercentageOfField(
                    getCountOfField("organization.naics_codes")
                  )
                ) > 70
                  ? "bg-[#1cb85dc0]"
                  : ""
              }`}
            >
              NAICS Codes ({getCountOfField("organization.naics_codes")})
            </TableHead>
            <TableHead
              className={`text-white ${
                Number(
                  getpercentageOfField(getCountOfField("organization.industry"))
                ) > 70
                  ? "bg-[#1cb85dc0]"
                  : ""
              }`}
            >
              Industry ({getCountOfField("organization.industry")})
            </TableHead>
            <TableHead
              className={`text-white ${
                Number(
                  getpercentageOfField(
                    getCountOfField("organization.estimated_num_employees")
                  )
                ) > 70
                  ? "bg-[#1cb85dc0]"
                  : ""
              }`}
            >
              Estimated Num Employees (
              {getCountOfField("organization.estimated_num_employees")})
            </TableHead>
            <TableHead
              className={`text-white ${
                Number(
                  getpercentageOfField(getCountOfField("organization.keywords"))
                ) > 70
                  ? "bg-[#1cb85dc0]"
                  : ""
              }`}
            >
              Keywords ({getCountOfField("organization.keywords")})
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((item) => (
            <TableRow key={item.id} className="text-[10px] ">
              <TableCell className="text-center">{item.name}</TableCell>
              <TableCell className="text-center">{check(item.email)}</TableCell>
              <TableCell className="text-center">{check(item.title)}</TableCell>
              <TableCell className="text-center">
                {check(item.photo_url)}
              </TableCell>
              <TableCell className="text-center">
                {check(item.headline)}
              </TableCell>
              <TableCell className="text-center">{check(item.city)}</TableCell>
              <TableCell className="text-center">{check(item.state)}</TableCell>
              <TableCell className="text-center">
                {check(item.country)}
              </TableCell>

              <TableCell className="text-center">
                {check(item.formatted_address)}
              </TableCell>
              <TableCell className="text-center">
                {check(item.time_zone)}
              </TableCell>

              <TableCell className="text-center">
                {check(item.employment_history)}
              </TableCell>
              <TableCell className="text-center">
                {check(item.personal_emails)}
              </TableCell>
              <TableCell className="text-center">
                {check(item.organization?.name)}
              </TableCell>
              <TableCell className="text-center">
                {check(item.organization?.website_url)}
              </TableCell>
              <TableCell className="text-center">
                {check(item.organization?.logo_url)}
              </TableCell>
              <TableCell className="text-center">
                {check(item.organization?.linkedin_url)}
              </TableCell>
              <TableCell className="text-center">
                {check(item.organization?.twitter_url)}
              </TableCell>
              <TableCell className="text-center">
                {check(item.organization?.facebook_url)}
              </TableCell>
              <TableCell className="text-center">
                {check(item.organization?.phone)}
              </TableCell>
              <TableCell className="text-center">
                {check(item.organization?.alexa_ranking)}
              </TableCell>

              <TableCell className="text-center">
                {check(item.organization?.founded_year)}
              </TableCell>
              <TableCell className="text-center">
                {check(item.organization?.organization_revenue)}
              </TableCell>
              <TableCell className="text-center">
                {check(item.organization?.raw_address)}
              </TableCell>
              <TableCell className="text-center">
                {check(item.organization?.street_address)}
              </TableCell>
              <TableCell className="text-center">
                {check(item.organization?.city)}
              </TableCell>
              <TableCell className="text-center">
                {check(item.organization?.state)}
              </TableCell>
              <TableCell className="text-center">
                {check(item.organization?.postal_code)}
              </TableCell>
              <TableCell className="text-center">
                {check(item.organization?.country)}
              </TableCell>
              <TableCell className="text-center">
                {check(item.organization?.sic_codes)}
              </TableCell>
              <TableCell className="text-center">
                {check(item.organization?.naics_codes)}
              </TableCell>
              <TableCell className="text-center">
                {check(item.organization?.industry)}
              </TableCell>
              <TableCell className="text-center">
                {check(item.organization?.estimated_num_employees)}
              </TableCell>
              <TableCell className="text-center">
                {check(item.organization?.keywords)}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default page;
