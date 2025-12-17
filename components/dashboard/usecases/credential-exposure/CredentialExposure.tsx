"use client";
import React, { useEffect, useState } from "react";
import { useDashboard } from "@/components/dashboard/DashboardProvider";
import { IoIosBulb } from "react-icons/io";
import { BsPersonFillExclamation } from "react-icons/bs";

import { ChevronLeft, Clock, Loader2, X } from "lucide-react";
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

import GeographicDistribution from "@/components/dashboard/usecases/credential-exposure/GeographicDistribution";
// import dashboardData from "./data.json";
import MittreAttack from "@/components/dashboard/usecases/credential-exposure/MittreAttack";
import ClassicLoader from "@/components/loader";
import { FaDownload } from "react-icons/fa";
import ExposedAccountsTable from "@/components/dashboard/tables/ExposedAccountsTable";
import BreachExposureTimeline from "@/components/dashboard/charts/BreachExposureTimeline";
import SecurityRecommendations from "@/components/dashboard/reusableComponents/SecurityRecommendations";
import { AnimatedCircularProgressBar } from "@/components/ui/animated-circular-progress-bar";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { PasswordStrengthAnalysisPieChart } from "../../charts/PasswordStrengthAnalysisPieChart";
import IdentityOverview from "./IdentityOverview";
import BreachDetailsModalContent from "./BreachDetailsModalContent";

const CredentialExposure = () => {
  const { sessionId, data, updateData } = useDashboard();
  const [dashboard, setDashboard] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [kpiSidePanel, setKpiSidePanel] = useState<any>(null);
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get("searchQuery");
  // const [drawerOpen, setDrawerOpen] = useState(false);
  // const [selectedRecommendation, setSelectedRecommendation] =
  //   useState<any>(null);
  const [listDataOpen, setListDataOpen] = useState(false);
  const [listData, setListData] = useState<any>(null);
  const [breachData, setBreachData] = useState<any>(null);
  const [breachDataOpen, setBreachDataOpen] = useState(false);
  const [userType, setUserType] = useState<number>(0);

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

  const handleRecommendationClick = (recommendation: any) => {
    // setSelectedRecommendation(recommendation);
    // setDrawerOpen(true);
  };

  const toggleBreachResolved = async (breach: any) => {
    // console.log("sessionId", sessionId);
    // console.log("breach", breach);
    const options = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ sessionId, breach }),
    };
    const response = await fetch("/api/toggleBreachResolved", options);
    const data = await response.json();
  };

  useEffect(() => {
    if (data?.credential_exposure && sessionId) {
      // console.log(credentialExposureData);
      setDashboard(data?.credential_exposure);
      // setDashboard(credentialExposureData?.data);
      setUserType(data?.userType);
    }
  }, [data?.credential_exposure]);

  useEffect(() => {
    if (dashboard) {
      setLoading(false);
    }
  }, [dashboard]);

  // console.log("userType", userType);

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
              gaugePrimaryColor="#77a9ff33"
              gaugeSecondaryColor="#77a9ff"
              className="w-[80px] h-[80px]"
              severity={dashboard?.riskScore?.severity}
            />
            <div className="flex-1">
              <h1 className="usecase-heading flex justify-between items-center gap-2 ">
                <span>Credential Exposure & Identity Leaks</span>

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
                Identify and mitigate risks related to leaked credentials and
                exposed user accounts.
              </p>
            </div>
          </div>

          {/* kpi cards  */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mt-10">
            {dashboard?.kpiCards.map((kpi: any, kpiIndex: number) => (
              <div className="kpi-card" key={kpiIndex}>
                {kpi.title === "Total Exposures" ? (
                  <div className="symbol bg-[#77a9ff1a]">
                    <IoIosBulb size={24} className="text-[#77a9ff]" />
                  </div>
                ) : kpi.title === "Critical Risk" ? (
                  <div className="symbol bg-[#ff00001a]">
                    <RiErrorWarningFill size={24} className="text-[#ff0000]" />
                  </div>
                ) : kpi.title === "Password Exposures" ? (
                  <div className="symbol bg-[#ffa5001a]">
                    <MdOutlineKey size={24} className="text-[#ffa500]" />
                  </div>
                ) : kpi.title === "Breached Accounts" ? (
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
                <p className="title">{kpi.title}</p>
                <p className="description h-full">{kpi.description}</p>
                <button
                  disabled={userType === 0}
                  className="text-[#77a9ff] text-[14px] font-medium cursor-pointer mt-2 hover:underline text-left disabled:opacity-50 disabled:cursor-not-allowed disabled:text-[#878f9c]"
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
                  Show more details
                </button>
                {/* <div className="flex items-center gap-2 tags mt-2">
                  {kpi.tags.map((tag: any, tagIndex: number) => (
                    <span
                      className="p-1 px-3 bg-[#77a9ff1a] border border-[#77a9ff] rounded-full"
                      key={tagIndex}
                    >
                      {tag}
                    </span>
                  ))}
                </div> */}
              </div>
            ))}
          </div>
          {/* Sections start */}
          <BreachExposureTimeline
            data={dashboard?.breachTimeline?.data}
            onValueClick={handleBreachExposureTimelineClick}
            userType={userType}
          />
          {/* Overview Section start */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-10">
            <div className="p-[24px] bg-[#19191954] rounded-[24px] border border-[#474747a6]">
              <h2 className="text-[24px] font-semibold text-[#fff]">
                Breach Sources by Criticality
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
                        // value={
                        //   (source?.Value /
                        //     (dashboard.overview.breachSourcesByCriticality.data.filter(
                        //       (item: any) => !item.Recent
                        //     )[0]?.Value >
                        //     dashboard.overview.breachSourcesByCriticality.data.filter(
                        //       (item: any) => item.Recent
                        //     )[0]?.Value
                        //       ? dashboard.overview.breachSourcesByCriticality.data.filter(
                        //           (item: any) => !item.Recent
                        //         )[0]?.Value
                        //       : dashboard.overview.breachSourcesByCriticality.data.filter(
                        //           (item: any) => item.Recent
                        //         )[0]?.Value)) *
                        //   100
                        // }
                        color="#fff"
                        gradient="linear-gradient(to right, #FFFFFF, #B2AEAE,#898383)"
                        value={source["Count"] || 0}
                        className="h-[8px] w-full bg-[#5c65754b]"
                      />
                    </div>
                  )
                )}
              </div>
            </div>
            <div className="p-[24px] bg-[#19191954] rounded-[24px] border border-[#474747a6]">
              <h2 className="text-[24px] font-semibold text-[#fff]">
                Breached Password Strength Analysis
              </h2>
              <p className="text-[16px] font-normal text-[#A8A8A8] mt-2">
                Analyzing credentials for potential vulnerabilities
              </p>
              {/* <div className="grid grid-cols-3 gap-4 mt-20">
                <div className="flex flex-col gap-1 items-center justify-center">
                  <div className="rounded-full bg-[#FF00001A] border border-[#ff6363] w-[60px] h-[60px] flex items-center justify-center">
                    {dashboard?.overview?.passwordSecurityAnalysis
                      ?.categories[0]?.value || 0}
                  </div>
                  <p className="text-[16px] font-normal text-[#fff] mt-2">
                    {dashboard?.overview?.passwordSecurityAnalysis
                      ?.categories[0]?.severity || "Unknown"}
                  </p>
                  <p className="text-[16px] font-normal text-[#A8A8A8]">
                    {dashboard?.overview?.passwordSecurityAnalysis
                      ?.categories[0]?.title || "Unknown"}
                  </p>
                </div>
                <div className="flex flex-col gap-1 items-center justify-center">
                  <div className="rounded-full bg-[#ffa6001a] border border-[#ffc863c7] w-[60px] h-[60px] flex items-center justify-center">
                    {dashboard?.overview?.passwordSecurityAnalysis
                      ?.categories[1]?.value || 0}
                  </div>
                  <p className="text-[16px] font-normal text-[#fff] mt-2">
                    {dashboard?.overview?.passwordSecurityAnalysis
                      ?.categories[1]?.severity || "Unknown"}
                  </p>
                  <p className="text-[16px] font-normal text-[#A8A8A8]">
                    {dashboard?.overview?.passwordSecurityAnalysis
                      ?.categories[1]?.title || "Unknown"}
                  </p>
                </div>
                <div className="flex flex-col gap-1 items-center justify-center">
                  <div className="rounded-full bg-[#0066ff1a] border border-[#6e77f7] w-[60px] h-[60px] flex items-center justify-center">
                    {dashboard?.overview?.passwordSecurityAnalysis
                      ?.categories[2]?.value || 0}
                  </div>
                  <p className="text-[16px] font-normal text-[#fff] mt-2">
                    {dashboard?.overview?.passwordSecurityAnalysis
                      ?.categories[2]?.severity || "Unknown"}
                  </p>
                  <p className="text-[16px] font-normal text-[#A8A8A8]">
                    {dashboard?.overview?.passwordSecurityAnalysis
                      ?.categories[2]?.title || "Unknown"}
                  </p>
                </div>
              </div> */}
              <PasswordStrengthAnalysisPieChart
                data={dashboard?.overview?.passwordSecurityAnalysis?.categories}
              />
            </div>
          </div>
          {/* <IdentityOverview
            apolloData={dashboard?.apolloResponse}
            userType={userType}
          /> */}
          <IdentityOverview
            onBreachDataClick={handleBreachDataClick}
            sessionId={sessionId}
            apolloData={dashboard?.apolloResponse}
            userType={userType}
          />

          {/* Detailed Accounts Section start */}
          <div className="p-[24px]">
            <h2 className="text-[24px] font-semibold text-[#fff]">
              Exposed Accounts
            </h2>
            <p className="text-[16px] font-normal text-[#A8A8A8] mt-2">
              Detailed view of exposed accounts
            </p>
            <Table
              className="w-full custom-table"
              containerClassName="max-h-[400px] overflow-y-auto mt-3"
            >
              {/* <TableCaption>A list of your recent scans.</TableCaption> */}
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[130px]">Email</TableHead>
                  <TableHead className="w-[150px]">Password</TableHead>
                  <TableHead className="w-[200px]">Source</TableHead>
                  <TableHead className="w-[150px] ">Date</TableHead>
                  {/* <TableHead className="">Address</TableHead> */}
                  <TableHead className="w-[100px] text-right">
                    Criticality
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody className="max-h-[400px] overflow-y-auto">
                {dashboard?.detailedAccounts?.exposedAccounts?.data?.map(
                  (account: any, index: number) => (
                    <TableRow
                      key={index}
                      className={
                        account["Breach Name"] === "MASKED_DATA" ? "masked" : ""
                      }
                    >
                      <TableCell>{account["Email"] || "Unknown"}</TableCell>
                      <TableCell>{account["Password"] || "Unknown"}</TableCell>
                      <TableCell>
                        {account["Breach Name"] || "Unknown"}
                      </TableCell>
                      <TableCell>
                        {account["Breachdate"] || "Unknown"}
                      </TableCell>
                      {/* <TableCell>{account["Address"] || "Unknown"}</TableCell> */}
                      <TableCell className="text-right">
                        {account["Criticality"] || "Unknown"}
                      </TableCell>
                    </TableRow>
                  )
                )}
              </TableBody>
            </Table>
          </div>
          {/* Breach Sources Analysis Section start */}
          <div className="p-[24px]">
            <h2 className="text-[24px] font-semibold text-[#fff]">
              Breach Sources Analysis
            </h2>
            <p className="text-[16px] font-normal text-[#A8A8A8] mt-2">
              Click on a source to view detailed account information
            </p>
            <Table
              className="w-full custom-table"
              containerClassName="max-h-[400px] overflow-y-auto mt-3"
            >
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[200px]">Source</TableHead>
                  <TableHead className="w-[120px]">Account Count</TableHead>
                  <TableHead className="w-[100px]">Year</TableHead>
                  <TableHead className="w-[120px] text-right">
                    Risk Level
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody className="">
                {dashboard?.breachSourcesAnalysis?.breachSourcesAnalysis?.data?.map(
                  (source: any, index: number) => (
                    <TableRow
                      key={index}
                      className={
                        source.source === "MASKED_DATA" ? "masked" : ""
                      }
                    >
                      <TableCell>
                        <span
                          className="text-[#97BBF8] cursor-pointer"
                          onClick={() =>
                            handleBreachSourcesAnalysisClick({
                              source: source.source,
                              accounts: source.accounts,
                            })
                          }
                        >
                          {source.source}
                        </span>
                      </TableCell>
                      <TableCell>{source?.accountCount || 0}</TableCell>
                      <TableCell>{source?.year || "Unknown"}</TableCell>
                      <TableCell className="text-right">
                        <span className="bg-[#FF2B55]/10 text-[#FF2B55] rounded-full px-4 py-2 text-[12px] font-medium border border-[#e04a68]">
                          {source?.riskLevel || "Unknown"}
                        </span>
                      </TableCell>
                    </TableRow>
                  )
                )}
              </TableBody>
            </Table>
          </div>

          {/* Geographic Distribution Section */}
          <GeographicDistribution
            geographicData={dashboard?.geographicDistribution?.data || []}
          />
          {/* Critical Findings Section */}
          <div className="p-[24px]">
            <h2 className="text-[24px] font-semibold text-[#fff]">
              Critical Findings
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
          </div>
          {/* Risk Indicators Section */}
          <div className="p-[24px]">
            <h2 className="text-[24px] font-semibold text-[#fff]">
              Risk Indicators
            </h2>
            <p className="text-[16px] font-normal text-[#A8A8A8] mt-2">
              Potential indicators of ongoing threats
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5">
              {dashboard?.overview?.criticalFindings?.riskIndicators?.map(
                (indicator: any, index: number) => (
                  <div
                    key={index}
                    className="p-[24px] bg-[#191919] border border-[#bb732194] rounded-[24px]"
                  >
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

          {/* Mitre Att&ck Section */}
          <div className="mt-10"></div>
          <MittreAttack
            mitreAttackData={dashboard.mitreAttack}
            userType={userType}
          />
          {/* Recommendations Section */}
          {/* <div className="mt-10"></div> */}
          <SecurityRecommendations userType={userType} />

          {/* <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
            <SheetContent className="w-[400px] sm:w-[540px] overflow-y-auto custom-sheet">
              <SheetHeader>
                <SheetTitle className="flex items-center justify-between">
                  <span>{kpiSidePanel?.title} - Detailed Analysis</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setSidebarOpen(false)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </SheetTitle>
              </SheetHeader>

              {kpiSidePanel && (
                <div className="mt-6 space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">
                        OSINT Data Overview
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div>
                        <div className="text-3xl font-bold mb-2">
                          {kpiSidePanel.total}
                        </div>
                        <p className="text-sm text-muted-foreground">
                          Total unique credential exposures detected
                        </p>
                        {kpiSidePanel.list.length > 0 ? (
                          <div className="mt-4 grid grid-cols-2 gap-4">
                            {kpiSidePanel.list.map((item: any, index: any) => (
                              <div
                                className="p-3 bg-muted/50 rounded-lg"
                                key={index}
                              >
                                <p className="text-sm font-medium">
                                  {item.title}
                                </p>
                                <p className="text-lg font-bold">
                                  {item.value}
                                </p>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="mt-4 p-3 bg-red-50 rounded-lg border border-red-200">
                            <p className="text-sm font-medium text-red-800">
                              {kpiSidePanel.riskText.title}
                            </p>
                            <p className="text-xs text-red-600">
                              {kpiSidePanel.riskText.description}
                            </p>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>

                  {kpiSidePanel && (
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">
                          Advisory Recommendations
                        </CardTitle>
                        <p className="text-sm text-muted-foreground">
                          Consider these actions based on the OSINT findings for{" "}
                          {kpiSidePanel.title}
                        </p>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-6">
                          <div>
                            <h4 className="font-semibold text-red-600 mb-3 flex items-center gap-2">
                              <AlertCircle className="h-4 w-4" />
                              Considerations
                            </h4>
                            <div className="space-y-3">
                              {kpiSidePanel?.recommendations?.considerations?.map(
                                (consideration: any, index: number) => (
                                  <div
                                    key={index}
                                    className="p-3 bg-red-50 rounded-lg border-l-4 border-l-red-500"
                                  >
                                    <div className="flex items-start justify-between mb-2">
                                      <h5 className="font-medium text-red-800 text-sm">
                                        {consideration.title}
                                      </h5>
                                      <div className="flex gap-1">
                                        <Button
                                          variant="ghost"
                                          size="sm"
                                          onClick={() =>
                                            handleRecommendationClick(
                                              consideration
                                            )
                                          }
                                          className="h-6 w-6 p-0"
                                        >
                                          <ChevronLeft className="h-3 w-3" />
                                        </Button>
                                        <Badge
                                          variant="outline"
                                          className="text-xs"
                                        >
                                          {consideration.priority}
                                        </Badge>
                                      </div>
                                    </div>
                                    <p className="text-sm text-red-700">
                                      {consideration.description}
                                    </p>
                                  </div>
                                )
                              )}
                            </div>
                          </div>

                          <div>
                            <h4 className="font-semibold text-blue-600 mb-3 flex items-center gap-2">
                              <Clock className="h-4 w-4" />
                              Strategic Initiatives
                            </h4>
                            <div className="space-y-3">
                              {kpiSidePanel?.recommendations?.strategicInitiatives?.map(
                                (strInt: any, index: number) => (
                                  <div
                                    key={index}
                                    className="p-3 bg-blue-50 rounded-lg border-l-4 border-l-blue-500"
                                  >
                                    <div className="flex items-start justify-between mb-2">
                                      <h5 className="font-medium text-blue-800 text-sm">
                                        {strInt.title}
                                      </h5>
                                      <div className="flex gap-1">
                                        <Button
                                          variant="ghost"
                                          size="sm"
                                          onClick={() =>
                                            handleRecommendationClick(strInt)
                                          }
                                          className="h-6 w-6 p-0"
                                        >
                                          <ChevronLeft className="h-3 w-3" />
                                        </Button>
                                      </div>
                                    </div>
                                    <p className="text-sm text-blue-700">
                                      {strInt.description}
                                    </p>
                                  </div>
                                )
                              )}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </div>
              )}
            </SheetContent>
          </Sheet> */}
          {/* <Drawer open={drawerOpen} onOpenChange={setDrawerOpen}>
            <DrawerContent className="max-h-[80vh] animate-in slide-in-from-right duration-300">
              <DrawerHeader>
                <DrawerTitle className="flex items-center justify-between">
                  <span>Implementation Details</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setDrawerOpen(false)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </DrawerTitle>
              </DrawerHeader>

              {selectedRecommendation && (
                <div className="p-6 space-y-6 overflow-y-auto">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">
                        {selectedRecommendation.title}
                      </CardTitle>
                      <p className="text-sm text-muted-foreground">
                        {selectedRecommendation.description}
                      </p>
                    </CardHeader>
                    <CardContent>
                      <div className="flex gap-2 mb-4">
                        {selectedRecommendation.priority && (
                          <Badge variant="outline">
                            {selectedRecommendation.priority}
                          </Badge>
                        )}
                      </div>
                    </CardContent>
                  </Card>

                  {selectedRecommendation.implementationSteps && (
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg flex items-center gap-2">
                          <Target className="h-5 w-5 text-blue-600" />
                          Implementation Steps
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          {selectedRecommendation.implementationSteps.map(
                            (step: string, index: number) => (
                              <div
                                key={index}
                                className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg"
                              >
                                <div className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold">
                                  {index + 1}
                                </div>
                                <p className="text-sm">{step}</p>
                              </div>
                            )
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  {selectedRecommendation.successMetrics && (
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg flex items-center gap-2">
                          <TrendingUp className="h-5 w-5 text-green-600" />
                          Success Metrics
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2">
                          {selectedRecommendation.successMetrics.map(
                            (metric: string, index: number) => (
                              <div
                                key={index}
                                className="flex items-center gap-2 p-2 bg-green-50 rounded"
                              >
                                <CheckCircle className="h-4 w-4 text-green-600" />
                                <span className="text-sm">{metric}</span>
                              </div>
                            )
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  {selectedRecommendation.riskMitigation && (
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg flex items-center gap-2">
                          <AlertTriangle className="h-5 w-5 text-red-600" />
                          Risk Mitigation
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2">
                          {selectedRecommendation.riskMitigation.map(
                            (risk: string, index: number) => (
                              <div
                                key={index}
                                className="flex items-center gap-2 p-2 bg-red-50 rounded"
                              >
                                <AlertCircle className="h-4 w-4 text-red-600" />
                                <span className="text-sm">{risk}</span>
                              </div>
                            )
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </div>
              )}
            </DrawerContent>
          </Drawer> */}
          <Drawer open={listDataOpen} onOpenChange={setListDataOpen}>
            <DrawerContent className="max-h-[80vh] animate-in slide-in-from-right duration-300 custom-drawer">
              <DrawerHeader>
                <DrawerTitle className="flex items-center justify-between">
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
                    <X className="h-4 w-4" />
                  </Button>
                </DrawerTitle>
              </DrawerHeader>

              {listData?.accounts && (
                <div className="p-[24px] min-h-[40svh]">
                  {listData?.source ? (
                    <Table
                      className="w-full custom-table"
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
                                {account["password"] || "--"}
                              </TableCell>
                              <TableCell>{account["breachDate"]}</TableCell>
                            </TableRow>
                          )
                        )}
                      </TableBody>
                    </Table>
                  ) : (
                    <Table
                      className="w-full custom-table"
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
                                {account["password"] || "--"}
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
              <form>
                {/* <DialogTrigger asChild>
                <Button variant="outline">Open Dialog</Button>
              </DialogTrigger> */}
                <DialogContent className="sm:max-w-[425px] custom-dialog">
                  <div className="grid grid-cols-2 gap-4 mr-5">
                    <DialogHeader>
                      <DialogTitle>{kpiSidePanel.title}</DialogTitle>
                      <p className="text-2xl font-bold pt-1">
                        {kpiSidePanel.total}
                      </p>
                      <DialogDescription>
                        {kpiSidePanel.description}
                        {/* Total unique credential exposures detected */}
                      </DialogDescription>
                    </DialogHeader>
                    <div className="grid grid-cols-2 gap-2">
                      {kpiSidePanel.list.map((item: any, index: number) => (
                        <p
                          className="  border border-gray-400/10 rounded-lg p-2"
                          key={index}
                        >
                          <p className="text-sm text-gray-100 mb-1">
                            {item.title}
                          </p>
                          <p className="text-2xl text-gray-100">{item.value}</p>
                        </p>
                      ))}
                    </div>
                  </div>
                  <ExposedAccountsTable
                    data={dashboard?.detailedAccounts?.exposedAccounts?.data}
                    filter={kpiSidePanel.title}
                  />

                  <div className="p-2">
                    <h3 className="text-lg font-semibold mt-3">
                      Advisory Recommendations
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      Consider these actions based on the OSINT findings
                      for Total Exposures
                    </p>
                  </div>
                  <SecurityRecommendations
                    view="kpi"
                    kpiId={kpiSidePanel.kpiId}
                  />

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

export default CredentialExposure;
