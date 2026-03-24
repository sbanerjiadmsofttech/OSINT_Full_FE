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
  Globe,
  Globe2,
  IdCard,
  KeyRound,
  ShieldAlert,
  VenetianMaskIcon,
  WholeWordIcon,
} from "lucide-react";
import Countdown from "../countdown";
import { Spinner } from "../ui/spinner";

const CommonDashboard = () => {
  const { sessionId, data, updateData } = useDashboard();
  const [dashboard, setDashboard] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [userType, setUserType] = useState<number>(0);
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get("searchQuery");
  const inputType = searchParams.get("inputType") || "";
  const [overallScore, setOverallScore] = useState<number>(0);

  useEffect(() => {
    // console.log("data", data);
    if (
      (data.credential_exposure ||
        data.spoofed_domains ||
        (data.infrastructure && data.userType)) &&
      sessionId
    ) {
      setDashboard(data);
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
  return (
    <div className="content common-dashboard">
      <Header view="common" />

      <div className="flex-grow">
        <div className="w-[558px] h-[513px] absolute top-[-60px] left-[calc(50%-0px)] transform -translate-x-1/2">
          <Image
            src="/backgrounds/vector-1.png"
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
                  className="text-4xl font-bold"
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
              <p className="text-white/50 text-sm font-medium">Risk Score</p>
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
          <p className="text-[14px] font-normal text-[#A3A3A3] mt-2 flex items-center gap-3">
            Security Score <AiOutlineQuestionCircle className="text-lg" />
          </p>
        </div>
        <div className="overlay-bubbles">
          {dashboard?.infrastructure?.subdomains?.length > 0 && (
            <div className="bubble bubble-1  w-[9svw] h-[9svw]">
              <h4 className="text-white text-2xl font-bold">
                {dashboard?.infrastructure?.subdomains?.length}
              </h4>
              <p className="text-white/60 text-xs">Subdomains</p>
              <span className="icon">
                <Globe />
              </span>
            </div>
          )}
          {dashboard?.spoofed_domains?.spoofedDomains?.data?.length > 0 && (
            <div className="bubble bubble-2 w-[13svw] h-[13svw]">
              <h4 className="text-white text-2xl font-bold">
                {dashboard?.spoofed_domains?.spoofedDomains?.data?.length}
              </h4>
              <p className="text-white/60 text-xs">Spoofed Domains</p>
              <span className="icon">
                <VenetianMaskIcon />
              </span>
            </div>
          )}
          {dashboard?.spoofed_domains?.kpiCards[3]?.value > 0 && (
            <div className="bubble bubble-3 w-[10svw] h-[10svw]">
              <h4 className="text-white text-2xl font-bold">
                {dashboard?.spoofed_domains?.kpiCards[3]?.value}
              </h4>
              <p className="text-white/60 text-[11px]">Spoofing Techniques</p>
              <span className="icon">
                <ShieldAlert />
              </span>
            </div>
          )}
          {dashboard?.credential_exposure?.kpiCards[3]?.value > 0 && (
            <div className="bubble bubble-4 w-[10svw] h-[10svw]">
              <h4 className="text-white text-2xl font-bold">
                {dashboard?.credential_exposure?.kpiCards[3]?.value}
              </h4>
              <p className="text-white/60 text-sm">
                Leaked <br /> Passwords
              </p>
              <span className="icon">
                <KeyRound />
              </span>
            </div>
          )}
          {dashboard?.credential_exposure?.kpiCards[0]?.value > 0 && (
            <div className="bubble bubble-5 w-[13svw] h-[13svw]">
              <h4 className="text-white text-2xl font-bold">
                {dashboard?.credential_exposure?.kpiCards[0]?.value}
              </h4>
              <p className="text-white/60 text-xs">Breached Accounts</p>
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
        </div>
        {/* <div className=" absolute top-[800px] left-[calc(50%-25px)] transform -translate-x-1/2 bg-black/70 text-white p-3 rounded-lg flex items-center justify-center gap-2">
            <FaRegCircleCheck className="text-green-400 text-xl" />
            <p className="text-sm font-medium">Starting reconnaissance...</p>
          </div> */}
      </div>
    </div>
  );
};

export default CommonDashboard;
