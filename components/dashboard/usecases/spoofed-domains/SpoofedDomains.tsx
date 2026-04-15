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

import { IoWarning, IoWarningOutline } from "react-icons/io5";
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
import { CircleAlert, CloudAlert, Download, Eye, Globe, MailWarning, ShieldAlert, ShieldCheck, ShieldX } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import DetectedRisks from "./DetectedRisks";
import RelatedNews from "./RelatedNews";
import SpoofingTechniqueAnalysis from "./SpoofingTechniqueAnalysis";
import RiskIndicators from "./RiskIndicators";
import { PDFDocument } from "pdf-lib";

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
  const [isDownloading, setIsDownloading] = useState(false);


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

  const downloadPDF = async () => {
    setIsDownloading(true);
    // router.push(`/report?sessionId=${sessionId}&searchQuery=${searchQuery}&inputType=${inputType}&useCases=${useCases}`);
    const res = await fetch("/api/generateDashboardPdf", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ sessionId, usecases: ["spoofed_domains"] }),
    });
    if (res.ok) {
      const data = await res.json();
      console.log(data);
      if (data.status && data.pdfBase64) {
        const pdfData = data.pdfBase64;
        // Step 1: Decode base64 to Uint8Array
        const byteArray = Uint8Array.from(atob(pdfData), (char) =>
          char.charCodeAt(0),
        );

        // Step 2: Load the PDF with pdf-lib
        const pdfDoc = await PDFDocument.load(byteArray);
        const totalPages = pdfDoc.getPageCount();

        // if (totalPages <= 1) {
        //   alert("PDF must have more than 1 page to remove the last one.");
        //   return;
        // }

        // Step 3: Create new PDF and copy all but the last page
        const newPdf = await PDFDocument.create();
        const pagesToKeep = await newPdf.copyPages(pdfDoc, [
          ...Array.from({ length: totalPages - 1 }, (_, i) => i),
        ]);
        pagesToKeep.forEach((page) => newPdf.addPage(page));

        // Step 4: Serialize to Uint8Array
        const modifiedPdfBytes = await newPdf.save();

        // Step 5: Create blob and trigger download
        const blob = new Blob([new Uint8Array(modifiedPdfBytes)], { type: "application/pdf" });
        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");
        link.href = url;
        link.download =
          "report-" +
          searchQuery +
          "-" +
          new Date().toLocaleString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
          }) +
          ".pdf";
        link.click();

        URL.revokeObjectURL(url);
        setIsDownloading(false);
      } else {
        console.error("Failed to generate PDF");
        setIsDownloading(false);
      }
    } else {
      console.error("Failed to generate PDF");
      setIsDownloading(false);
    }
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
            <div className="flex-1">
              <h1 className="usecase-heading flex justify-between items-center gap-2 ">
                <span>Brand Reputation</span>
                {/* <div className="flex items-center gap-2 bg-[--theme-card-bg] rounded-full px-10 py-2 min-w-[150px] justify-center">
                  <span className="text-[35px] font-bold text-[--Neutral400]">{dashboard?.riskScore?.overallScore?.toFixed(1)}</span>
                  <span className="text-[16px] font-normal text-[--Neutral400] mt-2">/100</span>
                </div> */}
                <div
                  className={`flex items-center gap-1 rounded-full px-10 py-4 min-w-[150px] justify-center usecase-score-card`}
                  style={{ "--overall-score": dashboard?.riskScore?.overallScore?.toFixed(0) || 0 } as React.CSSProperties}
                >
                  <span className="text-[32px] font-medium text-[--high]">{dashboard?.riskScore?.overallScore?.toFixed(0) || 0}</span>
                  <span className="text-[12px] font-medium text-[--theme-text] mt-3">/100</span>
                  <span className="flex items-center gap-1 text-[14px] font-medium bg-[--theme-color] text-white rounded-full px-[20px] py-[5px] ml-3">
                    <Globe className="w-4 h-4" /><span className="mt-[2px]">{searchQuery}</span></span>
                </div>
              </h1>

              <p className="usecase-description flex items-center gap-2">
                Identify and mitigate risks related to spoofed domains and their
                impact on your brand.
                <button
                  disabled={userType === 0}
                  className={`text-[10px] bg-[--theme-color] text-white  rounded-full flex items-center gap-1 p-1 pr-2 ${userType === 0 ? "opacity-50 cursor-not-allowed" : ""}`}
                  title={
                    userType === 0
                      ? "Download report is available for premium users only"
                      : ""
                  }
                  onClick={downloadPDF}
                >
                  <Download className="w-5 h-5 bg-white rounded-full p-1 text-[--theme-color]" />
                  {isDownloading ? "Downloading..." : "Download Report"}
                </button>
              </p>
            </div>
          </div>

          {/* kpi cards section */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
            {dashboard?.kpiCards.map((kpi: any, kpiIndex: number) => (
              <div className="kpi-card" key={kpiIndex}>
                <h5 className="value flex items-start justify-between gap-3">
                  {kpi.value}
                  {kpi.title === "Active Threats" ? (
                    <span className="symbol">
                      <CircleAlert strokeWidth={1.5} absoluteStrokeWidth={true} size={32} className="text-[--theme-text]" />
                    </span>
                  ) : kpi.title === "Active Domains" ? (
                    <span className="symbol ">
                      <CloudAlert strokeWidth={1.5} absoluteStrokeWidth={true} size={32} className="text-[--theme-text]" />
                    </span>
                  ) : kpi.title === "Email Capable" ? (
                    <span className="symbol ">
                      <MailWarning strokeWidth={1.5} absoluteStrokeWidth={true} size={32} className="text-[--theme-text]" />
                    </span>
                  ) : kpi.title === "Applicable Spoofing Techniques" ? (
                    <span className="symbol ">
                      <ShieldAlert strokeWidth={1.5} absoluteStrokeWidth={true} size={32} className="text-[--theme-text]" />
                    </span>
                  ) : (
                    <span className="symbol">Active Threats</span>
                  )}
                </h5>
                <p className="title flex justify-between items-center gap-2">
                  {kpi.title}
                  {
                    userType === 0 ? (null) : <button
                      disabled={userType === 0}
                      className="more-details"
                      onClick={() =>
                        handleKPIClick(
                          kpi.title,
                          kpi.sidepanel,
                          kpi.id,
                          kpi.description
                        )
                      }
                      title={
                        userType === 0
                          ? "Show more details is available for premium users only"
                          : ""
                      }
                    > <Eye className="w-4 h-4" /> View
                    </button>
                  }


                </p>
                {/* <p className="description h-full">{kpi.description}</p> */}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-10">
            {/* <div className="p-[24px] bg-[#19191954] rounded-[24px] border border-[#474747a6]">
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
                    className={`mb-4 rounded-lg flex justify-between items-center ${item.criticality === "critical"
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
                        className={`text-lg ${item.criticality === "critical"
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
                          className={`font-semibold text-[14px] ${item.criticality === "critical"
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
                      className={`text-[18px] font-semibold mr-5 ${item.criticality === "critical"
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

              </ul>
            </div> */}
            <SpoofingTechniqueAnalysis spoofingTechniquesData={dashboard?.applicableSpoofingTechniques?.data || []} riskDistributionData={dashboard?.riskDistribution || []} />
            {
              dashboard?.sentimentAnalysis?.actionableInsight &&
              (<div className={`col-span-2 lg:col-span-2 flex items-center gap-3 bg-[--theme-card-bg] rounded-[16px] border border-[--table-border] p-3 px-4 ${dashboard?.sentimentAnalysis?.riskLevel === "critical" ? "bg-[--critical-bg]" : dashboard?.sentimentAnalysis?.riskLevel === "warning" ? "bg-[--high-bg]" : dashboard?.sentimentAnalysis?.riskLevel === "medium" ? "bg-[--medium-bg]" : "bg-[--low-bg]"}`}>
                <RiErrorWarningFill className={`text-[40px] font-semibold ${dashboard?.sentimentAnalysis?.riskLevel === "critical" ? "text-[--critical]" : dashboard?.sentimentAnalysis?.riskLevel === "warning" ? "text-[--high]" : dashboard?.sentimentAnalysis?.riskLevel === "medium" ? "text-[--medium]" : "text-[--low]"}`} />
                <div>
                  <h2 className="text-[16px] font-semibold text-[--theme-text]">
                    Actionable Insights ({dashboard?.sentimentAnalysis?.riskLevel})
                  </h2>
                  <p className="text-[14px] font-normal text-[--theme-text-secondary] ">
                    {dashboard?.sentimentAnalysis?.actionableInsight}
                  </p>
                </div>
              </div>)
            }
            <div className="col-span-2 lg:col-span-2">
              <h2 className="dashboard-section-title">Risk & News Overview</h2>
              <p className="dashboard-section-description mb-1">
                Publicly sourced risk signals and news mentions associated with the domain.
              </p>

            </div>
            <DetectedRisks data={dashboard?.sentimentAnalysis?.risks || []} userType={userType} />
            {/* <RelatedNews data={dashboard?.sentimentAnalysis?.news || []} userType={userType} /> */}


          </div>
          <SpoofedDomainsList
            data={dashboard?.spoofedDomains?.data || []}
            handleSelectDomain={handleSelectDomain}
            userType={userType}
          />
          {/* <div>
            <h2 className="dashboard-section-title mt-5">Risk Distribution</h2>
            <p className="dashboard-section-description mb-2">
              Classification of detected spoofed domains based on assessed
              threat severity and exploitation potential.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5">
              {dashboard?.riskDistribution?.map((item: any) => (
                <div className="p-[24px] gap-5 flex items-center justify-between bg-[--theme-card-bg] rounded-[16px] border border-[--table-border]">
                  <span className="text-[48px] font-medium text-[--theme-text-primary]">
                    {item.count}
                  </span>
                  <div className="flex flex-col gap-1 flex-1">
                    <p className="text-[20px] font-semibold text-[--theme-text-primary]">
                      Domains
                    </p>
                    <p className="text-[12px] font-normal text-[--theme-text-secondary]">
                      {item.description}
                    </p>
                  </div>
                  <Badge
                    variant={
                      item.criticality === "critical"
                        ? "critical"
                        : item.criticality === "high"
                          ? "high"
                          : item.criticality === "medium"
                            ? "medium"
                            : "low"
                    }
                    className="w-fit text-[14px] font-semibold "
                  >
                    {item.criticality === "critical"
                      ? "Critical"
                      : item.criticality === "high"
                        ? "High"
                        : item.criticality === "medium"
                          ? "Medium"
                          : "Low"}
                  </Badge>
                </div>
              ))}
            </div>
          </div> */}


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
          <RiskIndicators data={dashboard?.riskIndicators || []} />

          <SecurityRecommendations userType={userType} />
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            {selectedDomain && (
              <DialogContent className="sm:max-w-[425px] custom-dialog no-visible-scrollbar">
                <DialogHeader>
                  <DialogTitle>
                    <span className="flex items-center gap-2 text-xl">
                      <CiGlobe className="text-[#77a9ff] " />
                      <Link
                        href={`${selectedDomain.domain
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
                      className={`${selectedDomain.risk_level === "High"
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
                    <ul className="list-disc list-inside text-[14px] text-[#A8A8A8] flex flex-col gap-2">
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
                    width={428}
                    height={195}
                    className="rounded-lg border border-[--table-border] object-cover ml-auto"
                    style={{
                      objectFit: "cover",
                      width: "428px",
                      height: "195px",
                    }}
                  />
                </div>
                <div className="my-2 p-4 px-5 bg-[--theme-card-bg] rounded-lg border border-[--table-border]">
                  <div className="flex items-center gap-2">
                    {
                      selectedDomain?.classification_confidence === "critical" ?
                        <ShieldCheck className="w-4 h-4 text-[--low]" /> :
                        selectedDomain?.classification_confidence === "high" ?
                          <ShieldCheck className="w-4 h-4 text-[--medium]" /> :
                          selectedDomain?.classification_confidence === "medium" ?
                            <ShieldX className="w-4 h-4 text-[--high]" /> :
                            <ShieldX className="w-4 h-4 text-[--critical]" />
                    }
                    <h4 className="text-[16px] font-semibold">Website Classification</h4>
                    <p className="text-[14px] font-semibold text-[--low] bg-[--low-bg] rounded-md px-2 py-1">{selectedDomain?.website_classification}</p>
                    <p className="text-[14px] font-normal text-[--theme-text-secondary] bg-[--theme-card-bg] rounded-md px-2 py-1">Confidence: {selectedDomain?.classification_confidence}</p>
                  </div>
                  <p className="text-[14px] font-normal text-[--theme-text-secondary] mt-1 ml-2">{selectedDomain?.classification_reasoning}</p>
                </div>

                {/* <hr className="my-3 border-0  border-t border-[#474747a6]" /> */}

                <div className="grid grid-cols-1 md:grid-cols-2  lg:grid-cols-3  gap-4">
                  <div className="rounded-lg bg-[--theme-card-bg] p-4 px-5 border border-[--table-border]">
                    <h3 className="text-[24px] font-semibold">Registration Info</h3>
                    <div className="flex flex-col gap-1 my-2">
                      <label
                        htmlFor="domain"
                        className="text-[12px] font-normal text-[#A8A8A8]"
                      >
                        Created At:
                      </label>
                      <p className="text-[14px] font-medium text-[#e0e0e0]">
                        {selectedDomain?.created_at}
                      </p>
                    </div>
                    <div className="flex flex-col gap-1 my-2">
                      <label
                        htmlFor="domain"
                        className="text-[12px] font-normal text-[#A8A8A8]"
                      >
                        Expires At:
                      </label>
                      <p className="text-[14px] font-medium text-[#e0e0e0]">
                        {selectedDomain?.expires_at}
                      </p>
                    </div>
                    <div className="flex flex-col gap-1 my-2">
                      <label
                        htmlFor="domain"
                        className="text-[12px] font-normal text-[#A8A8A8]"
                      >
                        Registrar:
                      </label>
                      <p className="text-[14px] font-medium text-[#e0e0e0]">
                        {selectedDomain?.registrar || "---"}
                      </p>
                    </div>
                  </div>
                  <div className="rounded-lg bg-[--theme-card-bg] p-4 px-5 border border-[--table-border]">
                    <h3 className="text-lg font-semibold">DNS Info</h3>
                    <div className="flex flex-col gap-1 my-2">
                      <label
                        htmlFor="domain"
                        className="text-[12px] font-normal text-[#A8A8A8]"
                      >
                        A Records:
                      </label>
                      {selectedDomain?.dns_a?.map((dns: any) => (
                        <p className="text-[14px] font-medium text-[#e0e0e0]">{dns}</p>
                      ))}
                    </div>
                    <div className="flex flex-col gap-1 my-2">
                      <label
                        htmlFor="domain"
                        className="text-[12px] font-normal text-[#A8A8A8]"
                      >
                        MX Records:
                      </label>
                      {selectedDomain?.dns_mx?.map((dns: any) => (
                        <p className="text-[14px] font-medium text-[#e0e0e0]">{dns}</p>
                      ))}
                    </div>
                    <div className="flex flex-col gap-1 my-2">
                      <label
                        htmlFor="domain"
                        className="text-[12px] font-normal text-[#A8A8A8]"
                      >
                        Registrar:
                      </label>
                      <p className="text-[14px] font-medium text-[#e0e0e0]">
                        {selectedDomain?.registrar || "---"}
                      </p>
                    </div>
                  </div>
                  <div className="rounded-lg bg-[--theme-card-bg] p-4 px-5 border border-[--table-border]">
                    <h3 className="text-lg font-semibold">Named Servers</h3>
                    <div className="flex flex-col gap-1 my-2">
                      <label
                        htmlFor="domain"
                        className="text-[12px] font-normal text-[#A8A8A8]"
                      >
                        Named Servers:
                      </label>
                      {selectedDomain?.named_servers?.map((dns: any) => (
                        <p className="text-[14px] font-medium text-[#e0e0e0]">{dns}</p>
                      ))}
                    </div>
                  </div>
                </div>
              </DialogContent>
            )}
          </Dialog>

          <Dialog open={showKpiModal} onOpenChange={setShowKpiModal}>
            {kpiData && (
              <DialogContent className="sm:max-w-[425px] custom-dialog no-visible-scrollbar">
                <div className="grid grid-cols-2 gap-4 mr-5">
                  <DialogHeader>
                    <DialogTitle className="text-3xl font-medium pt-1 text-[var(--theme-text)]">
                      {kpiData.total}
                    </DialogTitle>
                    <DialogDescription className="text-sm text-[var(--theme-text)]">
                      {kpiData.description}
                    </DialogDescription>
                  </DialogHeader>
                </div>
                {kpiData?.list.length > 0 ? (
                  <>
                    {kpiData.title === "Applicable Spoofing Techniques" ? (
                      <>
                        {" "}
                        <h2 className="text-[24px] font-medium mt-3">
                          Spoofing Techniques
                        </h2>
                        <Table
                          className="w-full dashboard-table"
                          containerClassName="max-h-[300px] overflow-y-auto mt-1"
                        >
                          <TableHeader>
                            <TableRow>
                              <TableHead className="w-[150px]">
                                Technique
                              </TableHead>
                              <TableHead className="w-[150px]">Count</TableHead>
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
                        <h2 className="text-[24px] font-medium mt-3">
                          Spoofed Domains
                        </h2>
                        <Table
                          className="w-full dashboard-table"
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

                {/* <div className="p-2">
                  <h3 className="text-lg font-semibold mt-3">
                    Advisory Recommendations
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    Consider these actions based on the OSINT findings
                    for Spoofed Domains
                  </p>
                </div> */}
                <SecurityRecommendations view="kpi" kpiId={kpiData.kpiId} />

                {/* <DialogFooter>
                  <DialogClose asChild>
                    <Button variant="outline">Cancel</Button>
                  </DialogClose>
                  <Button type="submit">Save changes</Button>
                </DialogFooter> */}
              </DialogContent>
            )}
          </Dialog>
        </>
      )}
    </div>
  );
};

export default SpoofedDomains;
