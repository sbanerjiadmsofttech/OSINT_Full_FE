import React from "react";
import data from "./appolo_data.json";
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

const page = () => {
  const check = (item: any) => {
    if (item) {
      return <FaCheck className="w-4 h-4 text-[#1cb85d]" />;
    } else {
      return <IoClose className="w-4 h-4 text-[#e23232]" />;
    }
  };
  return (
    <div className="text-white p-5">
      {/* <h2>YouTube Video Player</h2>
      <YouTubeCustomPlayer
        src="https://www.youtube.com/embed/y8GarOCKJuo"
        // autoPlay={true}
        className="w-[700px] h-[300px]"
      /> */}
      <h3>Appollo Data preview</h3>
      <Table
        className="w-full custom-table"
        containerClassName=" overflow-y-auto border border-[#2b2b2b] rounded-lg max-h-[90svh] text-nowrap"
      >
        <TableHeader>
          <TableRow className="text-[10px] ">
            <TableHead>Name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Title</TableHead>
            <TableHead>Photo</TableHead>
            <TableHead>Headline</TableHead>
            <TableHead>City</TableHead>
            <TableHead>State</TableHead>
            <TableHead>Country</TableHead>
            <TableHead>Formatted Address</TableHead>
            <TableHead>Time Zone</TableHead>
            <TableHead>Employment History</TableHead>
            <TableHead>Personal Emails</TableHead>
            <TableHead>Org Name</TableHead>
            <TableHead>Org Website</TableHead>
            <TableHead>Org Logo</TableHead>
            <TableHead>Org LinkedIn</TableHead>
            <TableHead>Org Twitter</TableHead>
            <TableHead>Org Facebook</TableHead>
            <TableHead>Org Phone</TableHead>
            <TableHead>Org Ranking</TableHead>
            <TableHead>Org Founded Year</TableHead>
            <TableHead>Org Revenue</TableHead>
            <TableHead>Org Address</TableHead>
            <TableHead>Org Street Address</TableHead>
            <TableHead>Org City</TableHead>
            <TableHead>Org State</TableHead>
            <TableHead>Org Postal Code</TableHead>
            <TableHead>Org Country</TableHead>
            <TableHead>SIC Codes</TableHead>
            <TableHead>NAICS Codes</TableHead>
            <TableHead>Industry</TableHead>
            <TableHead>Estimated Num Employees</TableHead>
            <TableHead>Keywords</TableHead>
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
