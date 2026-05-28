"use client";
import React, { Suspense, useEffect, useState } from "react";
import "./styles.css";
import { LuLogOut } from "react-icons/lu";
import { FaBell } from "react-icons/fa";
import { IoMdCheckmarkCircle, IoMdMoon } from "react-icons/io";
import { signOut, useSession } from "next-auth/react";
import { IconCloud } from "@/components/ui/icon-cloud";
import { useRouter, useSearchParams } from "next/navigation";
// import {
//   Stepper,
//   StepperDescription,
//   StepperIndicator,
//   StepperItem,
//   StepperSeparator,
//   StepperTitle,
//   StepperTrigger,
// } from "@/components/ui/stepper";
import { TextShimmer } from "@/components/ui/text-shimmer";
import Image from "next/image";
import Link from "next/link";
import { showToast } from "@/components/customComponents/toast";
import { IoAlertCircleOutline } from "react-icons/io5";
import { useTheme } from "next-themes";
import Header from "@/components/scanning/layout/Header";
import { Progress } from "@/components/ui/progress";
import { Loader2 } from "lucide-react";

const icons = [
  "ai",
  "algorithm",
  "chrome",
  "cloud-download",
  "desktop",
  "gear",
  "globe-1",
  "gmail",
  "idea",
  "location",
  "lock-password",
  "person",
  "server",
  "sheild-broken",
  "shield-check",
  "shield-person",
  "shield-security",
  "telegram",
  "twitter",
  "wifi",
  "android",
  "facebook",
  "google",
  "html",
  "id-card",
];

const steps = [
  {
    step: 1,
    title: "Step One",
    description: "Desc for step one",
  },
  {
    step: 2,
    title: "Step Two",
    description: "Desc for step two",
  },
  {
    step: 3,
    title: "Step Three",
    description: "Desc for step three",
  },
];

const getColorByProgress = (progress: number) => {
  if (progress < 33) {
    return "text-blue-500";
  } else if (progress < 66) {
    return "text-yellow-500";
  } else {
    return "text-green-500";
  }
};

const statusIndicators = {
  COMPLETED: "COMPLETED",
  RUNNING: "RUNNING",
  FAILED: "FAILED",
};

const ScanningPage = () => {
  const { data: session } = useSession({ required: true });
  const { theme, setTheme, resolvedTheme } = useTheme();

  const [scanProgress, setScanProgress] = useState<any>({});
  const router = useRouter();

  const handleLogout = async () => {
    await signOut({ callbackUrl: "/login" });
  };
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("sessionId") || "";
  const inputType = searchParams.get("inputType") || "";
  const searchQuery = searchParams.get("searchQuery") || "";
  const useCases = searchParams.get("useCases") || "";
  const [overallProgress, setOverallProgress] = useState<number>(0);

  const getScanStatus = async (id: string) => {
    const response = await fetch(`/api/getScanStatus`, {
      method: "POST",
      body: JSON.stringify({ sessionId: id }),
    });
    const data = await response.json();
    if (response.ok) {
      setScanProgress(data);
      let percentage = 0;
      data?.steps?.forEach((step: any) => {
        percentage += step.progress ? step.progress : 0;
      });
      setOverallProgress(Math.round(percentage / data?.steps?.length));
      // console.log(data);
    }
  };

  const navigateToDashboard = () => {
    router.push(
      `/dashboard?sessionId=${sessionId}&inputType=${inputType}&searchQuery=${searchQuery}&useCases=${useCases}`
    );
  };

  const reportPdfDateLabel = () =>
    new Date().toLocaleString("en-GB", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

  const generateReportAndStorePdf = async (extraBody: Record<string, unknown> = {}) => {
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
          useCases,
          date: reportPdfDateLabel(),
          // isWeekly: true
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
      // setIsDownloading(false);
    }
  };

  useEffect(() => {
    let intervalId: NodeJS.Timeout;
    // console.log(scanProgress.status);

    if (scanProgress?.status === "COMPLETED") {
      // try {
      //   generateReportAndStorePdf();
      // } catch (error) {
      //   console.error(error);
      // }
      navigateToDashboard();
    }
    if (scanProgress?.status === "FAILED") {
      router.replace("/search");
      showToast("Scan failed", {
        type: "error",
        icon: <IoAlertCircleOutline className="text-2xl text-red-500" />,
      });
    }

    if (
      scanProgress?.status !== "COMPLETED" &&
      scanProgress?.status !== "FAILED"
    ) {
      intervalId = setInterval(() => getScanStatus(sessionId), 10000);
    }

    return () => {
      if (intervalId) {
        clearInterval(intervalId);
      }
    };
  }, [scanProgress?.status]);
  useEffect(() => {
    if (sessionId) {
      getScanStatus(sessionId);
    }
  }, [sessionId]);

  const images = icons.map((icon) => `/icon/custom/${icon}.svg`);
  return (
    <div className="scanning-page">
      <main className="main relative">
        {/* <header className="header flex justify-between items-center">
          <Link href="/search" target="_self">
            {
              resolvedTheme === "dark" ? (
                <Image
                  src="/img/k2k-horizon-logo-light.svg"
                  alt="logo"
                  width={100}
                  height={60}
                  className=" ml-20"
                />
              ) : (
                <Image
                  src="/img/k2k-horizon-logo-dark.svg"
                  alt="logo"
                  width={100}
                  height={60}
                  className=" ml-20"
                />
              )
            }

          </Link>
          <div className="flex items-center gap-4 px-5">
            <button>Dark Mode</button>
            <button className="text-xl text-[#A3A3A3] rounded-full p-2 border border-[#424242] bg-[#1D1F20]">
              <IoMdMoon />
            </button>
            <button className="text-xl text-[#A3A3A3] rounded-full p-2 border border-[#424242] bg-[#1D1F20]">
              <FaBell />
            </button>
            {session && session.user?.name && (
              <>
                <span className="text-lg pointer-events-none">
                  {session.user?.name}
                </span>
                <button
                  className="text-lg mr-3"
                  onClick={handleLogout}
                  title="Logout"
                >
                  <LuLogOut />
                </button>
              </>
            )}
          </div>
        </header> */}
        <Header view={"scanning"} />
        <div className="content">
          <div className="w-full py-5 flex flex-col items-center">
            {/* <CircleAnimationsGrid className="w-[300px] h-[300px] mx-auto" /> */}
            <IconCloud images={images} width={300} height={300} />
            {scanProgress?.status !== statusIndicators.COMPLETED ? (
              <>
                <h1 className="text-2xl font-semibold text-[--theme-text]">
                  Scanning in Progress...
                </h1>
                <p className="text-sm text-[--theme-text-secondary] my-2 mb-4">
                  Please wait while we collect data. this may take few minutes
                  to hours.
                </p>

              </>
            ) : (
              <>
                <h1 className="text-2xl font-semibold text-[--theme-text]">
                  Scanning Completed
                </h1>
                <p className="text-sm text-[--theme-text-secondary] my-2 mb-4">
                  Your scan is complete. You can now view the results.
                </p>
              </>
            )}
            {/* <div className="scanning-steps">
              {scanProgress?.steps?.map((step: any, stepIndex: number) => (
                <div className="step" key={stepIndex}>
                  {step.status === statusIndicators.COMPLETED ? (
                    <IoMdCheckmarkCircle className="check-icon" />
                  ) : (
                    <div className="step-number flex items-center justify-center">
                      <Image
                        src={`/img/loading-1.gif`}
                        alt={step.name}
                        width={20}
                        height={20}
                      />
                    </div>
                  )}
                  <div className="step-content">
                    {step.status === statusIndicators.COMPLETED ? (
                      <>
                        <h2 className="text-base font-semibold text-white">
                          {step?.name || ""}
                        </h2>
                        <p className="text-sm text-gray-400 my-2 mb-4">
                          {step?.description || ""}
                        </p>
                      </>
                    ) : (
                      <>
                        <TextShimmer
                          duration={1.2}
                          className="[--base-color:theme(colors.gray.600)] [--base-gradient-color:theme(colors.white)] dark:[--base-color:theme(colors.white)] dark:[--base-gradient-color:theme(colors.white)]"
                          textClassName="step-title"
                        >
                          {step?.name || ""}
                        </TextShimmer>
                        <TextShimmer
                          duration={1.3}
                          className="[--base-color:theme(colors.gray.600)] [--base-gradient-color:theme(colors.white)] dark:[--base-color:theme(colors.white)] dark:[--base-gradient-color:theme(colors.white)]"
                          textClassName="step-description"
                        >
                          {(step.progress ? step.progress : 0) +
                            "% Completed" +
                            " | " +
                            step?.description || ""}
                        </TextShimmer>
                      </>
                    )}
                  </div>
                </div>
              ))}
              
            </div> */}
            <div className="scanning-steps-2 min-w-[400px]">
              <div className="w-full mb-4">
                <div className="flex items-center justify-between mb-2 text-[--theme-text]">
                  <p>Overall Progress</p>
                  <p>{overallProgress}%</p>
                </div>
                <Progress
                  value={overallProgress}
                  className="w-full h-2"
                  gradient="var(--progress-gradient-2)"

                />
              </div>
              {scanProgress?.steps?.map((step: any, stepIndex: number) => (
                <div className="step" key={stepIndex}>
                  <div className="flex gap-3 w-full">

                    {step.status === statusIndicators.COMPLETED ? (
                      <IoMdCheckmarkCircle className="check-icon" />
                    ) : (
                      <div className="check-icon flex items-center justify-center">
                        <Loader2 className="check-icon animate-spin w-10 h-10" />
                      </div>
                    )}
                    <div className="step-content">
                      <h2 className="text-sm font-normal text-[--theme-text]">
                        Task {stepIndex + 1} : {step?.name || ""}
                      </h2>
                      <p className="text-[12px] font-thin text-[--theme-text-secondary] flex items-center justify-between">
                        {step?.description || ""}
                        <span className={`text-sm my-2 mb-2 font-semibold ${getColorByProgress(step.progress ? step.progress : 0)}`}>{step.progress ? step.progress : 0}%</span>

                      </p>


                    </div>
                    {/* <p className={`text-sm my-2 mb-2 ${getColorByProgress(step.progress ? step.progress : 0)}`}>{step.progress ? step.progress : 0}%</p> */}
                  </div>
                  <div className="pl-12">

                    <Progress
                      value={step.progress ? step.progress : 0}
                      className="w-full h-1"
                      gradient={resolvedTheme === "dark" ? `var(--progress-gradient-3)` : `var(--progress-gradient-3)`}
                    />
                  </div>
                </div>
              ))}

            </div>
            <div className="flex justify-center items-center w-full">
              {scanProgress?.status === statusIndicators.COMPLETED && (
                <button className="results-btn"
                  onClick={navigateToDashboard}
                >
                  Opening Dashboard...
                </button>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

const Page = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ScanningPage />
    </Suspense>
  );
};

export default Page;
