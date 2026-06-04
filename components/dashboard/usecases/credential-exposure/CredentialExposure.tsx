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

  // const downloadPDF = async () => {
  //   setIsDownloading(true);
  //   try {
  //     const res = await fetch("/api/generateDashboardPdf", {
  //       method: "POST",
  //       headers: {
  //         "Content-Type": "application/json",
  //       },
  //       body: JSON.stringify({ sessionId, usecases: ["credential_exposure"] }),
  //     });

  //     if (res.ok) {
  //       const data = await res.json();
  //       if (data.status && data.pdfBase64) {
  //         // Decode base64 to Uint8Array
  //         const pdfData = data.pdfBase64;
  //         const byteArray = Uint8Array.from(atob(pdfData), (char) =>
  //           char.charCodeAt(0)
  //         );

  //         // Simply create the Blob and download, skipping pdf-lib because the pdf could be encrypted.
  //         const blob = new Blob([byteArray], { type: "application/pdf" });
  //         const url = URL.createObjectURL(blob);
  //         const link = document.createElement("a");
  //         link.href = url;
  //         link.download =
  //           "report-" +
  //           searchQuery +
  //           "-" +
  //           new Date().toLocaleString("en-US", {
  //             year: "numeric",
  //             month: "short",
  //             day: "numeric",
  //             hour: "2-digit",
  //             minute: "2-digit",
  //             second: "2-digit",
  //           }) +
  //           ".pdf";
  //         document.body.appendChild(link);
  //         link.click();
  //         document.body.removeChild(link);
  //         URL.revokeObjectURL(url);
  //       } else {
  //         console.error("Failed to generate PDF");
  //       }
  //     } else {
  //       console.error("Failed to generate PDF");
  //     }
  //   } catch (e) {
  //     console.error("Error while downloading PDF", e);
  //   }
  //   setIsDownloading(false);
  // };


  const reportPdfDateLabel = () =>
    new Date().toLocaleString("en-GB", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

  const downloadReportPdfFromApi = async (
    extraBody: Record<string, unknown> = {},
  ) => {
    setIsDownloading(true);
    try {
      const res = await fetch("/api/generate-pdf-report", {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          sessionId,
          searchQuery,
          inputType,
          date: reportPdfDateLabel(),
          usecases: ["credential_exposure"],
          ...extraBody,
        }),
      });

      const contentType = res.headers.get("content-type") ?? "";
      if (!res.ok) {
        let message = "Failed to generate PDF";
        try {
          const errData = await res.json();
          message = errData?.error || message;
        } catch {
          // keep fallback message
        }
        throw new Error(message);
      }

      if (!contentType.includes("application/pdf")) {
        let message = "Server did not return a PDF file";
        try {
          const errData = await res.json();
          message = errData?.error || message;
        } catch {
          // keep fallback message
        }
        throw new Error(message);
      }

      const blob = await res.blob();
      if (!blob || blob.size === 0) {
        throw new Error("Received empty PDF response");
      }

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      const safeQuery = String(searchQuery || "report")
        .replace(/[^\w.-]+/g, "-")
        .replace(/-+/g, "-");
      const prefix = extraBody.isWeekly ? "weekly-report" : "report";
      link.href = url;
      link.download = `${prefix}-${safeQuery}-${new Date()
        .toISOString()
        .replace(/[:.]/g, "-")}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (e) {
      console.error("Error while downloading PDF", e);
    } finally {
      setIsDownloading(false);
    }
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
                      className={`text-[10px] bg-[--theme-color] text-white  rounded-full flex items-center gap-1 p-1 pr-2 ${userType === 0 ? "opacity-50 cursor-not-allowed" : ""}`}
                      title={
                        userType === 0
                          ? "Download report is available for premium users only"
                          : ""
                      }
                      onClick={() => downloadReportPdfFromApi()}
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
              </div>
              <IdentityOverview
                onBreachDataClick={handleBreachDataClick}
                sessionId={sessionId}
                apolloData={dashboard?.apolloResponse}
                userType={userType}
              />
              <ExposedAccountsSection
                data={dashboard?.detailedAccounts?.exposedAccounts?.data || []}
              />
              <BreachSourceAnalysisSection
                data={
                  dashboard?.breachSourcesAnalysis?.breachSourcesAnalysis?.data
                }
                handleBreachSourcesAnalysisClick={
                  handleBreachSourcesAnalysisClick
                }
              />
              <GeographicDistribution
                geographicData={dashboard?.geographicDistribution?.data || []}
              />

              <RiskIndicators data={dashboard?.riskIndicators || []} />

              <MittreAttack
                mitreAttackData={dashboard.mitreAttackNew}
                userType={userType}
              />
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
