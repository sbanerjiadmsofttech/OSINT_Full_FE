"use client";
import React, { Suspense, useEffect, useRef, useState } from "react";
import "./styles.css";
import { IoMdCheckmarkCircle } from "react-icons/io";
import { IconCloud } from "@/components/ui/icon-cloud";
import { useRouter, useSearchParams } from "next/navigation";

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
  const { resolvedTheme } = useTheme();
  const [scanProgress, setScanProgress] = useState<any>({});
  const router = useRouter();
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("sessionId") || "";
  const inputType = searchParams.get("inputType") || "";
  const searchQuery = searchParams.get("searchQuery") || "";
  const useCases = searchParams.get("useCases") || "";
  const [overallProgress, setOverallProgress] = useState<number>(0);



  const navigateToDashboard = () => {
    router.push(
      `/dashboard?sessionId=${sessionId}&inputType=${inputType}&searchQuery=${searchQuery}&useCases=${useCases}`
    );
  };

  const cancelScan = () => {
    router.push("/search");
    showToast("Scan cancelled", {
      type: "error",
      icon: <IoAlertCircleOutline className="text-2xl text-red-500" />,
    });
  };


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
    }
  };

  useEffect(() => {
    let intervalId: NodeJS.Timeout;

    if (scanProgress?.status === "COMPLETED") {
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

  const hasRedirectedRef = useRef(false);

  const updateScanProgress = (data: any) => {
    setScanProgress(data);

    const steps = data?.steps || [];

    if (steps.length > 0) {
      const totalProgress = steps.reduce((sum: number, step: any) => {
        return sum + (step.progress || 0);
      }, 0);

      setOverallProgress(Math.round(totalProgress / steps.length));
    } else {
      setOverallProgress(0);
    }
  };


  // useEffect(() => {
  //   if (!sessionId) return;

  //   const eventSource = new EventSource(
  //     `/api/scan-status-stream?sessionId=${encodeURIComponent(sessionId)}`
  //   );

  //   eventSource.onmessage = (event) => {
  //     try {
  //       const data = JSON.parse(event.data);
  //       console.log(data)
  //       setScanProgress(data);

  //       const steps = data?.steps || [];

  //       if (steps.length > 0) {
  //         const totalProgress = steps.reduce((sum: number, step: any) => {
  //           return sum + (step.progress || 0);
  //         }, 0);

  //         setOverallProgress(Math.round(totalProgress / steps.length));
  //       } else {
  //         setOverallProgress(0);
  //       }

  //       if (data?.status === "COMPLETED") {
  //         eventSource.close();
  //         navigateToDashboard();
  //       }

  //       if (data?.status === "FAILED") {
  //         eventSource.close();

  //         router.replace("/search");

  //         showToast(data?.error || "Scan failed", {
  //           type: "error",
  //           icon: <IoAlertCircleOutline className="text-2xl text-red-500" />,
  //         });
  //       }
  //     } catch (error) {
  //       console.error("Failed to parse SSE scan status:", error);
  //     }
  //   };

  //   eventSource.onerror = (error) => {
  //     console.error("SSE error:", error);

  //     eventSource.close();

  //     showToast("Unable to receive scan progress updates", {
  //       type: "error",
  //       icon: <IoAlertCircleOutline className="text-2xl text-red-500" />,
  //     });
  //   };

  //   return () => {
  //     eventSource.close();
  //   };
  // }, [sessionId]);

  const images = icons.map((icon) => `/icon/custom/${icon}.svg`);
  return (
    <div className="scanning-page">
      <main className="main relative">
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
              <button className="results-btn"
                onClick={cancelScan}
              >
                Cancel Scan
              </button>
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
