"use client";
import React from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "../../../customComponents/card";
import { MapPin } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Progress } from "../../../ui/progress";

const GeographicDistribution = ({
  geographicData = [],
}: {
  geographicData: any[];
}) => {
  const dots = geographicData.map((country) => ({
    start: {
      lat: country.lat,
      lng: country.lng,
      frequency: country.riskLevel,
      label: country.country,
      countryCode: country.countryCode,
      riskLevel: country.riskLevel,
      accounts: country.accounts,
    },
  }));
  return (
    <Card className="col-span-2">
      <CardHeader>
        <CardTitle className="text-2xl font-semibold">
          Geographic Distribution
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Exposure intensity by country
        </p>
      </CardHeader>
      <CardContent>
        {/* Map Visualization */}
        <div className="grid grid-cols-3 gap-4 w-full">
          <div className="col-span-2 mb-6 p-4 bg-transparent rounded-lg border-2 border-dashed border-slate-200/10">
            <div className="text-center text-sm text-muted-foreground mb-4">
              🗺️ Global Exposure Heat Map
            </div>
            <WorldMapAcceternity
              dots={dots}
              showLines={false}
              // highlightColor="#ffffff" // Bright indigo for better visibility
              containerClassName="col-span-3"
            />
            <div className="flex justify-center gap-4 mt-4 text-xs">
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 bg-red-200 rounded"></div>
                <span>High (&gt;50)</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 bg-orange-200 rounded"></div>
                <span>Medium (20-50)</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 bg-blue-200 rounded"></div>
                <span>Low (&lt;20)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Country List */}
        <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2">
          {geographicData.length > 0 ? (
            geographicData.map((country, index) => (
              <>
                {country.country === "MASKED_DATA" ? (
                  <div
                    className="w-full bg-[#FFFFFF08] py-[10px] px-[20px] rounded-xl border border-[#FFFFFF1A] masked"
                    key={index}
                  >
                    <div className="flex flex-col gap-4 w-full">
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2  ">
                          <MapPin className="h-4 w-4 text-muted-foreground font-semibold" />
                          <span className="font-semibold">
                            {country.country}
                          </span>
                        </div>
                        <span
                          className="font-normal ml-auto mr-2 text-[--Neutral300]"
                          style={{}}
                        >
                          {country.accounts.length} exposures
                        </span>
                        {/* <span
                        className={`font-medium px-4 ml-2 ${
                          country.riskLevel === "high"
                            ? "border-[--Error600] bg-transparent border px-2 py-1 pt-1 rounded-full capitalize"
                            : country.riskLevel === "medium"
                            ? "border-[--Blue800] bg-[#97BBF80D] border px-1 py-2 pt-1  rounded-full capitalize  "
                            : "border-gray-500/40 bg-gray-700/10 border px-2 py-1 pt-1  rounded-full capitalize"
                        }`}
                      >
                        {country.riskLevel}
                      </span> */}
                        <RiskBadge
                          variant={
                            country.riskLevel === "critical"
                              ? "destructive"
                              : country.riskLevel === "medium"
                              ? "secondary"
                              : country.riskLevel === "high"
                              ? "destructive"
                              : "outline"
                          }
                          className="text-xs rounded-full px-3 mr-3"
                        >
                          {capitalizeFirstLetter(country.riskLevel)}
                        </RiskBadge>
                      </div>
                      <Progress
                        gradient={
                          "linear-gradient(to right, #FFFFFF, #B2AEAE,#898383)"
                        }
                        value={
                          (country.accounts.length /
                            geographicData[0].accounts.length) *
                          100
                        }
                        className="h-2 w-full "
                      />
                    </div>
                  </div>
                ) : (
                  <Accordion
                    type="single"
                    collapsible
                    className="w-full bg-[#FFFFFF08] py-[10px] px-[20px] rounded-xl border border-[#FFFFFF1A]"
                    defaultValue=""
                    key={index}
                  >
                    <AccordionItem
                      value="item-1"
                      className="border-b-0 items-baseline"
                    >
                      <AccordionTrigger className="p-0 m-0 no-underline hover:no-underline focus:no-underline">
                        <div className="flex flex-col gap-4 w-full">
                          <div className="flex items-center justify-between text-sm">
                            <div className="flex items-center gap-2  ">
                              <MapPin className="h-4 w-4 text-muted-foreground font-semibold" />
                              <span className="font-semibold">
                                {country.country}
                              </span>
                            </div>
                            <span
                              className="font-normal ml-auto mr-2 text-[--Neutral300]"
                              style={{}}
                            >
                              {country.accounts.length} exposures
                            </span>
                            {/* <span
                        className={`font-medium px-4 ml-2 ${
                          country.riskLevel === "high"
                            ? "border-[--Error600] bg-transparent border px-2 py-1 pt-1 rounded-full capitalize"
                            : country.riskLevel === "medium"
                            ? "border-[--Blue800] bg-[#97BBF80D] border px-1 py-2 pt-1  rounded-full capitalize  "
                            : "border-gray-500/40 bg-gray-700/10 border px-2 py-1 pt-1  rounded-full capitalize"
                        }`}
                      >
                        {country.riskLevel}
                      </span> */}
                            <RiskBadge
                              variant={
                                country.riskLevel === "critical"
                                  ? "destructive"
                                  : country.riskLevel === "medium"
                                  ? "secondary"
                                  : country.riskLevel === "high"
                                  ? "destructive"
                                  : "outline"
                              }
                              className="text-xs rounded-full px-3 mr-3"
                            >
                              {capitalizeFirstLetter(country.riskLevel)}
                            </RiskBadge>
                          </div>
                          <Progress
                            gradient={
                              "linear-gradient(to right, #FFFFFF, #B2AEAE,#898383)"
                            }
                            value={
                              (country.accounts.length /
                                geographicData[0].accounts.length) *
                              100
                            }
                            className="h-2 w-full "
                          />
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="flex flex-col gap-4 text-balance">
                        <Table
                          className="w-full custom-table"
                          containerClassName="max-h-[200px] overflow-y-auto"
                        >
                          <TableHeader>
                            <TableRow className="border-[#FFFFFF1A]">
                              <TableHead>Email</TableHead>
                              <TableHead className="text-left">
                                Password
                              </TableHead>
                              <TableHead className="text-center">
                                Criticality
                              </TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody className="max-h-[200px] overflow-y-auto">
                            {country.accounts.map((account: any) => (
                              <TableRow
                                key={index}
                                className={`border-[#FFFFFF1A] ${
                                  account["Email"] === "MASKED_DATA"
                                    ? "masked"
                                    : ""
                                }`}
                              >
                                <TableCell>{account["Email"]}</TableCell>
                                <TableCell className="text-left">
                                  {account["Password"] &&
                                  account["Password"] !== "" ? (
                                    <ShowPassword
                                      password={account["Password"]}
                                    />
                                  ) : (
                                    <div className="w-full"> ---</div>
                                  )}
                                </TableCell>
                                <TableCell className="text-center">
                                  {/* <span
                              className={`font-medium px-4 ml-2 ${
                                account["Criticality"].toLowerCase() === "high"
                                  ? "text-red-500 bg-red-500/10 px-2 py-1 pt-1 rounded-full capitalize"
                                  : account["Criticality"].toLowerCase() ===
                                    "medium"
                                  ? "text-orange-500 bg-orange-500/10 px-1 py-2 pt-1  rounded-full capitalize  "
                                  : "text-blue-500 bg-blue-500/10 px-2 py-1 pt-1  rounded-full capitalize"
                              }`}
                            >
                              {account["Criticality"]}
                            </span> */}

                                  <RiskBadge
                                    variant={
                                      account?.[
                                        "Criticality"
                                      ]?.toLowerCase() === "critical"
                                        ? "destructive"
                                        : account?.[
                                            "Criticality"
                                          ]?.toLowerCase() === "medium"
                                        ? "secondary"
                                        : account?.[
                                            "Criticality"
                                          ]?.toLowerCase() === "high"
                                        ? "destructive"
                                        : "outline"
                                    }
                                    className="text-xs rounded-full px-3"
                                  >
                                    {capitalizeFirstLetter(
                                      account?.["Criticality"]
                                    )}
                                  </RiskBadge>
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                )}
              </>
            ))
          ) : (
            <></>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default GeographicDistribution;

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { capitalizeFirstLetter } from "@/lib/utils";
import { RiskBadge } from "../../../customComponents/riskbadges";
import { WorldMapAcceternity } from "../../../customComponents/WorldMapAcceternity";

const ShowPassword = ({ password }: { password: string }) => {
  const [show, setShow] = useState(false);

  return (
    <div className="flex items-center gap-2 text-white py-3 rounded-md w-fit">
      <button onClick={() => setShow(!show)}>
        {show ? <Eye size={16} /> : <EyeOff size={16} />}
      </button>
      <div className="text-sm text-white">{show ? password : "********"}</div>
    </div>
  );
};
