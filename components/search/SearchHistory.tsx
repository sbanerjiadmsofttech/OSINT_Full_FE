"use client";
import React from "react";
import {
  Table,
  TableCaption,
  TableHeader,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from "@/components/ui/table";
import ClassicLoader from "@/components/loader";
import { IoCheckmarkCircleOutline } from "react-icons/io5";
import { TbLoader, TbShieldCog } from "react-icons/tb";
import { MdOutlineDelete } from "react-icons/md";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import Image from "next/image";
import { cn } from "@/lib/utils"
import { FaArrowRight, FaEye, FaServer, FaUser, FaUserLock } from "react-icons/fa";
import { IoIosArrowForward } from "react-icons/io";
import { BsPersonFillExclamation } from "react-icons/bs";
import { FiGlobe } from "react-icons/fi";
import { LuIdCard } from "react-icons/lu";
import { Globe } from "lucide-react";

function getScoreColor(score: number) {
  if (score >= 80) return "text-emerald-400"
  if (score >= 60) return "text-amber-400"
  return "text-red-400"
}

function getScoreBg(score: number) {
  if (score >= 80) return "bg-emerald-500/10 border-emerald-500/20"
  if (score >= 60) return "bg-amber-500/10 border-amber-500/20"
  return "bg-red-500/10 border-red-500/20"
}

function getScoreBorderColor(score: number) {
  if (score >= 80) return "border-emerald-500"
  if (score >= 60) return "border-amber-500"
  return "border-red-500"
}

function getScoreRingColor(score: number) {
  if (score >= 80) return "stroke-emerald-400"
  if (score >= 60) return "stroke-amber-400"
  return "stroke-red-400"
}



// Circular progress component
function CircularProgress({ score, size = 48 }: { score: number; size?: number }) {
  const strokeWidth = 3
  const radius = (size - strokeWidth) / 2
  const circumference = radius * 2 * Math.PI
  const offset = circumference - (score / 100) * circumference

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg className="rotate-[-90deg]" width={size} height={size}>
        <circle
          className="stroke-secondary"
          strokeWidth={strokeWidth}
          fill="transparent"
          r={radius}
          cx={size / 2}
          cy={size / 2}
        />
        <circle
          className={cn("transition-all duration-500", getScoreRingColor(score))}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          fill="transparent"
          r={radius}
          cx={size / 2}
          cy={size / 2}
          style={{
            strokeDasharray: circumference,
            strokeDashoffset: offset,
          }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className={cn("text-sm font-bold", getScoreColor(score))}>{score.toFixed(1)}</span>
      </div>
    </div>
  )
}

type SearchHistoryProps = {
  historyLoading: boolean;
  scanHistory: any[];
  deleteSearchHistory: (sessionId: string) => void;
};

const SearchHistory = ({
  historyLoading,
  scanHistory,
  deleteSearchHistory,
}: SearchHistoryProps) => {
  const { theme } = useTheme();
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

  //   console.log("scanHistory", scanHistory);

  return (
    <>
      {historyLoading ? (
        <div className="flex justify-center items-center  py-10 min-h-[calc(60vh-200px)]">
          <ClassicLoader />
        </div>
      ) : (
        <div className="search-history">
          <h2 className="">Search History</h2>
          {/* <Table className="w-full dashboard-table mt-5" containerClassName="max-h-[400px] overflow-y-auto">
                  <TableCaption className="text-[var(--theme-text-secondary)]">A list of your recent scans.</TableCaption>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[120px]">Search Query</TableHead>
                      <TableHead className="w-[120px]">Status</TableHead>
                      <TableHead className="">Completed At</TableHead>
                      <TableHead className="w-[350px] ">
                        <p className="flex w-full justify-between items-center gap-2">
                          <span>Use Cases</span>
                          <span>Risk Score</span>
                        </p>
                      </TableHead>
                      <TableHead className="w-[100px] text-center">
                        Results
                      </TableHead>
                      <TableHead className="w-[70px] text-center">
                        Actions
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {scanHistory.map((history) => (
                      <TableRow key={history.sessionId} className="py-2">
                        <TableCell className="font-medium text-white">
                          {history.searchQuery}
                        </TableCell>
                        <TableCell className="w-[120px]">
                          {history.status === "COMPLETED" ? (
                            <span className="text-green-500">Completed</span>
                          ) : (
                            <span className="text-yellow-500">Running</span>
                          )}
                        </TableCell>
                        <TableCell className="w-[200px]">
                          {history?.completed_at
                            ? new Date(history.completed_at).toLocaleString(
                              undefined,
                              {
                                year: "numeric",
                                month: "short",
                                day: "numeric",
                                hour: "2-digit",
                                minute: "2-digit",
                                second: "2-digit",
                              }
                            )
                            : "-"}
                        </TableCell>
                        <TableCell className="max-w-[350px]">
                          {history?.usecases?.map((usecase: any) => (
                            <>
                              <div
                                className="flex justify-between mb-1 items-center border border-[#cccccc3b] rounded-lg p-2"
                                key={usecase?.name}
                              >
                                <p className="flex items-center gap-2">
                                  {usecase.status === "COMPLETED" ? (
                                    <IoCheckmarkCircleOutline
                                      size={16}
                                      className="text-green-500"
                                    />
                                  ) : (
                                    <TbLoader
                                      size={16}
                                      className="text-slate-300"
                                    />
                                  )}
                                  <span className="text-[var(--theme-text)] text-[10px]">
                                    {usecase.name}
                                  </span>
                                </p>
                                {usecase?.riskScore?.overallScore && (
                                  <p className="text-[var(--theme-text-secondary)] text-[10px]">
                                    {usecase?.riskScore?.overallScore.toFixed(
                                      0
                                    )}{" "}
                                    <span className="text-[var(--theme-text-secondary)]">/ 100</span>
                                  </p>
                                )}
                              </div>
                            </>
                          ))}
                        </TableCell>
                        <TableCell className="text-right  gap-2 align-middle">
                          {history.status === "COMPLETED" ? (
                            <button
                              className="text-blue-400 hover:underline"
                              onClick={() => {
                                router.push(
                                  `/dashboard?sessionId=${history.sessionId
                                  }&inputType=${history.inputType
                                  }&searchQuery=${history.searchQuery
                                  }&useCases=${history.usecases
                                    .map((usecase: any) => usecase.usecaseId)
                                    .join(",")}`
                                );
                              }}
                            >
                              View Results
                            </button>
                          ) : (
                            <span className="text-slate-400 mx-1">Running</span>
                          )}
                        </TableCell>
                        <TableCell className="w-[70px] align-middle">
                          <span
                            onClick={() => {
                              deleteSearchHistory(history.sessionId);
                            }}
                            className="cursor-pointer flex justify-center w-full "
                          >
                            <MdOutlineDelete
                              size={20}
                              className="text-red-500"
                            />
                          </span>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table> */}
          <Table className="dashboard-table" containerClassName="max-h-[400px] overflow-y-auto mt-3">
            <TableHeader >
              <TableRow>
                <TableHead className="w-[30%]">Domain</TableHead>
                <TableHead className="w-[10%]">Score</TableHead>
                <TableHead className="w-[50%]">
                  <p className="flex items-center justify-between gap-2">
                    <span>Usecases</span>
                    {/* <span>Risk Score</span> */}
                  </p>
                </TableHead>
                <TableHead className="w-[10%] text-center">Actions</TableHead>
              </TableRow>

            </TableHeader>
            <TableBody>
              {scanHistory.map((history: any) => {
                return (
                  <TableRow key={history.sessionId}>
                    <TableCell className="w-[30%]">
                      <p className="flex items-center gap-2">
                        <span className=" bg-[var(--table-border)] rounded-md p-1 w-[35px] h-[35px] flex items-center justify-center">
                          <Image
                            src={getFaviconUrl(history.searchQuery)}
                            alt="domain-logo"
                            width={25}
                            height={25}
                            unoptimized
                            onError={(e) => {
                              e.currentTarget.onerror = null;
                              e.currentTarget.src = "/icon/globe-search.svg";
                            }}
                          />
                        </span>
                        <span className="flex flex-col">
                          <span className="text-sm font-medium">{history.searchQuery}</span>
                          <span className="text-sm text-gray-500">
                            {(() => {
                              const raw = history.completed_at;
                              if (!raw) return "Unknown date";
                              const dateObj = new Date(raw);
                              if (isNaN(dateObj.getTime())) return "Invalid date";
                              return dateObj.toLocaleString("en-US", {
                                year: "numeric",
                                month: "short",
                                day: "2-digit",
                                hour: "2-digit",
                                minute: "2-digit",
                                hour12: true,
                              }).replace(",", "").replace(/(\d{4}) at/, "$1 at");
                            })()}
                          </span>

                        </span>

                      </p>
                    </TableCell>
                    <TableCell className="w-[10%]">
                      {(() => {
                        const scores = history.usecases.map((usecase: any) => usecase.riskScore.overallScore);
                        if (scores.length === 0) return "N/A";
                        const avg = scores.reduce((a: number, b: number) => a + b, 0) / scores.length;
                        return <CircularProgress score={avg} size={44} />;
                      })()}
                    </TableCell>

                    <TableCell className="w-[50%]">
                      <p className="flex flex-col gap-2">
                        {history.usecases.map((usecase: any) =>
                          <span key={usecase.usecaseId}
                            className={`text-sm text-[var(--theme-text-secondary)] flex items-center gap-2 bg-[var(--table-header-bg)] rounded-sm p-1 px-3 border-0 border-l-4 ${usecase.usecaseId === "spoofed_domains" ? "border-l-[#dd8b47]" : usecase.usecaseId === "infrastructure" ? "border-l-[#5e68f0]" : "border-l-[#7737df]"}`}>
                            {
                              usecase.usecaseId === "spoofed_domains" ?
                                <Globe size={16} className="mr-1 text-[#dd8b47]" /> : usecase.usecaseId === "infrastructure" ?
                                  <TbShieldCog size={16} className="mr-1 text-[#5e68f0]" /> :
                                  <LuIdCard size={16} className="mr-1 text-[#7737df]" />
                            }
                            {/* <FaUserLock size={16} className="mr-1 text-[#dd8b47]" /> */}
                            {usecase.name}
                            {
                              <span className={cn("ml-auto font-bold", getScoreColor(usecase.riskScore?.overallScore ?? 0))}>
                                {typeof usecase.riskScore?.overallScore === "number"
                                  ? usecase.riskScore.overallScore.toFixed(1)
                                  : "N/A"}
                              </span>

                            }
                          </span>)}
                      </p>
                    </TableCell>
                    <TableCell className="w-[10%] ">
                      <p className="flex items-center gap-2 justify-center">
                        {history.status !== "COMPLETED" ?
                          <button className="text-[var(--theme-text)] hover:underline flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
                            onClick={() => {
                              router.push(`/scanning?sessionId=${history.sessionId}&inputType=${history.inputType}&searchQuery=${history.searchQuery}&useCases=${history.usecases.map((usecase: any) => usecase.usecaseId).join(",")}`);
                            }}>

                            <TbLoader size={20} className="mr-1 text-[var(--theme-color)]" />
                            Running
                          </button> :
                          <button className="text-[var(--theme-text)] hover:underline flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
                            onClick={() => {
                              router.push(`/dashboard?sessionId=${history.sessionId}&inputType=${history.inputType}&searchQuery=${history.searchQuery}&useCases=${history.usecases.map((usecase: any) => usecase.usecaseId).join(",")}`);
                            }}>

                            <FaEye size={20} className="mr-1 text-[var(--theme-color)]" />
                            View
                          </button>


                        }
                        {/* {history.status !== "COMPLETED" ? <TbLoader size={20} className="mr-1 text-[var(--theme-color)]" /> : <FaEye size={20} className="mr-1 text-[var(--theme-color)]" />}

                      <button className="text-[var(--theme-text)] hover:underline flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
                        disabled={history.status !== "COMPLETED"}
                        onClick={() => {
                          router.push(`/dashboard?sessionId=${history.sessionId}&inputType=${history.inputType}&searchQuery=${history.searchQuery}&useCases=${history.usecases.map((usecase: any) => usecase.usecaseId).join(",")}`);
                        }}>

                        {history.status !== "COMPLETED" ? "Running" : "View"}
                      </button> */}
                        <button className="text-[var(--critical)] hover:underline flex items-center" onClick={() => {
                          deleteSearchHistory(history.sessionId);
                        }}><MdOutlineDelete size={24} className="ml-4 " /> </button>
                      </p>
                    </TableCell>
                  </TableRow>
                )
              }
              )}
            </TableBody>
          </Table>
        </div>
      )}
    </>
  );
};

export default SearchHistory;
