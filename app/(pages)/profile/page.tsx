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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DateRangePicker } from '@/components/customComponents/DateRangePicker';
import { Button } from "@/components/ui/button";


interface DateRange {
  from: Date | null;
  to: Date | null;
}

const dateRangeTypes = [
  { label: "All", value: "All" },
  { label: "This Month", value: "This Month" },
  { label: "Last Month", value: "Last Month" },
  { label: "Last 3 Months", value: "Last 3 Months" },
  { label: "Last 6 Months", value: "Last 6 Months" },
  { label: "Last Year", value: "Last Year" },
  { label: "Custom", value: "Custom" },
]


const ProfilePage = () => {
  const { data: session } = useSession({ required: true });
  const [scanHistory, setScanHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [userType, setUserType] = useState<number>(0);
  // const [accountData, setAccountData] = useState<any>(data.data);
  const [accountData, setAccountData] = useState<any>(null);
  const [selectedDateRangeType, setSelectedDateRangeType] = useState<string>("This Month");
  const [selectedDateRange, setSelectedDateRange] = useState<DateRange | null>(null);
  const [filters, setFilters] = useState<any>({
    dateRange: {
      from: null,
      to: null
    }
  });



  const router = useRouter();

  const getAccountData = async (filters: any) => {
    try {
      setLoading(true);
      // const filters = {
      //   dateRange: {
      //     // Calculate from: last 15 days from today, to: next 15 days from today
      //     from: (() => {
      //       const today = new Date();
      //       const past = new Date(today);
      //       past.setDate(today.getDate() - 15);
      //       // return past.toISOString().split("T")[0];
      //       return past.toISOString();

      //     })(),
      //     to: (() => {
      //       const today = new Date();
      //       const future = new Date(today);
      //       future.setDate(today.getDate() + 15);
      //       // return future.toISOString().split("T")[0];
      //       return future.toISOString();
      //     })(),
      //   }
      // }
      const options = {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          filters: filters,
        }),
      };
      // console.log("filters", filters)
      const response = await fetch("/api/getAccountDetails", options);
      if (response.ok) {
        const data = await response.json();
        // console.log("data", data);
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

  const applyFilters = () => {
    // console.log("trackingType", trackingType)
    // console.log("planType", planType)
    // console.log("search", search)
    // console.log("selectedDateRangeType", selectedDateRangeType)
    // console.log("selectedDateRange", selectedDateRange)

    const today = new Date();
    const thisMonthStartDate = new Date(today.getFullYear(), today.getMonth(), 1);
    const lastMonthStartDate = new Date(today.getFullYear(), today.getMonth() - 1, 1);
    const lastMonthEndDate = new Date(today.getFullYear(), today.getMonth(), 0);
    const last3MonthsStartDate = new Date(today.getFullYear(), today.getMonth() - 3, 1);
    const last6MonthsStartDate = new Date(today.getFullYear(), today.getMonth() - 6, 1);
    const lastYearFromNowStartDate = new Date(today.getFullYear() - 1, today.getMonth(), 1);
    const dateRange = {
      from: null as Date | null,
      to: null as Date | null
    }
    if (selectedDateRangeType === "All") {
      dateRange.from = null;
      dateRange.to = null;
    } else if (selectedDateRangeType === "This Month") {
      dateRange.from = thisMonthStartDate;
      dateRange.to = today;
    } else if (selectedDateRangeType === "Last Month") {
      dateRange.from = lastMonthStartDate;
      dateRange.to = lastMonthEndDate;
    } else if (selectedDateRangeType === "Last 3 Months") {
      dateRange.from = last3MonthsStartDate;
      dateRange.to = today;
    } else if (selectedDateRangeType === "Last 6 Months") {
      dateRange.from = last6MonthsStartDate;
      dateRange.to = today;
    } else if (selectedDateRangeType === "Last Year") {
      dateRange.from = lastYearFromNowStartDate;
      dateRange.to = today;
    } else if (selectedDateRangeType === "Custom") {
      dateRange.from = selectedDateRange?.from as Date | null;
      dateRange.to = selectedDateRange?.to as Date | null;
    }
    const filters = {
      dateRange: {
        from: dateRange.from?.toISOString() || null,
        to: dateRange.to?.toISOString() || null
      }
    }
    // console.log("filters", filters)
    getAccountData(filters);
  }



  useEffect(() => {
    if (session && session.user?.name) {
      // getAccountData(filters);
      applyFilters();
      setUserType(session?.user?.userType || 0);
    }
  }, [session?.user?.name, filters]);

  return (
    <>
      {loading ? (
        <BorderAnimatedLoader />
      ) : (
        <>
          {/* <Header view="account" /> */}
          <div className="content profile-page">
            <div className="text-2xl font-bold flex items-center gap-3">
              <span className="text-[--theme-text]">User Admin Page</span>

              {accountData?.accountDetails?.userType === 0 ?
                <span className="self-end text-sm text-[--theme-text] bg-blue-500 rounded-full px-3 py-1">Free </span>
                : <span className="self-end text-sm text-[--theme-text] bg-green-500 rounded-full px-3 py-1">Pro</span>

              }
              <span className="text-sm font-normal mt-1 text-[--theme-text-secondary] hover:text-[--theme-text] cursor-pointer hover:underline">Change Plan</span>

            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 w-full mt-4">
              {/* Date range */}
              <div className='flex flex-col gap-1 col-span-1'>
                <label htmlFor="" className='text-[--theme-text-secondary] text-[12px] font-normal'>Date range</label>
                <Select
                  value={selectedDateRangeType || "All"}
                  onValueChange={(val) => setSelectedDateRangeType(val as string)}
                >
                  <SelectTrigger className="text-[--theme-text-secondary] text-[14px] font-medium bg-[--table-header-bg]  rounded-lg p-2 px-4 w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent align="end">
                    {dateRangeTypes.map((type) => (
                      <SelectItem key={type.value} value={type.value}>{type.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {
                selectedDateRangeType === "Custom" ? (
                  <div className='flex flex-col gap-1 col-span-2'>
                    <label htmlFor="" className='text-[--theme-text-secondary] text-[12px] font-normal'>Select Start Date & End Date</label>
                    <DateRangePicker
                      // date={selectedDate}
                      selectMode="range" // single or range
                      placeholder="Select Date Range"
                      onDateChange={(value) => setSelectedDateRange(value as DateRange)}

                      showPresets={false}
                      showCalender={true}
                      showYears={false}
                    />
                  </div>
                ) : <div className='col-span-2'>

                </div>
              }
              {/* Apply Button */}
              <div className='flex items-end justify-end' onClick={applyFilters}>
                <button className='bg-[--theme-color] text-white text-[14px] font-medium rounded-lg p-2 px-4 w-full'>
                  Apply
                </button>
              </div>
              <div className='col-span-1 flex items-end'>
                <button className='bg-[--theme-card-bg] text-[--theme-text] text-[14px] font-medium rounded-lg p-2 px-4 w-full'
                  onClick={() => {
                    setSelectedDateRangeType("All");
                    setSelectedDateRange(null);
                  }}
                >
                  Clear Filters
                </button>
              </div>
            </div>


            <KpiCards kpiCards={data.kpiCards} />
            <div className="grid grid-cols-1 md:grid-cols-1 xl:grid-cols-2 gap-4">
              <UsageOverTimeChart title="Usage Over Time" description="Showing credits usage over time" data={accountData?.usageOverTime} />
              <UsageByUsecaseChart title="Credits Usage By Usecase" description="Showing usage by usecase" data={accountData?.usageByUsecase} />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-1 xl:grid-cols-2 gap-4 mt-4">
              <TopDomainsByConsumption data={accountData?.topDomainsByConsumption} />
              <TopUsecasesByCredits data={accountData?.topUsecasesByCredits} />
            </div>

            <DomainWiseConsumption data={accountData?.domainConsumption} />
            <HistoricalComparison data={accountData?.historicalComparison} />

          </div></>
      )}
    </>
  );
};

export default ProfilePage;
