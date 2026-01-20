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

const propTabs = [
  {
    tactic: "Initial Access",
    value: "initialAccess",
    techniques: [
      {
        id: "T1078",
        name: "Valid Accounts",
        description:
          "Unauthorized access gained through exposed or compromised account credentials.",
        associatedExposures: {
          count: 6,
          severity: "High",
          label: "Exposure Events",
        },
        affectedIdentities: [
          {
            identity: "john.doe@example.com",
            details: "Password exposed in SecureMail breach",
            dateDetected: "2024-02-10",
            severity: "Low",
          },
          {
            identity: "michael.t@workmail.com",
            details: "Reused password detected across two platforms",
            dateDetected: "2024-02-10",
            severity: "High",
          },
        ],
        exposureDetails: {
          exposureSource: ["SecureMail", "CloudSync"],
          passwordType: "Weak / Reused",
          potentialImpact: "Unauthorized login, account compromise",
          recommendedMitigation: "Enforce MFA, reset credentials",
        },
      },
      {
        id: "T1078",
        name: "Valid Accounts",
        description:
          "Unauthorized access gained through exposed or compromised account credentials.",
        associatedExposures: {
          count: 6,
          severity: "High",
          label: "Exposure Events",
        },
        affectedIdentities: [
          {
            identity: "john.doe@example.com",
            details: "Password exposed in SecureMail breach",
            dateDetected: "2024-02-10",
            severity: "Low",
          },
          {
            identity: "michael.t@workmail.com",
            details: "Reused password detected across two platforms",
            dateDetected: "2024-02-10",
            severity: "High",
          },
        ],
        exposureDetails: {
          exposureSource: ["SecureMail", "CloudSync"],
          passwordType: "Weak / Reused",
          potentialImpact: "Unauthorized login, account compromise",
          recommendedMitigation: "Enforce MFA, reset credentials",
        },
      },
    ],
  },
  {
    tactic: "Credential Access",
    value: "credentialAccess",
    techniques: [
      {
        techniqueId: "T1555",
        techniqueName: "Credentials from Password Stores",
        description: "Use of legitimate credentials from breaches",
        associatedExposures: {
          count: 6,
          severity: "High",
          label: "Exposure Events",
        },
        affectedIdentities: [
          {
            identity: "john.doe@example.com",
            details: "Password exposed in SecureMail breach",
            dateDetected: "2024-02-10",
            severity: "Low",
          },
          {
            identity: "michael.t@workmail.com",
            details: "Reused password detected across two platforms",
            dateDetected: "2024-02-10",
            severity: "High",
          },
        ],
        exposureDetails: {
          exposureSource: ["SecureMail", "CloudSync"],
          passwordType: "Weak / Reused",
          potentialImpact: "Unauthorized login, account compromise",
          recommendedMitigation: "Enforce MFA, reset credentials",
        },
      },
      {
        techniqueId: "T1110",
        techniqueName: "Brute Force",
        description: "Automated and manual password guessing attacks detected.",
        associatedExposures: {
          count: 2,
          severity: "Medium",
          label: "Attempted Logins",
        },
        affectedIdentities: [
          {
            identity: "lucy.jones@corporate.com",
            details: "Suspicious login attempts from unusual locations",
            dateDetected: "2024-02-09",
            severity: "Medium",
          },
        ],
        exposureDetails: {
          exposureSource: ["CloudSync"],
          passwordType: "Guessed",
          potentialImpact: "Account compromise, potential lateral movement",
          recommendedMitigation:
            "Monitor failed login attempts, enforce account lockout policies",
        },
      },
    ],
  },
  {
    tactic: "Collection",
    value: "collection",
    techniques: [
      {
        techniqueId: "T1005",
        techniqueName: "Data from Local System",
        description:
          "Collection of legitimate credentials from the local environment.",
        associatedExposures: {
          count: 6,
          severity: "High",
          label: "Exposure Events",
        },
        affectedIdentities: [
          {
            identity: "john.doe@example.com",
            details: "Password exposed in SecureMail breach",
            dateDetected: "2024-02-10",
            severity: "Low",
          },
        ],
        exposureDetails: {
          exposureSource: ["SecureMail", "CloudSync"],
          passwordType: "Weak / Reused",
          potentialImpact: "Unauthorized login, account compromise",
          recommendedMitigation: "Enforce MFA, reset credentials",
        },
      },
      {
        techniqueId: "T1119",
        techniqueName: "Automated Collection",
        description:
          "Automated tools detected collecting credential information.",
        associatedExposures: {
          count: 1,
          severity: "Medium",
          label: "Automated Attempt",
        },
        affectedIdentities: [
          {
            identity: "lucy.jones@corporate.com",
            details: "Suspicious automated scraping of login information",
            dateDetected: "2024-02-08",
            severity: "Medium",
          },
        ],
        exposureDetails: {
          exposureSource: ["CloudSync"],
          passwordType: "Harvested",
          potentialImpact: "Bulk compromise, credential stuffing risk",
          recommendedMitigation:
            "Rate limit credential-related access, monitor automation patterns",
        },
      },
    ],
  },
  {
    tactic: "Discovery",
    value: "discovery",
    techniques: [
      {
        techniqueId: "T1087",
        techniqueName: "Account Discovery",
        description:
          "Identifying accounts for further exploitation post-breach.",
        associatedExposures: {
          count: 3,
          severity: "Medium",
          label: "Discovery Events",
        },
        affectedIdentities: [
          {
            identity: "john.doe@example.com",
            details: "Enumerated in breach data dump",
            dateDetected: "2024-02-10",
            severity: "Low",
          },
        ],
        exposureDetails: {
          exposureSource: ["SecureMail", "CloudSync"],
          passwordType: "Enumerated Account",
          potentialImpact: "Targeted phishing, reconnaissance",
          recommendedMitigation:
            "Monitor listing of internal accounts in public breaches",
        },
      },
      {
        techniqueId: "T1049",
        techniqueName: "System Network Connections Discovery",
        description:
          "Discovery of network connections via exposed credentials.",
        associatedExposures: {
          count: 2,
          severity: "Low",
          label: "Network Mapping",
        },
        affectedIdentities: [
          {
            identity: "michael.t@workmail.com",
            details: "Detected in network scan logs",
            dateDetected: "2024-02-10",
            severity: "Low",
          },
        ],
        exposureDetails: {
          exposureSource: ["CloudSync"],
          passwordType: "Used for scan",
          potentialImpact: "Mapping organization infrastructure",
          recommendedMitigation:
            "Restrict credential usage, monitor new connection attempts",
        },
      },
    ],
  },
];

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
  const [active, setActive] = useState(propTabs[0]);
  const [tabs, setTabs] = useState(propTabs);

  const moveSelectedTabToTop = (idx: number) => {
    const newTabs = [...propTabs];
    const selectedTab = newTabs.splice(idx, 1);
    newTabs.unshift(selectedTab[0]);
    setTabs(newTabs);
    setActive(newTabs[0]);
  };

  const [hovering, setHovering] = useState(false);
  return (
    <>
      <h2 className="dashboard-section-title mt-5">
        MITRE ATT&CK Framework Mapping
      </h2>
      <p className="dashboard-section-description mb-2">
        Threat actor techniques mapped to MITRE ATT&CK framework based on real
        breach data
      </p>

      {/* {userType === 0 ? (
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
        <>
          <div className="space-y-6">
            <div className="py-4">
              <div className="flex items-center gap-2 mb-4">
                <h3 className="text-2xl font-semibold">Initial Access</h3>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                {mitreAttackData.initialAccess.map(
                  (technique: any, techIndex: number) => (
                    <div
                      key={techIndex}
                      className={`p-4 rounded-lg border cursor-pointer hover:shadow-md transition-shadow flex flex-col gap-6 ${
                        technique.severity === "critical"
                          ? "border-[--Error600] bg-red-400/5"
                          : technique.severity === "high"
                          ? "border-[orange]/60 bg-[#6352520d]"
                          : technique.severity === "medium"
                          ? "border-[--Blue800] bg-[#97BBF80D]"
                          : "border-gray-500/40 bg-transparent"
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex flex-col gap-2">
                          <h4 className="font-medium text-lg">
                            {technique.techniqueId}: {technique.techniqueName}
                          </h4>
                          <p className="text-sm text-muted-foreground font-normal">
                            Use of legitimate credentials from breaches
                          </p>
                        </div>
                        <RiskBadge
                          variant={
                            technique.severity?.toLowerCase() === "critical"
                              ? "destructive"
                              : technique.severity?.toLowerCase() === "medium"
                              ? "secondary"
                              : technique.severity?.toLowerCase() === "high"
                              ? "destructive"
                              : "outline"
                          }
                          className="text-xs rounded-full"
                        >
                          {capitalizeFirstLetter(technique.severity)}
                        </RiskBadge>
                      </div>

                      <div className=" flex flex-col gap-2 ">
                        <p className="text-base font-normal text-[--Gray50]">
                          Evidence:
                        </p>
                        <p className="text-sm  font-normal text-[--Neutral400]">
                          {technique.evidence}
                        </p>
                      </div>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
          <div className="space-y-6">
            <div className=" py-4">
              <div className="flex items-center gap-2 mb-4">
                <h3 className="text-2xl font-semibold">Credential Access</h3>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                {mitreAttackData.credentialAccess.map(
                  (technique: any, techIndex: number) => (
                    <div
                      key={techIndex}
                      className={`p-4 rounded-lg border cursor-pointer hover:shadow-md transition-shadow flex flex-col gap-6  ${
                        technique.severity === "critical"
                          ? "border-[--Error600] bg-red-400/5"
                          : technique.severity === "high"
                          ? "border-[orange]/60 bg-[#6352520d]"
                          : technique.severity === "medium"
                          ? "border-[--Blue800] bg-[#97BBF80D]"
                          : "border-gray-500/40 bg-gray-700/10"
                      }`}
                      // onClick={() => setSelectedTactic(technique.id)}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex flex-col gap-2">
                          <h4 className="font-semibold text-lg">
                            {technique.techniqueId}: {technique.techniqueName}
                          </h4>
                          <p className="text-sm text-[--Gray400] ">
                            Use of legitimate credentials from breaches
                          </p>
                        </div>
                        <RiskBadge
                          variant={
                            technique.severity?.toLowerCase() === "critical"
                              ? "destructive"
                              : technique.severity?.toLowerCase() === "medium"
                              ? "secondary"
                              : technique.severity?.toLowerCase() === "high"
                              ? "destructive"
                              : "outline"
                          }
                          className="text-xs rounded-full"
                        >
                          {capitalizeFirstLetter(technique.severity)}
                        </RiskBadge>
                      </div>

                      <div className="flex flex-col gap-2">
                        <p className="text-base font-normal">Evidence:</p>
                        <p className="text-sm  text-[--Gray400]">
                          {technique.evidence}
                        </p>
                      </div>

                     
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
          <div className="space-y-6">
            <div className="rounded-lg py-4">
              <div className="flex items-center gap-2 mb-4">
                <h3 className="text-2xl font-semibold">Collection</h3>
              </div>

              <div
                className={`grid gap-4 w-full ${
                  mitreAttackData?.collection.length > 1
                    ? "md:grid-cols-2"
                    : "grid-cols-1"
                }`}
              >
                {mitreAttackData?.collection.map(
                  (technique: any, techIndex: number) => (
                    <div
                      key={techIndex}
                      className={`w-full p-4 rounded-lg border cursor-pointer hover:shadow-md transition-shadow flex flex-col gap-6 ${
                        technique.severity === "critical"
                          ? "border-[--Error600] bg-red-400/5"
                          : technique.severity === "high"
                          ? "border-[orange]/60 bg-[#6352520d]"
                          : technique.severity === "medium"
                          ? "border-[--Blue800] bg-[#97BBF80D]"
                          : "border-gray-500/40 bg-transparent"
                      }`}
                      // onClick={() => setSelectedTactic(technique.id)}
                    >
                      <div className="flex items-start justify-between ">
                        <div className="flex flex-col gap-2">
                          <h4 className="font-semibold text-lg">
                            {technique.techniqueId}: {technique.techniqueName}
                          </h4>
                          <p className="text-sm text-[--Gray400]">
                            Use of legitimate credentials from breaches
                          </p>
                        </div>
                        <RiskBadge
                          variant={
                            technique.severity?.toLowerCase() === "critical"
                              ? "destructive"
                              : technique.severity?.toLowerCase() === "medium"
                              ? "secondary"
                              : technique.severity?.toLowerCase() === "high"
                              ? "destructive"
                              : "outline"
                          }
                          className="text-xs rounded-full"
                        >
                          {capitalizeFirstLetter(technique.severity)}
                        </RiskBadge>
                      </div>

                      <div className="flex flex-col gap-2">
                        <p className="text-base font-normal">Evidence:</p>
                        <p className="text-sm  text-[--Gray400]">
                          {technique.evidence}
                        </p>
                      </div>

                      
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        </>
      )} */}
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
            {propTabs.map((tab, idx) => (
              <button
                key={tab.tactic}
                onClick={() => {
                  moveSelectedTabToTop(idx);
                }}
                onMouseEnter={() => setHovering(true)}
                onMouseLeave={() => setHovering(false)}
                className={cn(
                  "relative px-4 py-1 rounded-lg",
                  "text-white bg-transparent"
                )}
                style={{
                  transformStyle: "preserve-3d",
                }}
              >
                {active.value === tab.value && (
                  <motion.div
                    layoutId="clickedbutton"
                    transition={{ type: "spring", bounce: 0.3, duration: 0.6 }}
                    className={cn(
                      "absolute inset-0  rounded-lg ",
                      "bg-[var(--theme-color)]"
                    )}
                  />
                )}

                <span className="relative block text-black dark:text-white">
                  {tab.tactic}
                </span>
              </button>
            ))}
          </div>
          <div>
            {active.techniques.map((technique: any, techIndex: number) => (
              <Accordion
                type="single"
                collapsible
                className="bg-[--theme-card-bg] rounded-lg mt-2 border border-[--table-border]"
                key={techIndex}
              >
                <AccordionItem value="item-1" className="border-b-0">
                  <AccordionTrigger className="border-b-0 px-2 leading-6">
                    {technique.id}:{technique.name}
                  </AccordionTrigger>
                  <AccordionContent className="border-t border-[--table-border] pb-0 mb-0 overflow-hidden">
                    <div className="bg-[var(--theme-bg)] rounded-lg p-4">
                      <div className="flex justify-between items-center gap-2">
                        <div>
                          <h3 className="text-[28px] font-semibold">
                            {technique.id}: {technique.name}
                          </h3>
                          <p className="text-[12px] font-normal text-[var(--theme-text-secondary)] mt-3">
                            {technique.description}
                          </p>
                        </div>
                        <div className="flex items-center gap-4 bg-[var(--theme-bg)] rounded-lg border border-[var(--table-border)] p-3 px-5 ">
                          <span className="text-[48px] font-medium text-[var(--theme-text)]">
                            6
                          </span>
                          <div className="flex flex-col gap-1">
                            <p className="text-[20px] font-semibold text-[var(--theme-text)]">
                              Associated Exposures
                            </p>
                            <p className="text-[12px] font-normal text-[var(--theme-text-secondary)]">
                              Exposure events
                            </p>
                          </div>
                          <Badge
                            variant="outline"
                            className="text-xs px-2 py-1 rounded-full text-[var(--medium)] bg-[var(--medium-bg)]"
                          >
                            {technique.associatedExposures.severity}
                          </Badge>
                        </div>
                      </div>
                      <div className="mt-4">
                        <h3 className="text-[20px] font-semibold">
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
                                  <TableCell>{identity.dateDetected}</TableCell>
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
                            <p className="text-[12px] font-normal text-[var(--theme-text-secondary)]">
                              {technique.exposureDetails.exposureSource.join(
                                ", "
                              )}
                            </p>
                          </div>
                          <div className="flex flex-col gap-2">
                            <h4 className="text-[14px] font-semibold text-[var(--theme-text)]">
                              Password Type
                            </h4>
                            <p className="text-[12px] font-normal text-[var(--theme-text-secondary)]">
                              {technique.exposureDetails.passwordType}
                            </p>
                          </div>
                          <div className="flex flex-col gap-2">
                            <h4 className="text-[14px] font-semibold text-[var(--theme-text)]">
                              Potential Impact
                            </h4>
                            <p className="text-[12px] font-normal text-[var(--theme-text-secondary)]">
                              {technique.exposureDetails.potentialImpact}
                            </p>
                          </div>
                          <div className="flex flex-col gap-2">
                            <h4 className="text-[14px] font-semibold text-[var(--theme-text)]">
                              Recommended Mitigation
                            </h4>
                            <p className="text-[12px] font-normal text-[var(--theme-text-secondary)]">
                              {technique.exposureDetails.recommendedMitigation}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            ))}
          </div>
        </div>
      )}
    </>
  );
};

export default MittreAttack;
