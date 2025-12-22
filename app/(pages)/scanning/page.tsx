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

const statusIndicators = {
  COMPLETED: "COMPLETED",
  RUNNING: "RUNNING",
  FAILED: "FAILED",
};

const ScanningPage = () => {
  const { data: session } = useSession({ required: true });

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

  const getScanStatus = async (id: string) => {
    const response = await fetch(`/api/getScanStatus`, {
      method: "POST",
      body: JSON.stringify({ sessionId: id }),
    });
    const data = await response.json();
    if (response.ok) {
      setScanProgress(data);
      // console.log(data);
    }
  };

  const navigateToDashboard = () => {
    router.push(
      `/dashboard?sessionId=${sessionId}&inputType=${inputType}&searchQuery=${searchQuery}&useCases=${useCases}`
    );
  };

  useEffect(() => {
    let intervalId: NodeJS.Timeout;
    console.log(scanProgress.status);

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

  const images = icons.map((icon) => `/icon/custom/${icon}.svg`);
  return (
    <div className="scanning-page">
      <main className="main relative">
        <header className="header flex justify-between items-center">
          <Link href="/search" target="_self">
            <Image
              src="/icon/logo-dark.svg"
              alt="logo"
              width={130}
              height={100}
              className=" ml-20"
            />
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
        </header>
        <div className="content">
          <div className="w-full py-5 flex flex-col items-center">
            {/* <CircleAnimationsGrid className="w-[300px] h-[300px] mx-auto" /> */}
            <IconCloud images={images} width={300} height={300} />
            {scanProgress?.status !== statusIndicators.COMPLETED ? (
              <>
                <h1 className="text-2xl font-semibold text-white">
                  Scanning in Progress...
                </h1>
                <p className="text-sm text-gray-300 my-2 mb-4">
                  Please wait while we collect data. this may take few minutes
                  to hours.
                </p>
              </>
            ) : (
              <>
                <h1 className="text-2xl font-semibold text-white">
                  Scanning Completed
                </h1>
                <p className="text-sm text-gray-300 my-2 mb-4">
                  Your scan is complete. You can now view the results.
                </p>
              </>
            )}
            <div className="scanning-steps">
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
                  {/* <span>{stepIndex + 1}</span> */}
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
              {/* <div className="step">
                <div className="step-number">
                  <span>2</span>
                </div>
                <div className="step-content">
                  <TextShimmer
                    duration={1.2}
                    className="[--base-color:theme(colors.gray.500)] [--base-gradient-color:theme(colors.white)] dark:[--base-color:theme(colors.white)] dark:[--base-gradient-color:theme(colors.white)]"
                    textClassName="step-title"
                  >
                    Step One
                  </TextShimmer>
                  <TextShimmer
                    duration={1.3}
                    className="[--base-color:theme(colors.gray.500)] [--base-gradient-color:theme(colors.white)] dark:[--base-color:theme(colors.white)] dark:[--base-gradient-color:theme(colors.white)]"
                    textClassName="step-description"
                  >
                    Desc for step one
                  </TextShimmer>
                </div>
              </div>
              <div className="step">
                <div className="step-number">
                  <span>2</span>
                </div>
                <div className="step-content">
                  <TextShimmer
                    duration={1.2}
                    className="[--base-color:theme(colors.gray.500)] [--base-gradient-color:theme(colors.white)] dark:[--base-color:theme(colors.white)] dark:[--base-gradient-color:theme(colors.white)]"
                    textClassName="step-title"
                  >
                    Step One
                  </TextShimmer>
                  <TextShimmer
                    duration={1.3}
                    className="[--base-color:theme(colors.gray.500)] [--base-gradient-color:theme(colors.white)] dark:[--base-color:theme(colors.white)] dark:[--base-gradient-color:theme(colors.white)]"
                    textClassName="step-description"
                  >
                    Desc for step one
                  </TextShimmer>
                </div>
              </div>
              <div className="step">
                <div className="step-number">
                  <span>2</span>
                </div>
                <div className="step-content">
                  <TextShimmer
                    duration={1.2}
                    className="[--base-color:theme(colors.gray.500)] [--base-gradient-color:theme(colors.white)] dark:[--base-color:theme(colors.white)] dark:[--base-gradient-color:theme(colors.white)]"
                    textClassName="step-title"
                  >
                    Step One
                  </TextShimmer>
                  <TextShimmer
                    duration={1.3}
                    className="[--base-color:theme(colors.gray.500)] [--base-gradient-color:theme(colors.white)] dark:[--base-color:theme(colors.white)] dark:[--base-gradient-color:theme(colors.white)]"
                    textClassName="step-description"
                  >
                    Desc for step one this is a long description for the step
                    one this is a long description for the step one this is a
                    long description for the step one this is a long description
                    for the step one this is a long
                  </TextShimmer>
                </div>
              </div> */}
            </div>
            <div className="flex justify-center items-center w-full">
              {scanProgress?.status === statusIndicators.COMPLETED && (
                <button className="results-btn" onClick={navigateToDashboard}>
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
