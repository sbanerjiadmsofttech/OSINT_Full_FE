"use client";
import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/customComponents/card";
import { Shield } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { capitalizeFirstLetter } from "@/lib/utils";
import { RiskBadge } from "@/components/customComponents/riskbadges";
import Image from "next/image";
import UpgradeToPremiumBtn from "@/components/customComponents/UpgradeToPremiumBtn";
import { Tabs } from "@/components/ui/tabs";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

type Tab = {
  title: string;
  value: string;
  content?: string | React.ReactNode | any;
};

const DummyContent = () => {
  return (
    <img
      src="/linear.webp"
      alt="dummy image"
      width="1000"
      height="1000"
      className="object-cover object-left-top h-[60%]  md:h-[90%] absolute -bottom-10 inset-x-0 w-[90%] rounded-xl mx-auto"
    />
  );
};

// Use mitreAttackData prop (format as in mitreAttackDataNew.json) instead of hardcoded propTabs
function parseMitreDataToTabs(mitreAttackData: any) {
  // mitreAttackData: { initialAccess: [...], ... }
  // Build array of tab objects
  const tacticKeys = Object.keys(mitreAttackData);
  return tacticKeys.map((tacticKey) => {
    const items = mitreAttackData[tacticKey];
    // sometimes an array, sometimes not
    const techniqueArr = Array.isArray(items) ? items : [items];
    const first = techniqueArr[0];
    return {
      tactic: first?.tactic || tacticKey.replace(/([A-Z])/g, " $1"),
      value: tacticKey,
      techniques: techniqueArr,
    };
  });
}
const MitreAttackTabs = ["Initial Access", "Credential Access", "Collection"];

const MittreAttack = ({
  mitreAttackData,
  userType,
}: {
  mitreAttackData: {
    initialAccess: any[];
    credentialAccess: any[];
    collection: any[];
  };
  userType: number;
}) => {
  const [activeTab, setActiveTab] = useState(mitreAttackData.initialAccess || []);
  const [tabs, setTabs] = useState(MitreAttackTabs);

  const moveSelectedTabToTop = (idx: number) => {
    const newTabs = [...tabs];
    const selectedTab = newTabs.splice(idx, 1);
    newTabs.unshift(selectedTab[0]);
    // setTabs(newTabs);
    const activeTabData = newTabs[0] === "Initial Access" ? mitreAttackData.initialAccess : newTabs[0] === "Credential Access" ? mitreAttackData.credentialAccess : mitreAttackData.collection;
    setActiveTab(activeTabData);
  };

  // const [hovering, setHovering] = useState(false);
  console.log(activeTab);
  return (
    <>
      <h2 className="dashboard-section-title mt-5">
        MITRE ATT&CK Framework Mapping
      </h2>
      <p className="dashboard-section-description mb-2">
        Threat actor techniques mapped to MITRE ATT&CK framework based on real
        breach data
      </p>


      {userType === 0 ? (
        <div className="w-full relative">
          <Image
            src="/backgrounds/mitre_attack_placeholder.png"
            alt="Security Recommendations"
            width={1200}
            height={1000}
            className=" object-cover blur-md"
          />
          <div className="absolute top-0 left-0 w-full h-full flex flex-col items-center justify-center gap-4">
            <h2 className="text-[20px] font-semibold text-[#ffffffb7] text-center">
              Available in Premium Plan
            </h2>
            <UpgradeToPremiumBtn className="text-[14px]" />
          </div>
        </div>
      ) : (
        <div className=" mt-5">
          <div
            className={cn(
              "flex flex-row items-center justify-start [perspective:1000px] relative overflow-auto sm:overflow-visible no-visible-scrollbar max-w-full w-full",
              "bg-transparent"
            )}
          >
            {tabs.map((tab, idx) => (
              <button
                key={tab}
                onClick={() => {
                  moveSelectedTabToTop(idx);
                }}
                // onMouseEnter={() => setHovering(true)}
                // onMouseLeave={() => setHovering(false)}
                className={cn(
                  "relative px-4 py-1 rounded-lg",
                  "text-white bg-transparent"
                )}
                style={{
                  transformStyle: "preserve-3d",
                }}
              >
                {activeTab[0].tactic === tab && (
                  <motion.div
                    layoutId="clickedbutton"
                    transition={{ type: "spring", bounce: 0.3, duration: 0.6 }}
                    className={cn(
                      "absolute inset-0  rounded-lg ",
                      "bg-[var(--theme-color)] text-[--theme-text]"
                    )}
                  />
                )}

                <span className={`relative block ${activeTab[0].tactic === tab ? "text-[#ffffff]" : "text-[--theme-text]"}`}>
                  {tab}
                </span>
              </button>
            ))}
          </div>
          <div>
            {activeTab.map((technique: any, techIndex: number) => {
              console.log(technique);
              return <Accordion
                type="single"
                collapsible
                className="bg-[--theme-card-bg] rounded-lg mt-2 border border-[--table-border]"
                key={techIndex}
              >
                <AccordionItem value="item-1" className="border-b-0">
                  <AccordionTrigger className="border-b-0 px-2 leading-6 text-[--theme-text] font-bold">
                    {technique?.technique?.id}:{technique?.technique?.name}
                  </AccordionTrigger>
                  <AccordionContent className="border-t border-[--table-border] pb-0 mb-0 overflow-hidden">
                    <div className="bg-[var(--theme-bg)] rounded-lg p-4">
                      <div className="flex justify-between items-center gap-2">
                        <div>
                          <h3 className="text-[28px] font-semibold text-[--theme-text]">
                            {technique?.technique?.id}: {technique?.technique?.name}
                          </h3>
                          <p className="text-[12px] font-normal text-[var(--theme-text-secondary)] mt-3">
                            {technique?.technique?.description}
                          </p>
                        </div>
                        <div className="flex items-center gap-4 bg-[var(--theme-bg)] rounded-lg border border-[var(--table-border)] p-3 px-5 ">
                          <span className="text-[48px] font-medium text-[var(--theme-text)]">
                            {technique?.associatedExposures?.count}
                          </span>
                          <div className="flex flex-col gap-1">
                            <p className="text-[20px] font-semibold text-[var(--theme-text)]">
                              Associated Exposures
                            </p>
                            <p className="text-[12px] font-normal text-[var(--theme-text-secondary)]">
                              {technique?.associatedExposures?.label}
                            </p>
                          </div>
                          <Badge
                            className="text-xs px-2 py-1 rounded-full text-[var(--medium)] bg-[var(--medium-bg)]"
                          >
                            {capitalizeFirstLetter(technique?.associatedExposures?.severity)}
                          </Badge>
                        </div>
                      </div>
                      <div className="mt-4">
                        <h3 className="text-[20px] font-semibold text-[--theme-text]">
                          Affected Identities
                        </h3>
                        <Table
                          className="w-full dashboard-table"
                          containerClassName="max-h-[300px] overflow-y-auto mt-2"
                        >
                          <TableHeader>
                            <TableRow>
                              <TableHead>Identity</TableHead>
                              <TableHead>Details</TableHead>
                              <TableHead>Date detected</TableHead>
                              <TableHead>Severity</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {technique.affectedIdentities.map(
                              (identity: any, index: number) => (
                                <TableRow key={index}>
                                  <TableCell>{identity.identity}</TableCell>
                                  <TableCell>{identity.details}</TableCell>
                                  <TableCell>{identity.dateDetected || "Unknown"}</TableCell>
                                  <TableCell>
                                    <RiskBadge
                                      variant={
                                        identity.severity?.toLowerCase() ===
                                          "critical"
                                          ? "destructive"
                                          : identity.severity?.toLowerCase() ===
                                            "medium"
                                            ? "secondary"
                                            : identity.severity?.toLowerCase() ===
                                              "high"
                                              ? "destructive"
                                              : "outline"
                                      }
                                      className="text-xs rounded-full  "
                                    >
                                      {capitalizeFirstLetter(identity.severity)}
                                    </RiskBadge>
                                  </TableCell>
                                </TableRow>
                              )
                            )}
                          </TableBody>
                        </Table>
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-2 p-4">
                          <div className="flex flex-col gap-2">
                            <h4 className="text-[14px] font-semibold text-[var(--theme-text)]">
                              Exposure Source
                            </h4>
                            <p className="text-[12px] font-normal text-[var(--theme-text-secondary)] flex flex-col max-h-[100px] overflow-y-auto scrollbar-thin">
                              {technique?.exposureDetails?.exposureSource?.map((source: any) => <span key={source} className="block">{source}</span>)}
                            </p>
                          </div>
                          <div className="flex flex-col gap-2">
                            <h4 className="text-[14px] font-semibold text-[var(--theme-text)]">
                              Password Type
                            </h4>
                            <p className="text-[12px] font-normal text-[var(--theme-text-secondary)]">
                              {technique?.exposureDetails?.passwordType}
                            </p>
                          </div>
                          <div className="flex flex-col gap-2">
                            <h4 className="text-[14px] font-semibold text-[var(--theme-text)]">
                              Potential Impact
                            </h4>
                            <p className="text-[12px] font-normal text-[var(--theme-text-secondary)]">
                              {technique?.exposureDetails?.potentialImpact}
                            </p>
                          </div>
                          <div className="flex flex-col gap-2">
                            <h4 className="text-[14px] font-semibold text-[var(--theme-text)]">
                              Recommended Mitigation
                            </h4>
                            <p className="text-[12px] font-normal text-[var(--theme-text-secondary)]">
                              {technique?.exposureDetails?.recommendedMitigation}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            })}
          </div>
        </div>
      )}
    </>
  );
};

export default MittreAttack;
