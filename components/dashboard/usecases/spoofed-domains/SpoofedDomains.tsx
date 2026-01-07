"use client";
import React, { useEffect, useState } from "react";
import ClassicLoader from "@/components/loader";
import { FaDownload, FaExternalLinkAlt } from "react-icons/fa";
import { useDashboard } from "@/components/dashboard/DashboardProvider";
import { IoIosBulb } from "react-icons/io";
import { RiErrorWarningFill } from "react-icons/ri";
import { MdOutlineKey } from "react-icons/md";
import { BsExclamationCircle, BsPersonFillExclamation } from "react-icons/bs";
import { AiTwotoneExclamationCircle } from "react-icons/ai";

import { IoWarningOutline } from "react-icons/io5";
import { FiMail } from "react-icons/fi";
import { GoShield } from "react-icons/go";
import { SpoofingTechniquesBarChart } from "@/components/dashboard/charts/SpoofingTechniquesBarChart";
import SpoofedDomainsList from "@/components/dashboard/usecases/spoofed-domains/SpoofedDomainsList";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { CiGlobe } from "react-icons/ci";
import Image from "next/image";
import Link from "next/link";
import SecurityRecommendations from "@/components/dashboard/reusableComponents/SecurityRecommendations";
import { LuMailWarning } from "react-icons/lu";
import { TbWorldExclamation } from "react-icons/tb";
import { CgDanger } from "react-icons/cg";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { AnimatedCircularProgressBar } from "@/components/ui/animated-circular-progress-bar";
import { useSearchParams } from "next/navigation";

const SpoofedDomains = () => {
  const [loading, setLoading] = useState(false);
  const { sessionId, data, updateData } = useDashboard();
  const [dashboard, setDashboard] = useState<any>(null);
  const [selectedDomain, setSelectedDomain] = useState<any>(null);
  const [dialogOpen, setDialogOpen] = useState<boolean>(false);
  const [showKpiModal, setShowKpiModal] = useState(false);
  const [kpiData, setKpiData] = useState<any>(null);
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get("searchQuery");
  const [userType, setUserType] = useState<number>(0);

  const handleSelectDomain = (domain: any) => {
    setSelectedDomain(domain);
    if (domain && !dialogOpen) {
      setDialogOpen(true);
    } else {
      setDialogOpen(false);
    }
  };
  const handleCloseDialog = () => {
    setDialogOpen(false);
  };

  const handleKPIClick = (
    kpiTitle: string,
    data: any,
    kpiId: string,
    description: string
  ) => {
    data = data || {};
    data.title = kpiTitle;
    data.kpiId = kpiId;
    data.description = description;
    setKpiData(data);
    setShowKpiModal(true);
  };

  useEffect(() => {
    if (data?.spoofed_domains && sessionId) {
      setDashboard(data?.spoofed_domains);
      setUserType(data?.userType);
    }
  }, [data?.spoofed_domains]);

  useEffect(() => {
    if (dashboard) {
      setLoading(false);
    }
  }, [dashboard]);

  return (
    <div className="content">
      {loading ? (
        <div className="flex justify-center items-center  py-10 min-h-[calc(100vh-200px)]">
          <ClassicLoader />
        </div>
      ) : (
        <>
          <div className="flex items-center gap-4">
            <AnimatedCircularProgressBar
              max={100}
              min={0}
              value={dashboard?.riskScore?.overallScore}
              gaugePrimaryColor="#3074cf"
              gaugeSecondaryColor="rgba(209, 14, 0, 0.2)"
              className="w-[80px] h-[80px]"
              severity={dashboard?.riskScore?.severity}
            />
            <div className="flex-1">
              <h1 className="usecase-heading flex justify-between items-center gap-2 ">
                <span>Brand Reputation</span>

                <button
                  disabled={userType === 0}
                  className="text-[#77a9ff] text-[14px] font-medium cursor-pointer mt-2 mr-5 hover:underline text-left flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:text-[#878f9c]"
                  title={
                    userType === 0
                      ? "Download report is available for premium users only"
                      : ""
                  }
                >
                  <FaDownload />
                  Download Report (Coming Soon)
                </button>
              </h1>
              <p className="text-[16px] font-normal text-[#c9c9c9b6] my-1">
                scan results for:
                {searchQuery && searchQuery.length > 0 && (
                  <Link
                    href={`https://${searchQuery}`}
                    target="_blank"
                    className="text-[#87adff] font-medium hover:underline ml-2"
                  >
                    {searchQuery}
                  </Link>
                )}
              </p>
              <p className="usecase-description">
                Identify and mitigate risks related to spoofed domains and their
                impact on your brand.
              </p>
            </div>
          </div>
          {/* kpi cards  */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mt-10">
            {dashboard?.kpiCards.map((kpi: any, kpiIndex: number) => (
              <div className="kpi-card" key={kpiIndex}>
                {kpi.title === "Active Threats" ? (
                  <div className="symbol bg-[#ff00001a]">
                    <CgDanger size={24} className="text-[#ff0000]" />
                  </div>
                ) : kpi.title === "Active Domains" ? (
                  <div className="symbol bg-[#ff00001a]">
                    <TbWorldExclamation size={24} className="text-[#ff0000]" />
                  </div>
                ) : kpi.title === "Email Capable" ? (
                  <div className="symbol bg-[#ffa5001a]">
                    <LuMailWarning size={24} className="text-[#ffa500]" />
                  </div>
                ) : kpi.title === "Applicable Spoofing Techniques" ? (
                  <div className="symbol bg-[#ffa5001a]">
                    <BsPersonFillExclamation
                      size={24}
                      className="text-[#ffa500]"
                    />
                  </div>
                ) : (
                  <div className="symbol">
                    <IoIosBulb size={24} className="text-[#77a9ff]" />
                  </div>
                )}
                <h5 className="value">{kpi.value}</h5>
                <p className="title">
                  {kpi.title === "Active Threats"
                    ? "Spoofed Domains"
                    : kpi.title}
                </p>
                <p className="description h-full">
                  {kpi.title === "Active Threats"
                    ? "Total number of spoofed domains detected"
                    : kpi.description}
                </p>
                <button
                  disabled={userType === 0}
                  className="text-[#77a9ff] text-[14px] font-medium cursor-pointer mt-2 hover:underline text-left disabled:opacity-50 disabled:cursor-not-allowed disabled:text-[#878f9c]"
                  onClick={() => {
                    // console.log(kpi);
                    handleKPIClick(
                      kpi.title,
                      kpi.sidepanel,
                      kpi.id,
                      kpi.description
                    );
                  }}
                  title={
                    userType === 0
                      ? "Show more details is available for premium users only"
                      : ""
                  }
                >
                  Show more details
                </button>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-10">
            <div className="p-[24px] bg-[#19191954] rounded-[24px] border border-[#474747a6]">
              <h2 className="text-[24px] font-semibold text-[#fff]">
                Applicable Spoofing Techniques
              </h2>
              <p className="text-[16px] font-normal text-[#A8A8A8] mt-2">
                Detection count by technique type
              </p>
              <div className="max-h-[300px] overflow-y-auto pr-3">
                <SpoofingTechniquesBarChart
                  data={dashboard?.applicableSpoofingTechniques?.data || []}
                />
              </div>
            </div>
            <div className="p-[24px] bg-[#19191954] rounded-[24px] border border-[#474747a6]">
              <h2 className="text-[24px] font-semibold text-[#fff]">
                Risk Distribution
              </h2>
              <p className="text-[16px] font-normal text-[#A8A8A8] mt-2">
                Domains grouped by threat level
              </p>
              <ul className="mt-4 flex flex-col ">
                {dashboard?.riskDistribution?.map((item: any) => (
                  <li
                    key={item.title}
                    className={`mb-4 rounded-lg flex justify-between items-center ${
                      item.criticality === "critical"
                        ? "bg-[#230c0c] border border-[#ad3030d5]"
                        : item.criticality === "high"
                        ? "bg-[#23150c] border border-[#eb7200a9]"
                        : item.criticality === "medium"
                        ? "bg-[#231f0c] border border-[#ffe67780]"
                        : "bg-[#171b25] border border-[#383e5aa6]"
                    }`}
                  >
                    <div className={`flex items-center gap-2 px-4 py-3 `}>
                      <span
                        className={`text-lg ${
                          item.criticality === "critical"
                            ? "text-[#ff6363]"
                            : item.criticality === "high"
                            ? "text-[#eb7200]"
                            : item.criticality === "medium"
                            ? "text-[#ffe677]"
                            : "text-[#7a88c5]"
                        }`}
                      >
                        {item.criticality === "critical" ? (
                          <IoWarningOutline className=" mr-2" />
                        ) : item.criticality === "high" ? (
                          <GoShield className=" mr-2" />
                        ) : item.criticality === "medium" ? (
                          <BsExclamationCircle className=" mr-2" />
                        ) : (
                          <BsExclamationCircle className=" mr-2" />
                        )}
                      </span>
                      <div>
                        <span
                          className={`font-semibold text-[14px] ${
                            item.criticality === "critical"
                              ? "text-[#ff6363]"
                              : item.criticality === "high"
                              ? "text-[#eb7200]"
                              : item.criticality === "medium"
                              ? "text-[#ffe677c5]"
                              : "text-[#8fa0e9]"
                          }`}
                        >
                          {item.title}
                        </span>
                        <p className="text-[#d6d6d6a1] text-[12px] mt-1">
                          {item.description}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`text-[18px] font-semibold mr-5 ${
                        item.criticality === "critical"
                          ? "text-[#ff6363]"
                          : item.criticality === "high"
                          ? "text-[#eb7200]"
                          : item.criticality === "medium"
                          ? "text-[#ffe677]"
                          : "text-[#7a88c5]"
                      }`}
                    >
                      {item.count}
                    </span>
                  </li>
                ))}
                {/* <li className="mb-4">
                  <div className="flex items-center gap-2 bg-[#230c0c] border border-[#ad3030] rounded-lg px-4 py-3">
                    <span>
                      <IoWarningOutline className="text-[#ff6363] text-lg mr-2" />
                    </span>
                    <div>
                      <span className="font-semibold text-[#ff6363] text-[14px]">
                        High Risk Domains
                      </span>
                      <p className="text-[#d6d6d6a1] text-[12px] mt-1">
                        Critical threats requiring immediate action
                      </p>
                    </div>
                  </div>
                </li>
                <li className="mb-4">
                  <div className="flex items-center gap-2 bg-[#221a00] border border-[#6d5800] rounded-lg px-4 py-3">
                    <GoShield className="text-[#ffe079] text-lg mr-2" />
                    <div>
                      <span className="font-semibold text-[#ebb400] text-[14px]">
                        Medium Risk Domains
                      </span>
                      <p className="text-[#d6d6d6a1] text-[12px] mt-1">
                        Domains requiring close monitoring
                      </p>
                    </div>
                  </div>
                </li>
                <li>
                  <div className="flex items-center gap-2 bg-[#0d1628] border border-[#1b3359] rounded-lg px-4 py-3">
                    <BsExclamationCircle className="text-[#5ea4fa] text-lg mr-2" />
                    <div>
                      <span className="font-semibold text-[#4180cb] text-[14px]">
                        Low Risk Domains
                      </span>
                      <p className="text-[#d6d6d6a1] text-[12px] mt-1">
                        Domains with minimal threat indicators
                      </p>
                    </div>
                  </div>
                </li> */}
              </ul>
            </div>
          </div>
          <div className="p-[24px] bg-[#19191954] rounded-[24px] border border-[#474747a6] mt-10">
            <h2 className="text-[24px] font-semibold text-[#fff]">
              Spoofed Domains
            </h2>
            <p className="text-[16px] font-normal text-[#A8A8A8] mt-2">
              List of spoofed domains
            </p>
            <SpoofedDomainsList
              data={dashboard?.spoofedDomains?.data || []}
              handleSelectDomain={handleSelectDomain}
              userType={userType}
            />
          </div>
          {/* Critical Findings Section */}
          {/* <div className="p-[24px]">
            <h2 className="text-[24px] font-semibold text-[#fff]">
              Critical Findings{" "}
              <span className="text-[#d4d4d4] text-[20px] font-normal ml-2">
                (coming soon)
              </span>
            </h2>
            <p className="text-[16px] font-normal text-[#A8A8A8] mt-2">
              Attention required to address these critical issues
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-5">
              {dashboard?.criticalFindings?.map((item: any, index: number) => (
                <div className="flex flex-col  items-center justify-center p-[24px] bg-[#14171bc0] border border-[#2145bba6] rounded-[24px]">
                  <p className="text-[#fff] text-[46px] font-bold mb-2">
                    {item.value || 0}
                  </p>
                  <p className="text-[#fff] text-[16px] font-semibold mb-2 text-center">
                    {item.title}
                  </p>
                  <p className="text-[#A8A8A8] text-[14px] font-normal text-center">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div> */}
          {/* Risk Indicators Section */}
          <div className="p-[24px]">
            <h2 className="text-[24px] font-semibold text-[#fff]">
              Risk Indicators
            </h2>
            <p className="text-[16px] font-normal text-[#A8A8A8] mt-2">
              Potential indicators of ongoing threats
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5">
              {dashboard?.riskIndicators?.map(
                (indicator: any, index: number) => (
                  <div className="p-[24px] bg-[#191919] border border-[#bb732194] rounded-[24px]">
                    <p className="text-[#fff] text-[16px] font-semibold mb-2">
                      {indicator?.title || "Unknown"}
                    </p>
                    <p className="text-[#A8A8A8] text-[14px] font-normal">
                      {indicator?.description || "Unknown"}
                    </p>
                  </div>
                )
              )}
            </div>
          </div>
          <SecurityRecommendations userType={userType} />
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            {selectedDomain && (
              <DialogContent className="sm:max-w-[425px] custom-dialog">
                <DialogHeader>
                  <DialogTitle>
                    <span className="flex items-center gap-2 text-xl">
                      <CiGlobe className="text-[#77a9ff] " />
                      <Link
                        href={`${
                          selectedDomain.domain
                            ? "https://" + selectedDomain.domain
                            : "https://www.google.com/search?q=" +
                              selectedDomain.domain?.toLowerCase()
                        }`}
                        target="_blank"
                        className="hover:underline flex items-center gap-3"
                      >
                        {selectedDomain.domain}
                        <FaExternalLinkAlt className="text-[#77a9ff] text-sm" />
                      </Link>
                    </span>
                  </DialogTitle>

                  <DialogDescription className="flex items-center gap-2 pt-3 text-white w-full">
                    <span
                      className={`${
                        selectedDomain.risk_level === "High"
                          ? "text-[#ff0000] bg-[#ff00001a] rounded-md px-2 py-1 text-[12px]"
                          : selectedDomain.risk_level === "Medium"
                          ? "text-[#ffa500] bg-[#ffa5001a] rounded-md px-2 py-1 text-[12px]"
                          : "text-[#77a9ff] bg-[#77a9ff1a] rounded-md px-2 py-1 text-[12px]"
                      }`}
                    >
                      {selectedDomain.risk_level} Risk
                    </span>
                    <span className="text-base">&middot;</span>

                    <span className="text-[14px] text-[#A8A8A8]">
                      Risk Score:{" "}
                      <span className="text-[#e4a154] font-bold">
                        {selectedDomain.risk_score}
                      </span>{" "}
                      / 100
                    </span>
                    <span className="text-base">&middot;</span>

                    <span className="text-[14px] text-[#A8A8A8]">
                      Status:{" "}
                      <span className="text-[#77a9ff] font-bold">
                        {selectedDomain?.status}
                      </span>
                    </span>
                  </DialogDescription>
                </DialogHeader>
                <div className="grid grid-cols-1  lg:grid-cols-2  gap-3">
                  <div className="flex flex-col gap-2">
                    <h3 className="text-lg font-semibold">Risk Factors</h3>
                    <ul className="list-disc list-inside text-[14px] text-[#A8A8A8]">
                      {selectedDomain?.risk_factors?.map((factor: any) => (
                        <li key={factor}>{factor}</li>
                      ))}
                    </ul>
                  </div>
                  <Image
                    src={
                      selectedDomain?.screenshot ||
                      "/img/placeholder_screenshot.png"
                    }
                    alt={selectedDomain?.domain || ""}
                    onError={(e) => {
                      (e.target as HTMLImageElement).src =
                        "/img/placeholder_screenshot.png";
                      (e.target as HTMLImageElement).onerror = null;
                      (e.target as HTMLImageElement).srcset = "";
                    }}
                    width={250}
                    height={150}
                    className="rounded-lg border border-[#618ee2a6] object-cover"
                    style={{
                      objectFit: "cover",
                      width: "250px",
                      height: "150px",
                    }}
                  />
                </div>
                <hr className="my-3 border-0  border-t border-[#474747a6]" />

                <div className="grid grid-cols-1 md:grid-cols-2  lg:grid-cols-3  gap-3">
                  <div className="border-l border-[#474747a6] pl-3">
                    <h3 className="text-lg font-semibold">Registration Info</h3>
                    <div className="flex flex-col gap-1 my-2">
                      <label
                        htmlFor="domain"
                        className="text-[14px] text-[#A8A8A8]"
                      >
                        Created At:
                      </label>
                      <p className="text-[14px] text-[#e0e0e0]">
                        {selectedDomain?.created_at}
                      </p>
                    </div>
                    <div className="flex flex-col gap-1 my-2">
                      <label
                        htmlFor="domain"
                        className="text-[14px] text-[#A8A8A8]"
                      >
                        Expires At:
                      </label>
                      <p className="text-[14px] text-[#e0e0e0]">
                        {selectedDomain?.expires_at}
                      </p>
                    </div>
                    <div className="flex flex-col gap-1 my-2">
                      <label
                        htmlFor="domain"
                        className="text-[14px] text-[#A8A8A8]"
                      >
                        Registrar:
                      </label>
                      <p className="text-[14px] text-[#e0e0e0]">
                        {selectedDomain?.registrar || "---"}
                      </p>
                    </div>
                  </div>
                  <div className="border-l border-[#474747a6] pl-3">
                    <h3 className="text-lg font-semibold">DNS Info</h3>
                    <div className="flex flex-col gap-1 my-2">
                      <label
                        htmlFor="domain"
                        className="text-[14px] text-[#A8A8A8]"
                      >
                        A Records:
                      </label>
                      {selectedDomain?.dns_a?.map((dns: any) => (
                        <p className="text-[14px] text-[#e0e0e0]">{dns}</p>
                      ))}
                    </div>
                    <div className="flex flex-col gap-1 my-2">
                      <label
                        htmlFor="domain"
                        className="text-[14px] text-[#A8A8A8]"
                      >
                        MX Records:
                      </label>
                      {selectedDomain?.dns_mx?.map((dns: any) => (
                        <p className="text-[14px] text-[#e0e0e0]">{dns}</p>
                      ))}
                    </div>
                    <div className="flex flex-col gap-1 my-2">
                      <label
                        htmlFor="domain"
                        className="text-[14px] text-[#A8A8A8]"
                      >
                        Registrar:
                      </label>
                      <p className="text-[14px] text-[#e0e0e0]">
                        {selectedDomain?.registrar || "---"}
                      </p>
                    </div>
                  </div>
                  <div className="border-l border-[#474747a6] pl-3">
                    <h3 className="text-lg font-semibold">Named Servers</h3>
                    <div className="flex flex-col gap-1 my-2">
                      <label
                        htmlFor="domain"
                        className="text-[14px] text-[#A8A8A8]"
                      >
                        Named Servers:
                      </label>
                      {selectedDomain?.named_servers?.map((dns: any) => (
                        <p className="text-[14px] text-[#e0e0e0]">{dns}</p>
                      ))}
                    </div>
                  </div>
                </div>
              </DialogContent>
            )}
          </Dialog>

          <Dialog open={showKpiModal} onOpenChange={setShowKpiModal}>
            {kpiData && (
              <form>
                {/* <DialogTrigger asChild>
                <Button variant="outline">Open Dialog</Button>
              </DialogTrigger> */}
                <DialogContent className="sm:max-w-[425px] custom-dialog">
                  <div className="grid grid-cols-2 gap-4 mr-5">
                    <DialogHeader>
                      <DialogTitle>{kpiData.title}</DialogTitle>
                      <p className="text-2xl font-bold pt-1">{kpiData.total}</p>
                      <DialogDescription>
                        {kpiData.description}
                        {/* Total unique credential exposures detected */}
                      </DialogDescription>
                    </DialogHeader>
                  </div>
                  {kpiData?.list.length > 0 ? (
                    <>
                      {kpiData.title === "Applicable Spoofing Techniques" ? (
                        <>
                          {" "}
                          <h2 className="text-lg font-semibold mt-3">
                            Spoofing Techniques
                          </h2>
                          <Table
                            className="w-full custom-table"
                            containerClassName="max-h-[300px] overflow-y-auto mt-1"
                          >
                            <TableHeader>
                              <TableRow>
                                <TableHead className="w-[150px]">
                                  Technique
                                </TableHead>
                                <TableHead className="w-[150px]">
                                  Count
                                </TableHead>
                              </TableRow>
                            </TableHeader>
                            <TableBody>
                              {kpiData.list.map((item: any, index: number) => (
                                <TableRow>
                                  <TableCell className="w-[150px]">
                                    {item?.technique}
                                  </TableCell>
                                  <TableCell className="w-[150px]">
                                    {item?.count}
                                  </TableCell>
                                </TableRow>
                              ))}
                            </TableBody>
                          </Table>
                        </>
                      ) : (
                        <>
                          {" "}
                          <h2 className="text-lg font-semibold mt-3">
                            Spoofed Domains
                          </h2>
                          <Table
                            className="w-full custom-table"
                            containerClassName="max-h-[300px] overflow-y-auto mt-1"
                          >
                            <TableHeader>
                              <TableRow>
                                <TableHead className="w-[150px]">
                                  Domain
                                </TableHead>
                                <TableHead className="w-[150px]">
                                  DNS A Records
                                </TableHead>
                                <TableHead className="w-[120px]">
                                  DNS MX Records
                                </TableHead>
                                {/* <TableHead className="w-[120px]">
                              DNS NS Records
                            </TableHead> */}
                                <TableHead className="w-[100px]">
                                  Fuzzer
                                </TableHead>
                              </TableRow>
                            </TableHeader>
                            <TableBody>
                              {kpiData.list.map((item: any, index: number) => (
                                <TableRow>
                                  <TableCell className="w-[150px]">
                                    {item?.domain}
                                  </TableCell>
                                  <TableCell className="w-[150px]">
                                    {item?.dns_a
                                      ? item?.dns_a?.join(", ")
                                      : "---"}
                                  </TableCell>
                                  <TableCell className="w-[120px]">
                                    {item?.dns_mx
                                      ? item?.dns_mx?.join(", ")
                                      : "---"}
                                  </TableCell>
                                  {/* <TableCell className="w-[120px]">
                                {item?.dns_ns
                                  ? item?.dns_ns?.join(", ")
                                  : "---"}
                              </TableCell> */}
                                  <TableCell className="w-[100px]">
                                    {item?.fuzzer ? item?.fuzzer : "---"}
                                  </TableCell>
                                </TableRow>
                              ))}
                            </TableBody>
                          </Table>
                        </>
                      )}
                    </>
                  ) : null}
                  {/* <ExposedAccountsTable
                    data={dashboard?.detailedAccounts?.exposedAccounts?.data}
                    filter={kpiData.title}
                  /> */}

                  <div className="p-2">
                    <h3 className="text-lg font-semibold mt-3">
                      Advisory Recommendations
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      Consider these actions based on the OSINT findings
                      for Spoofed Domains
                    </p>
                  </div>
                  <SecurityRecommendations view="kpi" kpiId={kpiData.kpiId} />

                  {/* <DialogFooter>
                  <DialogClose asChild>
                    <Button variant="outline">Cancel</Button>
                  </DialogClose>
                  <Button type="submit">Save changes</Button>
                </DialogFooter> */}
                </DialogContent>
              </form>
            )}
          </Dialog>
        </>
      )}
    </div>
  );
};

export default SpoofedDomains;
