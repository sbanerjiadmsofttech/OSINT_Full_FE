"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { AiOutlineQuestionCircle } from "react-icons/ai";
import { FaRegCircleCheck } from "react-icons/fa6";
import { IoMdArrowDropup } from "react-icons/io";
import Header from "./layout/Header";
import { useDashboard } from "./DashboardProvider";
import { useSearchParams } from "next/navigation";
import {
  Download,
  Globe,
  IdCard,
  KeyRound,
  ShieldAlert,
  VenetianMaskIcon,
} from "lucide-react";
import Countdown from "../countdown";
import { Spinner } from "../ui/spinner";
import { PDFDocument } from "pdf-lib";
import { useTheme } from "next-themes";
import { useRouter } from "next/navigation";

const CommonDashboard = () => {
  const { sessionId, data, updateData } = useDashboard();
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [isThemeMounted, setIsThemeMounted] = useState(false);
  const [dashboard, setDashboard] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [userType, setUserType] = useState<number>(0);
  const searchParams = useSearchParams();
  const useCases = searchParams.get("useCases") || "";
  const searchQuery = searchParams.get("searchQuery");
  const inputType = searchParams.get("inputType") || "";
  const [overallScore, setOverallScore] = useState<number>(0);
  const [domainLogo, setDomainLogo] = useState<string>("/icon/globe-search.svg");
  const [isDownloading, setIsDownloading] = useState(false);
  const router = useRouter();
  const getFaviconUrl = (query: string) => {
    if (!query?.trim()) return "/icon/globe-search.svg";

    try {
      const normalizedUrl = /^https?:\/\//i.test(query) ? query : `https://${query}`;
      const hostname = new URL(normalizedUrl).hostname;
      return `https://www.google.com/s2/favicons?domain=${hostname}&sz=64`;
    } catch {
      return `https://www.google.com/s2/favicons?domain=${encodeURIComponent(query)}&sz=64`;
    }
  };

  //weekly pdf generation for test
  const downloadWeeklyPDF = async () => {
    setIsDownloading(true);
    try {
      const res = await fetch("/api/generate-pdf-report", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          sessionId,
          searchQuery,
          inputType,
          useCases,
          date: new Date().toLocaleString("en-GB", {
            year: "numeric",
            month: "long",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
          }),
          isWeekly: true,

        }),
      });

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

      const blob = await res.blob();
      if (!blob || blob.size === 0) {
        throw new Error("Received empty PDF response");
      }

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      const safeQuery = String(searchQuery || "report")
        .replace(/[^\w.-]+/g, "-")
        .replace(/-+/g, "-");
      link.href = url;
      link.download = `report-${safeQuery}-${new Date()
        .toISOString()
        .replace(/[:.]/g, "-")}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (e) {
      console.error("Error while downloading PDF", e);
    } finally {
      // router.push("/report?sessionId=" + sessionId + "&searchQuery=" + searchQuery + "&inputType=" + inputType + "&useCases=" + useCases);
      setIsDownloading(false);
    }
  };

  //old pdf generation
  const downloadPDF = async () => {
    setIsDownloading(true);
    try {
      const res = await fetch("/api/generate-pdf-report", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          sessionId,
          searchQuery,
          inputType,
          useCases,
          date: new Date().toLocaleString("en-GB", {
            year: "numeric",
            month: "long",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
          }),

        }),
      });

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

      const blob = await res.blob();
      if (!blob || blob.size === 0) {
        throw new Error("Received empty PDF response");
      }

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      const safeQuery = String(searchQuery || "report")
        .replace(/[^\w.-]+/g, "-")
        .replace(/-+/g, "-");
      link.href = url;
      link.download = `report-${safeQuery}-${new Date()
        .toISOString()
        .replace(/[:.]/g, "-")}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (e) {
      console.error("Error while downloading PDF", e);
    } finally {
      // router.push("/report?sessionId=" + sessionId + "&searchQuery=" + searchQuery + "&inputType=" + inputType + "&useCases=" + useCases);
      setIsDownloading(false);
    }
  };

  // Modified to allow download of encrypted PDF without using pdf-lib manipulations.
  // const downloadPDF = async () => {
  //   setIsDownloading(true);
  //   try {
  //     const res = await fetch("/api/generateDashboardPdf", {
  //       method: "POST",
  //       headers: {
  //         "Content-Type": "application/json",
  //       },
  //       body: JSON.stringify({ sessionId, usecases: useCases.split(",") }),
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

  useEffect(() => {
    // console.log("data", data);
    if (
      (data.credential_exposure ||
        data.spoofed_domains ||
        (data.infrastructure && data.userType)) &&
      sessionId
    ) {
      setDashboard(data);
      // console.log("data", data);
      // setDomainLogo(data?.company_logo_url);
      setUserType(data?.userType);
      if (data?.spoofed_domains?.riskScore?.overallScore) {
        setOverallScore(data?.spoofed_domains?.riskScore?.overallScore);
      } else if (data?.credential_exposure?.riskScore?.overallScore) {
        // console.log(
        //   "overallScore",
        //   data?.credential_exposure?.riskScore?.overallScore
        // );

        setOverallScore(data?.credential_exposure?.riskScore?.overallScore);
      } else if (data?.infrastructure?.riskScore?.overallScore) {
        setOverallScore(data?.infrastructure?.riskScore?.overallScore);
      }
    }
  }, [data]);

  useEffect(() => {
    if (dashboard && loading) {
      setLoading(false);
    }
  }, [dashboard, loading]);

  useEffect(() => {
    setDomainLogo(getFaviconUrl(searchQuery || ""));
  }, [searchQuery]);

  useEffect(() => {
    setIsThemeMounted(true);
  }, []);

  const dashboardThemeClass =
    isThemeMounted && resolvedTheme === "dark" ? "dark" : isThemeMounted && resolvedTheme === "light" ? "light" : "";

  return (
    <div className={`content common-dashboard ${dashboardThemeClass}`} style={{
      backgroundSize: "90% 145%",
      backgroundPosition: "center -50px",
      backgroundRepeat: "no-repeat",
    }}>
      <Header view="common" />

      <div className="flex-grow">
        <div className="w-[558px] h-[513px] absolute top-[-60px] left-[calc(50%-0px)] transform -translate-x-1/2">
          <Image
            src={resolvedTheme == "dark" ? "/backgrounds/vector-1.png" : "/backgrounds/vector-light-1.png"}
            alt="Scanning bg"
            fill
            className="object-cover"
          />
          <div
            className="w-full h-full flex flex-col items-center justify-center"
            style={{
              backgroundImage:
                "url('/backgrounds/scanning-bubble-animation.png')",
              backgroundSize: "50% 50%",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
            }}
          >
            <div className="w-[155px] h-[155px] bg-[#3155b900] rounded-full flex flex-col items-center justify-center">
              {/* <p className="text-white text-3xl font-semibold">
                {dashboard?.spoofed_domains?.riskScore?.overallScore}
              </p> */}
              {loading && overallScore == 0 ? (
                <div className="flex flex-col items-center justify-center gap-4">
                  <Spinner variant="bars" size={40} />
                </div>
              ) : (
                <Countdown
                  className="text-4xl font-bold text-[var(--theme-text)]"
                  style={{ fontFamily: "var(--font-plus-jakarta-sans)" }}
                  value={overallScore}
                />
              )}
              {/* {dashboard?.spoofed_domains?.riskScore?.overallScore > 0 && (
                <Countdown
                  className="text-4xl font-bold"
                  style={{ fontFamily: "var(--font-plus-jakarta-sans)" }}
                  value={dashboard?.spoofed_domains?.riskScore?.overallScore}
                />
              )} */}
              <p className="text-[var(--theme-text-secondary)] text-sm font-medium">Risk Score</p>
            </div>
          </div>
        </div>
        <div className="grading">
          <div className="flex items-center gap-5">
            <span className="letter">
              {overallScore >= 75
                ? "A"
                : overallScore >= 50
                  ? "B"
                  : overallScore >= 25
                    ? "C"
                    : overallScore >= 10
                      ? "D"
                      : "F"}
            </span>
            <p className="colors-progress">
              <span className=""></span>
              <span className=""></span>
              <span className=""></span>
              <span className=""></span>
              <span className=""></span>
              <span
                className={`p-0 m-0 flex items-center justify-end ${overallScore <= 10
                  ? "col-span-5"
                  : overallScore <= 25
                    ? "col-span-4"
                    : overallScore <= 50
                      ? "col-span-3"
                      : overallScore <= 75
                        ? "col-span-2"
                        : "col-span-1"
                  }`}
              >
                <IoMdArrowDropup className="text-lg text-[#bebebe] mr-[4px]" />
              </span>
            </p>
          </div>
          <p className="text-[14px] font-normal text-[--theme-text-secondary] mt-2 flex items-center gap-3">
            Security Score <AiOutlineQuestionCircle className="text-lg" />
          </p>
          <button
            disabled={userType === 0}
            className={`text-[12px] bg-[--theme-color] text-white  rounded-full flex items-center gap-1 p-1 pr-2 mt-3
               ${userType === 0 ? "opacity-50 cursor-not-allowed" : ""}`}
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
          <button
            disabled={userType === 0}
            className={`text-[12px] bg-[--theme-color] text-white  rounded-full flex items-center gap-1 p-1 pr-2 mt-3
               ${userType === 0 ? "opacity-50 cursor-not-allowed" : ""}`}
            title={
              userType === 0
                ? "Download report is available for premium users only"
                : ""
            }
            onClick={downloadWeeklyPDF}
          >
            <Download className="w-5 h-5 bg-white rounded-full p-1 text-[--theme-color]" />
            {isDownloading ? "Downloading ... Weekly Report" : "Download Weekly Report"}
          </button>
        </div>
        <div className="overlay-bubbles">
          {dashboard?.infrastructure?.subdomains?.length > 0 && (
            <div className={`bubble bubble-1 w-[9svw] h-[9svw] ${dashboardThemeClass}`}>
              <h4 className="text-[var(--theme-text)] text-3xl font-bold">
                {dashboard?.infrastructure?.subdomains?.length}
              </h4>
              <p className="text-white/70 text-xs">Subdomains</p>
              <span className="icon">
                <Globe />
              </span>
            </div>
          )}
          {dashboard?.spoofed_domains?.spoofedDomains?.data?.length > 0 && (
            <div className={`bubble bubble-2 w-[13svw] h-[13svw] ${dashboardThemeClass}`}>
              <h4 className="text-[var(--theme-text)] text-3xl font-bold">
                {dashboard?.spoofed_domains?.spoofedDomains?.data?.length}
              </h4>
              <p className="text-white/70 text-sm">Spoofed Domains</p>
              <span className="icon">
                <VenetianMaskIcon />
              </span>
            </div>
          )}
          {dashboard?.spoofed_domains?.kpiCards[3]?.value > 0 && (
            <div className={`bubble bubble-3 w-[10svw] h-[10svw] ${dashboardThemeClass}`}>
              <h4 className="text-[var(--theme-text)] text-3xl font-bold">
                {dashboard?.spoofed_domains?.kpiCards[3]?.value}
              </h4>
              <p className="text-white/70 text-xs">Applicable Spoofing Techniques</p>
              <span className="icon">
                <ShieldAlert />
              </span>
            </div>
          )}
          {dashboard?.credential_exposure?.kpiCards[3]?.value > 0 && (
            <div className={`bubble bubble-4 w-[10svw] h-[10svw] ${dashboardThemeClass}`}>
              <h4 className="text-[var(--theme-text)] text-3xl font-bold">
                {dashboard?.credential_exposure?.kpiCards[3]?.value}
              </h4>
              <p className="text-white/70 text-xs">
                Leaked <br /> Passwords
              </p>
              <span className="icon">
                <KeyRound />
              </span>
            </div>
          )}
          {dashboard?.credential_exposure?.kpiCards[0]?.value > 0 && (
            <div className={`bubble bubble-5 w-[13svw] h-[13svw] ${dashboardThemeClass}`}>
              <h4 className="text-[var(--theme-text)] text-3xl font-bold">
                {dashboard?.credential_exposure?.kpiCards[0]?.value}
              </h4>
              <p className="text-white/70 text-xs">Breached Accounts</p>
              <span className="icon">
                <IdCard />
              </span>
            </div>
          )}

          {/* <div className="bubble bubble-6 w-[10svw] h-[10svw]">
            <h4 className="text-white text-2xl font-bold">54</h4>
            <p className="text-white/60 text-xs">Accounts</p>
            <span className="icon">
              <IdCard />
            </span>
          </div> */}
          <div className={`bubble bubble-7 w-[8svw] h-[8svw] ${dashboardThemeClass}`}>
            <Image
              src={domainLogo}
              alt="domain-logo"
              width={45}
              height={45}
              unoptimized
              onError={(e) => {
                if (domainLogo !== "/icon/globe-search.svg") {
                  setDomainLogo("/icon/globe-search.svg");
                }
              }}
            />

            <p className="text-white/80 text-xs">{searchQuery}</p>
          </div>
        </div>
        {/* <div className=" absolute top-[800px] left-[calc(50%-25px)] transform -translate-x-1/2 bg-black/70 text-white p-3 rounded-lg flex items-center justify-center gap-2">
            <FaRegCircleCheck className="text-green-400 text-xl" />
            <p className="text-sm font-medium">Starting reconnaissance...</p>
          </div> */}
      </div>
    </div >
  );
};

export default CommonDashboard;
