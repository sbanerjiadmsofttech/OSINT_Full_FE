"use client";
import React, { useEffect, useState } from "react";
import { useDashboard } from "@/components/dashboard/DashboardProvider";
import { IoIosBulb } from "react-icons/io";
import { BsPersonFillExclamation } from "react-icons/bs";

import {
  ChevronLeft,
  CircleUserRound,
  CircleX,
  Clock,
  Download,
  Eye,
  Globe,
  IdCard,
  Loader2,
  Search,
  ShieldAlert,
  SquareAsterisk,
  X,
} from "lucide-react";
import { RiErrorWarningFill } from "react-icons/ri";
import { MdOutlineKey } from "react-icons/md";

import { Progress } from "@/components/ui/progress";
import {
  Table,
  TableCaption,
  TableHeader,
  TableBody,
  TableRow,
  TableCell,
  TableHead,
  TableFooter,
} from "@/components/ui/table";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { PDFDocument } from "pdf-lib";

import GeographicDistribution from "@/components/dashboard/usecases/credential-exposure/GeographicDistribution";
// import dashboardData from "./data.json";
import MittreAttack from "@/components/dashboard/usecases/credential-exposure/MittreAttack";
import ClassicLoader from "@/components/loader";
import { FaDownload } from "react-icons/fa";
import ExposedAccountsTable from "@/components/dashboard/usecases/credential-exposure/ExposedAccountsTable";
import BreachExposureTimeline from "@/components/dashboard/charts/BreachExposureTimeline";
import SecurityRecommendations from "@/components/dashboard/reusableComponents/SecurityRecommendations";
import { AnimatedCircularProgressBar } from "@/components/ui/animated-circular-progress-bar";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { PasswordStrengthAnalysisPieChart } from "../../charts/PasswordStrengthAnalysisPieChart";
import IdentityOverview from "./IdentityOverview";
import BreachDetailsModalContent from "./BreachDetailsModalContent";
import PasswordStrengthAnalysis from "./PasswordStrengthAnalysis";
import ExposedAccountsSection from "./ExposedAccountsSection";
import BreachSourceAnalysisSection from "./BreachSourceAnalysisSection";
import ExposureCategories from "./ExposureCategories";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import ShowPassword from "@/components/customComponents/ShowPassword";
import RiskIndicators from "./RiskIndicators";


const CredentialExposure = () => {
  const { sessionId, data, updateData } = useDashboard();
  const [dashboard, setDashboard] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [kpiSidePanel, setKpiSidePanel] = useState<any>(null);
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get("searchQuery");
  const inputType = searchParams.get("inputType") || "";
  const useCases = searchParams.get("useCases") || "";
  const router = useRouter();
  // const [drawerOpen, setDrawerOpen] = useState(false);
  // const [selectedRecommendation, setSelectedRecommendation] =
  //   useState<any>(null);
  const [listDataOpen, setListDataOpen] = useState(false);
  const [listData, setListData] = useState<any>(null);
  const [breachData, setBreachData] = useState<any>(null);
  const [breachDataOpen, setBreachDataOpen] = useState(false);
  const [userType, setUserType] = useState<number>(0);

  const [isDownloading, setIsDownloading] = useState(false);


  const handleKPIClick = (
    kpiTitle: string,
    sidepanel: any,
    kpiId: string,
    description: string
  ) => {
    sidepanel = sidepanel || {};
    sidepanel.title = kpiTitle;
    sidepanel.kpiId = kpiId;
    sidepanel.description = description;
    setKpiSidePanel(sidepanel);
    setSidebarOpen(true);
  };

  const handleBreachExposureTimelineClick = (data: any = {}) => {
    setListData(data);
    setListDataOpen(true);
  };

  const handleBreachSourcesAnalysisClick = (data: any = {}) => {
    setListData(data);
    setListDataOpen(true);
  };

  const handleBreachDataClick = (data: any = {}) => {
    setBreachData(data);
    setBreachDataOpen(true);
  };

  const downloadPDF = async () => {
    setIsDownloading(true);
    router.push(`/report?sessionId=${sessionId}&searchQuery=${searchQuery}&inputType=${inputType}&useCases=${useCases}`);
    // const res = await fetch("/api/generate-pdf-report", {
    //   method: "POST",
    //   headers: {
    //     "Content-Type": "application/json",
    //   },
    //   body: JSON.stringify({ sessionId, search: searchQuery }),
    // });
    // if (res.ok) {
    //   const data = await res.json();
    //   console.log(data);
    //   if (data.status && data.pdfBase64) {
    //     const pdfData = data.pdfBase64;
    //     // Step 1: Decode base64 to Uint8Array
    //     const byteArray = Uint8Array.from(atob(pdfData), (char) =>
    //       char.charCodeAt(0),
    //     );

    //     // Step 2: Load the PDF with pdf-lib
    //     const pdfDoc = await PDFDocument.load(byteArray);
    //     const totalPages = pdfDoc.getPageCount();

    //     // if (totalPages <= 1) {
    //     //   alert("PDF must have more than 1 page to remove the last one.");
    //     //   return;
    //     // }

    //     // Step 3: Create new PDF and copy all but the last page
    //     const newPdf = await PDFDocument.create();
    //     const pagesToKeep = await newPdf.copyPages(pdfDoc, [
    //       ...Array.from({ length: totalPages - 1 }, (_, i) => i),
    //     ]);
    //     pagesToKeep.forEach((page) => newPdf.addPage(page));

    //     // Step 4: Serialize to Uint8Array
    //     const modifiedPdfBytes = await newPdf.save();

    //     // Step 5: Create blob and trigger download
    //     const blob = new Blob([new Uint8Array(modifiedPdfBytes)], { type: "application/pdf" });
    //     const url = URL.createObjectURL(blob);

    //     const link = document.createElement("a");
    //     link.href = url;
    //     link.download =
    //       "report-" +
    //       searchQuery +
    //       "-" +
    //       new Date().toLocaleString("en-US", {
    //         year: "numeric",
    //         month: "short",
    //         day: "numeric",
    //         hour: "2-digit",
    //         minute: "2-digit",
    //         second: "2-digit",
    //       }) +
    //       ".pdf";
    //     link.click();

    //     URL.revokeObjectURL(url);
    //     setIsDownloading(false);
    //   } else {
    //     console.error("Failed to generate PDF");
    //     setIsDownloading(false);
    //   }
    // } else {
    //   console.error("Failed to generate PDF");
    //   setIsDownloading(false);
    // }
  };

  useEffect(() => {
    if (data?.credential_exposure && sessionId) {
      setDashboard(data?.credential_exposure);
      setUserType(data?.userType);
    }
  }, [data?.credential_exposure]);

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
          {inputType === "email" ? (
            <>
              <div className="flex items-center gap-4">test</div>
            </>
          ) : (
            <>
              <div className="flex items-center gap-4">
                <div className="flex-1">
                  <h1 className="usecase-heading flex justify-between items-center gap-2 ">
                    <span className="">Credential Exposure & Identity Leaks</span>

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

                  <p className="usecase-description flex items-center gap-2 ">
                    Identify and mitigate risks related to leaked credentials
                    and exposed user accounts.
                    <button
                      disabled={userType === 0}
                      className="text-[10px] bg-[--theme-color] text-white  rounded-full flex items-center gap-1 p-1 pr-2"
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
              <div className="grid grid-cols-1 lg:grid-cols-2  gap-4 mt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {dashboard?.kpiCards.map((kpi: any, kpiIndex: number) => (
                    <div className="kpi-card" key={kpiIndex}>
                      <h5 className="value flex items-start justify-between gap-3">
                        {kpi.value}
                        {kpi.title === "Total Exposures" ? (
                          <span className="symbol">
                            <CircleUserRound strokeWidth={1.5} absoluteStrokeWidth={true} size={32} className="text-[--theme-text]" />
                          </span>
                        ) : kpi.title === "Critical Risk" ? (
                          <span className="symbol ">
                            <SquareAsterisk strokeWidth={1.5} absoluteStrokeWidth={true} size={32} className="text-[--theme-text]" />
                          </span>
                        ) : kpi.title === "Password Exposures" ? (
                          <span className="symbol ">
                            <ShieldAlert strokeWidth={1.5} absoluteStrokeWidth={true} size={32} className="text-[--theme-text]" />
                          </span>
                        ) : kpi.title === "Breached Accounts" ? (
                          <span className="symbol "><IdCard strokeWidth={1.5} absoluteStrokeWidth={true} size={32} className="text-[--theme-text]" /></span>
                        ) : (
                          <span className="symbol">Total Exposures</span>
                        )}
                      </h5>
                      <p className="title flex justify-between items-center gap-2">
                        {kpi.title}
                        {
                          userType === 0 ? (null) : (<button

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
                          </button>)
                        }

                      </p>
                      {/* <p className="description h-full">{kpi.description}</p> */}
                    </div>
                  ))}
                </div>

                <BreachExposureTimeline
                  data={dashboard?.breachTimeline?.data}
                  onValueClick={handleBreachExposureTimelineClick}
                  userType={userType}
                />
              </div>
              {/* Sections start */}
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-5 gap-4 mt-10">
                <PasswordStrengthAnalysis
                  data={
                    dashboard?.overview?.passwordSecurityAnalysis?.categories ||
                    []
                  }
                />
                <ExposureCategories
                  data={dashboard?.exposureCategories?.data || []}
                />
                {/* <div className="p-[24px] bg-[#19191954] rounded-[24px] border border-[#474747a6]">
                  <h2 className="text-[24px] font-semibold text-[#fff]">
                    Breach Sources by Recency and Impact
                  </h2>
                  <p className="text-[16px] font-normal text-[#A8A8A8] mt-2">
                    Sources sorted by recency and impact
                  </p>
                  <div className="max-h-[300px] overflow-y-auto pr-3">
                    {dashboard?.overview?.breachSourcesByCriticality?.data?.map(
                      (source: any, index: number) => (
                        <div
                          className="w-full flex flex-col gap-2 mt-4 "
                          key={index}
                        >
                          <p className="flex items-center gap-3 mb-1">
                            <span
                              className={`text-[#fff] text-[16px] font-normal ${
                                source["Breach Name"] === "MASKED_DATA"
                                  ? "blur-sm"
                                  : ""
                              }`}
                            >
                              {source["Breach Name"] || "Unknown"}
                            </span>
                            {source.Recent &&
                              source["Breach Name"] !== "MASKED_DATA" && (
                                <span className="text-[#FFFFFF] text-[14px] font-medium bg-gradient-to-r from-[#ffffff33] to-[#ffffff05] rounded-full px-3 py-1 border border-[#FFFFFF80]">
                                  Recent
                                </span>
                              )}

                            <span
                              className={`text-[#FFFFFF] text-[14px] font-medium ml-auto ${
                                source["Breach Name"] === "MASKED_DATA"
                                  ? "blur-sm"
                                  : ""
                              }`}
                            >
                              {source["Count"] || 0}
                            </span>
                          </p>
                          <Progress
                            color="#fff"
                            gradient="linear-gradient(to right, #FFFFFF, #B2AEAE,#898383)"
                            value={source["Count"] || 0}
                            className="h-[8px] w-full bg-[#5c65754b]"
                          />
                        </div>
                      )
                    )}
                  </div>
                </div> */}
              </div>

              <IdentityOverview
                onBreachDataClick={handleBreachDataClick}
                sessionId={sessionId}
                apolloData={dashboard?.apolloResponse}
                userType={userType}
              />
              {/* Detailed Accounts Section start */}
              <ExposedAccountsSection
                data={dashboard?.detailedAccounts?.exposedAccounts?.data || []}
              />
              {/* Breach Sources Analysis Section start */}
              <BreachSourceAnalysisSection
                data={
                  dashboard?.breachSourcesAnalysis?.breachSourcesAnalysis?.data
                }
                handleBreachSourcesAnalysisClick={
                  handleBreachSourcesAnalysisClick
                }
              />
              {/* Geographic Distribution Section */}
              <GeographicDistribution
                geographicData={dashboard?.geographicDistribution?.data || []}
              />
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
                  {dashboard?.overview?.criticalFindings?.attentionRequired?.map(
                    (item: any, index: number) => (
                      <div
                        key={index}
                        className="flex flex-col  items-center justify-center p-[24px] bg-[#14171bc0] border border-[#2145bba6] rounded-[24px]"
                      >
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
                    )
                  )}
                </div>
              </div> */}
              {/* Risk Indicators Section */}
              {/* <>
                <h2 className="dashboard-section-title mt-5">
                  Risk Indicators
                </h2>
                <p className="dashboard-section-description mb-2">
                  Potential indicators of ongoing threats
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5">
                  {dashboard?.overview?.criticalFindings?.riskIndicators?.map(
                    (indicator: any, index: number) => (
                      <div
                        key={index}
                        className="p-[24px] bg-[var(--theme-card-bg)] border border-[var(--table-border)] rounded-[12px] flex items-center gap-4"
                      >
                        <p className="text-[--table-header-text] text-[48px] font-medium w-12">
                          {indicator?.value}
                        </p>
                        <div className="flex-1">
                          <p className="text-[--table-header-text] text-[16px] font-semibold mb-2">
                            {indicator?.title || "Unknown"}
                          </p>
                          <p className="text-[--table-body-text] text-[14px] font-normal">
                            {indicator?.description || "Unknown"}
                          </p>
                        </div>
                      </div>
                    )
                  )}
                </div>
              </> */}
              <RiskIndicators data={dashboard?.riskIndicators || []} />
              {/* Mitre Attack Section */}

              <MittreAttack
                mitreAttackData={dashboard.mitreAttackNew}
                userType={userType}
              />
              {/* Recommendations Section */}
              <SecurityRecommendations userType={userType} />
            </>
          )}

          <Drawer open={listDataOpen} onOpenChange={setListDataOpen} >
            <DrawerContent className="max-h-[80vh] animate-in slide-in-from-right duration-300 custom-drawer" >
              <DrawerHeader>
                <DrawerTitle className="flex items-start justify-between text-2xl font-normal">
                  {listData?.source ? (
                    <span>
                      Details of Breach Exposures for Source: {listData?.source}
                    </span>
                  ) : listData?.year ? (
                    <span>
                      Details of Breach Exposures in Year: {listData?.year}
                    </span>
                  ) : null}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setListDataOpen(false)}
                  >
                    <CircleX className="h-4 w-4" />
                  </Button>
                </DrawerTitle>
              </DrawerHeader>

              <div className="px-[24px] mt-4 flex items-center justify-between gap-2">
                <div className="relative w-[400px] flex items-center gap-2">
                  <input
                    type="text"
                    placeholder="Search"
                    className="w-full bg-[var(--theme-card-bg)] border border-[--table-border] rounded-sm p-1.5 px-4 pl-10 text-[14px] font-normal text-[var(--table-header-text)] placeholder:text-[--theme-text-secondary]"
                  />
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[--theme-text-secondary] h-4 w-4" />
                </div>
                <Select>
                  <SelectTrigger className="w-[200px] bg-[var(--table-header-bg)] text-[--theme-text] ">
                    <SelectValue placeholder="Select Column" className="text-[--theme-text-secondary]" />
                  </SelectTrigger>
                  <SelectContent className="bg-[var(--table-body-bg)] text-[--theme-text-secondary] border-[--table-border]">
                    <SelectItem value="email" className="hover:bg-[--theme-card-bg] text-[--theme-text]">
                      Email
                    </SelectItem>
                    <SelectItem value="password" className="hover:bg-[--theme-card-bg] text-[--theme-text]">Password</SelectItem>
                    <SelectItem value="breachDate" className="hover:bg-[--theme-card-bg] text-[--theme-text]">Breach Date</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {listData?.accounts && (
                <div className="p-[24px] min-h-[40svh]">
                  {listData?.source ? (
                    <Table
                      className="w-full dashboard-table"
                      containerClassName="max-h-[300px] overflow-y-auto"
                    >
                      <TableHeader>
                        <TableRow>
                          <TableHead>Email</TableHead>
                          <TableHead>Password</TableHead>
                          <TableHead>Breach Date</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {listData?.accounts?.map(
                          (account: any, index: number) => (
                            <TableRow key={index}>
                              <TableCell>{account["email"]}</TableCell>
                              <TableCell>
                                {account["password"] ? <ShowPassword password={account["password"]} /> : "Unknown"}
                              </TableCell>
                              <TableCell>{account["breachDate"]}</TableCell>
                            </TableRow>
                          )
                        )}
                      </TableBody>
                    </Table>
                  ) : (
                    <Table
                      className="w-full dashboard-table"
                      containerClassName="max-h-[300px] overflow-y-auto"
                    >
                      <TableHeader>
                        <TableRow>
                          <TableHead>Email</TableHead>
                          <TableHead>Password</TableHead>
                          <TableHead>Breach Date</TableHead>
                          <TableHead>Breach Name</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {listData?.accounts?.map(
                          (account: any, index: number) => (
                            <TableRow key={index}>
                              <TableCell>{account["email"]}</TableCell>
                              <TableCell>
                                {account["password"] ? <ShowPassword password={account["password"]} /> : "Unknown"}
                              </TableCell>
                              <TableCell>{account["breachDate"]}</TableCell>
                              <TableCell>{account["breachName"]}</TableCell>
                            </TableRow>
                          )
                        )}
                      </TableBody>
                    </Table>
                  )}
                </div>
              )}
            </DrawerContent>
          </Drawer>
          <Dialog open={sidebarOpen} onOpenChange={setSidebarOpen}>
            {kpiSidePanel && (
              <DialogContent className="sm:max-w-[425px] custom-dialog no-visible-scrollbar">
                <div className="grid grid-cols-2 gap-4 mr-5">
                  <DialogHeader>
                    <DialogTitle className="text-3xl font-medium pt-1 text-[var(--theme-text)]">
                      {kpiSidePanel.total}
                    </DialogTitle>
                    <DialogDescription className="text-sm text-[var(--theme-text)]">
                      {kpiSidePanel.description}
                    </DialogDescription>
                  </DialogHeader>
                  <div className="grid grid-cols-3 gap-2">
                    {kpiSidePanel.list.map((item: any, index: number) => (
                      <div
                        className="  border border-gray-400/10 rounded-lg p-2 flex flex-col gap-1"
                        key={index}
                      >
                        <p className="text-2xl text-[var(--theme-text)]">
                          {item.value}
                        </p>
                        <p className="text-[12px] text-[var(--theme-text-secondary)] mb-1">
                          {item.category}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
                <ExposedAccountsTable
                  data={dashboard?.detailedAccounts?.exposedAccounts?.data}
                  filter={kpiSidePanel.title}
                  onBreachDataClick={handleBreachDataClick}
                  sessionId={sessionId || ""}
                  apolloData={dashboard?.apolloResponse}
                  userType={userType}
                />

                {/* <div className="p-2">
                  <h3 className="text-lg font-semibold mt-3">
                    Advisory Recommendations
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    Consider these actions based on the OSINT findings for Total
                    Exposures
                  </p>
                </div> */}
                <SecurityRecommendations
                  view="kpi"
                  kpiId={kpiSidePanel.kpiId}
                />
              </DialogContent>
            )}
          </Dialog>
        </>
      )}
    </div>
  );
};

export default CredentialExposure;
