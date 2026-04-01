"use client";
import { useSession } from "next-auth/react";
import React, { Suspense, useEffect, useState } from "react";
import {
  Table,
  TableCaption,
  TableHeader,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from "@/components/ui/table";
import {
  IoCheckmarkCircleOutline,
  IoCloseCircleOutline,
} from "react-icons/io5";
import { TbLoader } from "react-icons/tb";
import { MdOutlineDelete } from "react-icons/md";
import { useRouter } from "next/navigation";
import { showToast } from "@/components/customComponents/toast";
import ClassicLoader from "@/components/loader";
import BorderAnimatedLoader from "@/components/loaders/BorderAnimatedLoader";
import Header from "@/components/dashboard/layout/Header";
import data from "./account.json";
import { CircleUserRound, Eye, IdCard, PlusIcon, ShieldAlert, SquareAsterisk } from "lucide-react";
import KpiCards from "@/components/account/KpiCards";
import { UsageOverTimeChart } from "@/components/account/charts/AreaChart";
import { UsageByUsecaseChart } from "@/components/account/charts/PieChart";
import TopDomainsByConsumption from "./TopDomainsByConsumption";
import TopUsecasesByCredits from "./TopUsecasesByCredits";
import HistoricalComparison from "./HistoricalComparison";
import DomainWiseConsumption from "./DomainWiseConsumption";


const SearchHistoryPage = () => {
  const { data: session } = useSession({ required: true });
  const [scanHistory, setScanHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [userType, setUserType] = useState<number>(0);
  // const [accountData, setAccountData] = useState<any>(data.data);
  const [accountData, setAccountData] = useState<any>(null);

  const router = useRouter();

  const getAccountData = async () => {
    try {
      setLoading(true);
      const filters = {
        dateRange: {
          // Calculate from: last 15 days from today, to: next 15 days from today
          from: (() => {
            const today = new Date();
            const past = new Date(today);
            past.setDate(today.getDate() - 15);
            // return past.toISOString().split("T")[0];
            return past.toISOString();

          })(),
          to: (() => {
            const today = new Date();
            const future = new Date(today);
            future.setDate(today.getDate() + 15);
            // return future.toISOString().split("T")[0];
            return future.toISOString();
          })(),
        }
      }
      const options = {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          filters: filters,
        }),
      };
      const response = await fetch("/api/getAccountDetails", options);
      if (response.ok) {
        const data = await response.json();
        console.log("data", data);
        setAccountData(data);
      } else {
        showToast("Failed to get account data", {
          type: "error",
          icon: <IoCloseCircleOutline className="text-2xl text-red-500" />,
        });
      }
    } catch (error) {
      showToast("Error getting account data", {
        type: "error",
        icon: <IoCloseCircleOutline className="text-2xl text-red-500" />,
      });
    } finally {
      setLoading(false);
    }
  };



  useEffect(() => {
    if (session && session.user?.name) {
      getAccountData();
      setUserType(session?.user?.userType || 0);
    }
  }, [session?.user?.name]);
  return (
    <>
      {loading ? (
        <BorderAnimatedLoader />
      ) : (
        <>
          {/* <Header view="account" /> */}
          <div className="content profile-page">
            <h1 className="text-2xl font-bold flex items-center gap-3">
              <span className="text-[--theme-text]">Account & Usage</span>

              {accountData?.accountDetails?.userType === 0 ?
                <span className="self-end text-sm text-[--theme-text] bg-blue-500 rounded-full px-3 py-1">Free </span>
                : <span className="self-end text-sm text-[--theme-text] bg-green-500 rounded-full px-3 py-1">Pro</span>

              }
              <span className="text-sm font-normal mt-1 text-[--theme-text-secondary] hover:text-[--theme-text] cursor-pointer hover:underline">Change Plan</span>
            </h1>
            <KpiCards kpiCards={data.kpiCards} />
            <div className="grid grid-cols-1 md:grid-cols-1 xl:grid-cols-2 gap-4">
              <UsageOverTimeChart title="Usage Over Time" description="Showing credits usage over time" data={accountData?.usageOverTime} />
              <UsageByUsecaseChart title="Usage By Usecase" description="Showing usage by usecase" data={accountData?.usageByUsecase} />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-1 xl:grid-cols-2 gap-4 mt-4">
              <TopDomainsByConsumption data={accountData?.topDomainsByConsumption} />
              <TopUsecasesByCredits data={accountData?.topUsecasesByCredits} />
            </div>

            <HistoricalComparison data={accountData?.historicalComparison} />
            <DomainWiseConsumption data={accountData?.domainConsumption} />

          </div></>
      )}
    </>
  );
};

export default SearchHistoryPage;
