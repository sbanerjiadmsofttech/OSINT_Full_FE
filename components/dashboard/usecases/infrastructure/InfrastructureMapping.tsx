"use client";
import React, { useEffect, useState } from "react";
import ClassicLoader from "@/components/loader";
import { FaDownload, FaExternalLinkAlt } from "react-icons/fa";
import { useDashboard } from "@/components/dashboard/DashboardProvider";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { AnimatedCircularProgressBar } from "@/components/ui/animated-circular-progress-bar";
import { LuNetwork } from "react-icons/lu";
import { BsGlobe } from "react-icons/bs";

import { IoIosBulb } from "react-icons/io";

// import infrastructureData from "@/components/dashboard/usecases/infrastructure/data.json";
import { MdOutlineInfo, MdOutlineMiscellaneousServices } from "react-icons/md";
import { FaExpeditedssl } from "react-icons/fa6";
import WebsiteSecurityVerdict from "@/components/dashboard/usecases/infrastructure/WebsiteSecurityVerdict";
import SubdomainsList from "@/components/dashboard/usecases/infrastructure/SubdomainsList";
import { HostingProvidersDistribution } from "@/components/dashboard/usecases/infrastructure/HostingProvidersDistribution";
import { SubdomainCategories } from "@/components/dashboard/usecases/infrastructure/SubdomainCategories";
import HostGoegraphicDistribution from "@/components/dashboard/usecases/infrastructure/HostGoegraphicDistribution";
import SecurityRecommendations from "@/components/dashboard/reusableComponents/SecurityRecommendations";

import {
  Dialog,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogContent,
} from "@/components/ui/dialog";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableCell,
  TableHead,
} from "@/components/ui/table";
import Image from "next/image";
import { CiGlobe } from "react-icons/ci";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";
import { Download, Eye, FileCode, Globe, TvMinimal, X } from "lucide-react";
import CloudProviderDistribution from "./CloudProviderDistribution";
import { PDFDocument } from "pdf-lib";
import DnsSecurityAudit from "./DnsSecurityAudit";

const InfrastructureMapping = () => {
  const [loading, setLoading] = useState(false);
  const { sessionId, data, updateData } = useDashboard();
  const [dashboard, setDashboard] = useState<any>(null);
  const [kpiData, setKpiData] = useState<any>(null);
  const [showKpiModal, setShowKpiModal] = useState(false);
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get("searchQuery");
  const [selectedDomain, setSelectedDomain] = useState<any>(null);
  const [dialogOpen, setDialogOpen] = useState<boolean>(false);
  const [userType, setUserType] = useState<number>(0);
  const [listDataOpen, setListDataOpen] = useState(false);
  const [listData, setListData] = useState<any>({
    data: [],
    title: "",
  });
  const [isDownloading, setIsDownloading] = useState(false);
  const handleListDataClick = (data: any, title: string) => {
    // console.log("data", data);
    // console.log("title", title);
    setListData({ data: data, title: title });
    setListDataOpen(true);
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

  const handleSelectDomain = (domain: any) => {
    setSelectedDomain(domain);
    if (domain && !dialogOpen) {
      setDialogOpen(true);
    } else {
      setDialogOpen(false);
    }
  };

  const downloadPDF = async () => {
    setIsDownloading(true);
    // router.push(`/report?sessionId=${sessionId}&searchQuery=${searchQuery}&inputType=${inputType}&useCases=${useCases}`);
    const res = await fetch("/api/generateDashboardPdf", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ sessionId, usecases: ["infrastructure"] }),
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
    // console.log("data", data);
    if (data?.infrastructure && sessionId) {
      setDashboard(data?.infrastructure);
      setUserType(data?.userType);
    }
  }, [data?.infrastructure]);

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
          {/* <div className="flex items-center gap-4">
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
                <span>Infrastructure Overview</span>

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
                Identify and mitigate risks related to infrastructure and their
                impact on your business.
              </p>
            </div>
          </div> */}
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <h1 className="usecase-heading flex justify-between items-center gap-2 ">
                <span>Infrastructure Overview</span>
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
                Visibility into discovered infrastructure assets, exposed services, and associated security risks.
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
          {/* kpi cards  */}
          {/* <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mt-10">
            {dashboard?.kpiCards?.map((kpi: any, kpiIndex: number) => (
              <div className="kpi-card" key={kpiIndex}>
                {kpi.title === "Total Subdomains" ? (
                  <div className="symbol bg-[#4b99f223]">
                    <BsGlobe size={24} className="text-[#4b99f2]" />
                  </div>
                ) : kpi.title === "Total Hosts Detected" ? (
                  <div className="symbol bg-[#b272f223]">
                    <LuNetwork size={24} className="text-[#b272f2]" />
                  </div>
                ) : kpi.title === "Total Services Discovered" ? (
                  <div className="symbol bg-[#00d49123]">
                    <MdOutlineMiscellaneousServices
                      size={24}
                      className="text-[#00d491]"
                    />
                  </div>
                ) : kpi.title === "SSL Certificates Found" ? (
                  <div className="symbol bg-[#ffa5001a]">
                    <FaExpeditedssl size={24} className="text-[#ffa500]" />
                  </div>
                ) : (
                  <div className="symbol">
                    <IoIosBulb size={24} className="text-[#77a9ff]" />
                  </div>
                )}
                <h5 className="value">{kpi.value}</h5>
                <p className="title">{kpi.title}</p>
                <p className="description h-full">{kpi.description}</p>
                <button
                  className="text-[#77a9ff] text-[14px] font-medium cursor-pointer mt-2 hover:underline text-left disabled:opacity-50 disabled:cursor-not-allowed disabled:text-[#878f9c]"
                  disabled={userType === 0}
                  title={
                    userType === 0
                      ? "Show more details is available for premium users only"
                      : ""
                  }
                  onClick={() => {
                    // console.log(kpi);
                    handleKPIClick(
                      kpi.title,
                      kpi.sidepanel,
                      kpi.id,
                      kpi.description
                    );
                  }}
                >
                  Show more details
                </button>
              </div>
            ))}
          </div> */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
            {dashboard?.kpiCards.map((kpi: any, kpiIndex: number) => (
              <div className="kpi-card" key={kpiIndex}>
                <h5 className="value flex items-start justify-between gap-3">
                  {kpi.value}
                  {kpi.title === "Total Subdomains" ? (
                    <span className="symbol">
                      <Globe strokeWidth={1.5} absoluteStrokeWidth={true} size={32} className="text-[--theme-text]" />
                    </span>
                  ) : kpi.title === "Total Hosts Detected" ? (
                    <span className="symbol ">
                      <TvMinimal strokeWidth={1.5} absoluteStrokeWidth={true} size={32} className="text-[--theme-text]" />
                    </span>
                  ) : kpi.title === "Total Services Discovered" ? (
                    <span className="symbol ">
                      <TvMinimal strokeWidth={1.5} absoluteStrokeWidth={true} size={32} className="text-[--theme-text]" />
                    </span>
                  ) : kpi.title === "SSL Certificates Found" ? (
                    <span className="symbol ">
                      <FileCode strokeWidth={1.5} absoluteStrokeWidth={true} size={32} className="text-[--theme-text]" />
                    </span>
                  ) : (
                    <span className="symbol"></span>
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
                    >
                      <Eye className="w-4 h-4" /> View
                    </button>
                  }

                </p>
                {/* <p className="description h-full">{kpi.description}</p> */}
              </div>
            ))}
          </div>

          {
            dashboard?.dnsSecurityAudit && (
              <DnsSecurityAudit data={dashboard?.dnsSecurityAudit || {}} userType={userType} />
            )
          }

          {/* Website Security Verdict */}
          <WebsiteSecurityVerdict
            data={dashboard?.websiteSecurity || {}}
            domain={searchQuery || ""}
            userType={userType}
          />
          {/* Hosting & Cloud Provider Distribution */}

          {/* <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-10">
            <div className="p-[24px] bg-[#19191954] rounded-[24px] border border-[#474747a6]">
              <h2 className="text-[24px] font-semibold text-[#fff]">
                Hosting & Cloud Provider Distribution
              </h2>
              <p className="text-[16px] font-normal text-[#A8A8A8] mt-2">
                Breakdown of organizations providing hosting and cloud
                infrastructure, highlighting the most utilized service providers
              </p>
              <div className="max-h-[350px] overflow-y-auto pr-3">
                {
                  <HostingProvidersDistribution
                    data={
                      dashboard?.hostingAndCloudProviderDistribution?.data || []
                    }
                    handleListDataClick={handleListDataClick}
                  />
                }

              </div>
            </div>
            <div className="p-[24px] bg-[#19191954] rounded-[24px] border border-[#474747a6]">
              <h2 className="text-[24px] font-semibold text-[#fff]">
                Subdomain Categories
              </h2>
              <p className="text-[16px] font-normal text-[#A8A8A8] mt-2">
                Service types and exposure patterns
              </p>
              <ul className="mt-4 flex flex-col ">
                <SubdomainCategories
                  data={dashboard?.subdomainCategories?.data || []}
                  handleListDataClick={handleListDataClick}
                />

              </ul>
            </div>
          </div> */}
          <CloudProviderDistribution data={dashboard?.hostingAndCloudProviderDistribution?.data || []} handleListDataClick={handleListDataClick} />
          <SubdomainCategories data={dashboard?.subdomainCategories?.data || []} handleListDataClick={handleListDataClick} />
          {/* Website reputation (virustotal) data  */}

          {/* Host Infrastructure */}
          <HostGoegraphicDistribution
            data={dashboard?.geographicalDistribution?.data || []}
            userType={userType}
          />

          {/* Subdomains List */}
          <SubdomainsList
            data={dashboard?.subdomains || []}
            handleSelectDomain={handleSelectDomain}
          />
          <SecurityRecommendations userType={userType} />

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
                    {kpiData.title === "Total Subdomains" ? (
                      <>
                        <h2 className="mt-5">
                          Subdomains
                        </h2>
                        <Table
                          className="w-full dashboard-table"
                          containerClassName="max-h-[350px] overflow-y-auto "
                        >
                          <TableHeader>
                            <TableRow>
                              <TableHead className="w-[250px]">
                                Domain
                              </TableHead>
                              <TableHead className="w-[100px]">
                                IP Address
                              </TableHead>

                              <TableHead className="">Registrar</TableHead>
                              <TableHead className="w-[100px]">
                                DNS A Records
                              </TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {kpiData?.list?.map(
                              (item: any, index: number) => (
                                <TableRow
                                  className="cursor-pointer"
                                  key={index}
                                >
                                  <TableCell className="w-[250px]">
                                    <span
                                      className="flex items-center gap-2  "
                                    // onClick={() =>
                                    //   handleSelectDomainClick(item)
                                    // }
                                    >
                                      {item.domain}

                                      {/* <MdOutlineInfo className="text-[20px]  hover:text-[#77a9ff] cursor-pointer" /> */}
                                    </span>
                                  </TableCell>
                                  <TableCell className="w-[100px]">
                                    {item.ip || "---"}
                                  </TableCell>

                                  <TableCell className="">
                                    {item.registrar || "---"}
                                  </TableCell>
                                  <TableCell className="w-[100px]">
                                    {item.dns_a?.join(", ")}
                                  </TableCell>
                                </TableRow>
                              )
                            )}
                          </TableBody>
                        </Table>
                      </>
                    ) : kpiData.title === "Total Hosts Detected" ? (
                      <>
                        <h2 className="mt-5">Hosts</h2>
                        <Table
                          className="w-full dashboard-table"
                          containerClassName="max-h-[300px] overflow-y-auto "
                        >
                          <TableHeader>
                            <TableRow>
                              <TableHead className="w-[150px]">
                                IP Address
                              </TableHead>
                              <TableHead className="w-[150px]">
                                Ports
                              </TableHead>
                              <TableHead className="w-[120px]">
                                Country
                              </TableHead>
                              <TableHead className="w-[100px]">
                                City
                              </TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {kpiData.list.map((item: any, index: number) => (
                              <TableRow key={index}>
                                <TableCell className="w-[150px]">
                                  {item?.ip_str || "---"}
                                </TableCell>
                                <TableCell className="w-[150px]">
                                  {item?.ports || "---"}
                                </TableCell>
                                <TableCell className="w-[120px]">
                                  {item?.country_name || "---"}
                                </TableCell>
                                <TableCell className="w-[100px]">
                                  {item?.city || "---"}
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </>
                    ) : kpiData.title === "Total Services Discovered" ? (
                      <>
                        <h2 className="mt-5">
                          Services
                        </h2>
                        <Table
                          className="w-full dashboard-table"
                          containerClassName="max-h-[300px] overflow-y-auto "
                        >
                          <TableHeader>
                            <TableRow>
                              <TableHead className="w-[150px]">
                                IP Address
                              </TableHead>
                              <TableHead className="w-[100px]">
                                Port
                              </TableHead>
                              <TableHead className="w-[120px]">
                                Protocol
                              </TableHead>
                              <TableHead className="w-[150px]">
                                Network Operator
                              </TableHead>
                              <TableHead className="w-[100px]">ASN</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {kpiData.list.map((item: any, index: number) => (
                              <TableRow key={index}>
                                <TableCell className="w-[150px]">
                                  {item?.host_ip_str || "---"}
                                </TableCell>
                                <TableCell className="w-[150px]">
                                  {item?.svc_port || "---"}
                                </TableCell>
                                <TableCell className="w-[120px]">
                                  {item?.svc_transport || "---"}
                                </TableCell>
                                <TableCell className="w-[100px]">
                                  {item?.svc_isp || "---"}
                                </TableCell>
                                <TableCell className="w-[100px]">
                                  {item?.host_asn || "---"}
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </>
                    ) : kpiData.title === "SSL Certificates Found" ? (
                      <>
                        <h2 className="mt-5">
                          SSL Certificates
                        </h2>
                        <Table
                          className="w-full dashboard-table"
                          containerClassName="max-h-[300px] overflow-y-auto "
                        >
                          <TableHeader>
                            <TableRow>
                              <TableHead className="w-[150px]">
                                IP Address
                              </TableHead>
                              <TableHead className="w-[150px]">
                                Issuer
                              </TableHead>
                              <TableHead className="w-[150px]">
                                Subject
                              </TableHead>
                              <TableHead className="w-[100px]">
                                Status
                              </TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {kpiData.list.map((item: any, index: number) => (
                              <TableRow key={index}>
                                <TableCell className="w-[150px]">
                                  {item?.host_ip_str || "---"}
                                </TableCell>
                                <TableCell className="w-[150px]">
                                  {item?.ssl_issuer || "---"}
                                </TableCell>
                                <TableCell className="w-[150px]">
                                  {item?.ssl_subject || "---"}
                                </TableCell>
                                <TableCell className="w-[100px]">
                                  {item?.ssl_expired ? "Expired" : "Valid"}
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </>
                    ) : null}
                  </>
                ) : null}

                {/* <div className="p-2">
                  <h3 className="text-lg font-semibold mt-3">
                    Advisory Recommendations
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    Consider these actions based on the OSINT findings
                    for Spoofed Domains
                  </p>
                </div> */}
                <SecurityRecommendations view="kpi" kpiId={kpiData?.kpiId} />

                {/* <DialogFooter>
                  <DialogClose asChild>
                    <Button variant="outline">Cancel</Button>
                  </DialogClose>
                  <Button type="submit">Save changes</Button>
                </DialogFooter> */}
              </DialogContent>
            )}
          </Dialog>
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            {selectedDomain && (
              <DialogContent className="sm:max-w-[425px] custom-dialog">
                <DialogHeader>
                  <DialogTitle>
                    <span className="flex items-center gap-2 text-xl">
                      <CiGlobe className="text-[#77a9ff] " />
                      <Link
                        href={`${selectedDomain.domain
                          ? "https://" + selectedDomain.domain
                          : "https://www.google.com/search?q=" +
                          selectedDomain?.domain?.toLowerCase()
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
                    <ul className="list-disc list-inside text-[14px] text-[#A8A8A8]">
                      {selectedDomain?.risk_factors?.map((factor: any) => (
                        <li key={factor}>{factor}</li>
                      ))}
                    </ul>
                  </div>
                  {/* <Image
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
                  /> */}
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
          <Drawer open={listDataOpen} onOpenChange={setListDataOpen}>
            <DrawerContent className="max-h-[80vh] animate-in slide-in-from-right duration-300 custom-drawer">
              {listData?.title === "Hosting Providers" ? (
                <>
                  <DrawerHeader>
                    <DrawerTitle className="flex items-center justify-between">
                      {listData?.title === "Hosting Providers" ? (
                        <span>
                          Details of Hosting Providers:{" "}
                          {listData?.data?.[0]?.cloud_provider}
                        </span>
                      ) : null}
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setListDataOpen(false)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </DrawerTitle>
                  </DrawerHeader>

                  {listData?.data?.length > 0 && (
                    <div className="p-[24px] min-h-[40svh]">
                      <Table
                        className="w-full custom-table"
                        containerClassName="max-h-[300px] overflow-y-auto"
                      >
                        <TableHeader>
                          <TableRow>
                            <TableHead>Host IP</TableHead>
                            <TableHead>Cloud Region</TableHead>
                            <TableHead>Cloud Service</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {listData?.data?.map(
                            (account: any, index: number) => (
                              <TableRow key={index}>
                                <TableCell>{account["host_ip_str"]}</TableCell>
                                <TableCell>
                                  {account["cloud_region"] || "--"}
                                </TableCell>
                                <TableCell>
                                  {account["cloud_service"] || "--"}
                                </TableCell>
                              </TableRow>
                            )
                          )}
                        </TableBody>
                      </Table>
                    </div>
                  )}
                </>
              ) : listData?.title === "Subdomain Categories" ? (
                <>
                  <DrawerHeader>
                    <DrawerTitle className="flex items-center justify-between">
                      <span>
                        Details of Subdomain Category:{" "}
                        {listData?.data?.[0]?.category}
                      </span>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setListDataOpen(false)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </DrawerTitle>
                  </DrawerHeader>
                  <div className="p-[24px] min-h-[40svh]">
                    <Table
                      className="w-full custom-table"
                      containerClassName="max-h-[300px] overflow-y-auto"
                    >
                      <TableHeader>
                        <TableRow>
                          <TableHead>Subdomain</TableHead>
                          <TableHead>IP Address</TableHead>
                          <TableHead>Risk Score</TableHead>
                          <TableHead>Risk Level</TableHead>
                          <TableHead>Registrar</TableHead>
                          <TableHead>DNS A Records</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {listData?.data?.map((account: any, index: number) => (
                          <TableRow key={index}>
                            <TableCell>{account["domain"]}</TableCell>
                            <TableCell>{account["ip"] || "--"}</TableCell>
                            <TableCell>
                              {account["risk_score"] || "--"}
                            </TableCell>
                            <TableCell>
                              {account["risk_level"] || "--"}
                            </TableCell>
                            <TableCell>
                              {account["registrar"] || "--"}
                            </TableCell>
                            <TableCell>
                              {account["dns_a"]?.join(", ") || "--"}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </>
              ) : null}
            </DrawerContent>
          </Drawer>
        </>
      )}
    </div>
  );
};

export default InfrastructureMapping;
