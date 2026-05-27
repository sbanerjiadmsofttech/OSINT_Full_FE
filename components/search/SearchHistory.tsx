"use client";

import React, { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import ClassicLoader from "@/components/loader";
import { TbHistory, TbLoader, TbShieldCog } from "react-icons/tb";
import { MdClose, MdOutlineDelete } from "react-icons/md";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { FaEye } from "react-icons/fa";
import { LuIdCard } from "react-icons/lu";
import { CalendarClock, Globe, Zap } from "lucide-react";
import {
  formatHistoryDate,
  getDeleteId,
  getScheduleSummary,
  type ScanHistoryTab,
} from "@/lib/scan-history-utils";
import ScheduledScans from "./ScheduledScans";

function getScoreColor(score: number) {
  if (score >= 80) return "text-emerald-400";
  if (score >= 60) return "text-amber-400";
  return "text-red-400";
}

function getScoreRingColor(score: number) {
  if (score >= 80) return "stroke-emerald-400";
  if (score >= 60) return "stroke-amber-400";
  return "stroke-red-400";
}

function CircularProgress({ score, size = 48 }: { score: number; size?: number }) {
  const strokeWidth = 3;
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (score / 100) * circumference;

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
        <span className={cn("text-sm font-bold", getScoreColor(score))}>
          {score.toFixed(1)}
        </span>
      </div>
    </div>
  );
}

type SearchHistoryProps = {
  historyLoading: boolean;
  instantScans: any[];
  scheduledScans: any[];
  deleteSearchHistory: (sessionId: string) => void;
  cancelScheduledScan: (scheduledTaskId: string) => void;
};

const SearchHistory = ({
  historyLoading,
  instantScans,
  scheduledScans,
  deleteSearchHistory,
  cancelScheduledScan,
}: SearchHistoryProps) => {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<ScanHistoryTab>("instant");

  const getFaviconUrl = (query: string) => {
    if (!query?.trim()) return "/icon/globe-search.svg";

    try {
      const normalizedUrl = /^https?:\/\//i.test(query)
        ? query
        : `https://${query}`;
      const hostname = new URL(normalizedUrl).hostname;
      return `https://www.google.com/s2/favicons?domain=${hostname}&sz=64`;
    } catch {
      return `https://www.google.com/s2/favicons?domain=${encodeURIComponent(query)}&sz=64`;
    }
  };

  const renderDomainCell = (query: string, subtitle: string) => (
    <p className="flex items-center gap-2">
      <span className="bg-[var(--table-border)] rounded-md p-1 w-[35px] h-[35px] flex items-center justify-center">
        <Image
          src={getFaviconUrl(query)}
          alt=""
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
        <span className="text-sm font-medium">{query}</span>
        <span className="text-sm text-gray-500">{subtitle}</span>
      </span>
    </p>
  );

  const renderUsecaseTags = (usecases: any[] | undefined) => {
    if (!usecases?.length) {
      return (
        <span className="text-sm text-[var(--theme-text-secondary)]">—</span>
      );
    }

    return (
      <p className="flex flex-col gap-2">
        {usecases.map((usecase: any) => (
          <span
            key={usecase.usecaseId ?? usecase.name}
            className={`text-sm text-[var(--theme-text-secondary)] flex items-center gap-2 bg-[var(--table-header-bg)] rounded-sm p-1 px-3 border-0 border-l-4 ${usecase.usecaseId === "spoofed_domains"
              ? "border-l-[#dd8b47]"
              : usecase.usecaseId === "infrastructure"
                ? "border-l-[#5e68f0]"
                : "border-l-[#7737df]"
              }`}
          >
            {usecase.usecaseId === "spoofed_domains" ? (
              <Globe size={16} className="mr-1 text-[#dd8b47]" />
            ) : usecase.usecaseId === "infrastructure" ? (
              <TbShieldCog size={16} className="mr-1 text-[#5e68f0]" />
            ) : (
              <LuIdCard size={16} className="mr-1 text-[#7737df]" />
            )}
            {usecase.name}
            <span
              className={cn(
                "ml-auto font-bold",
                getScoreColor(usecase.riskScore?.overallScore ?? 0)
              )}
            >
              {typeof usecase.riskScore?.overallScore === "number"
                ? usecase.riskScore.overallScore.toFixed(1)
                : "N/A"}
            </span>
          </span>
        ))}
      </p>
    );
  };

  const emptyState = (tab: ScanHistoryTab) => (
    <div className="search-history-empty">
      {tab === "instant" ? (
        <>
          <Zap size={22} className="text-[var(--theme-color)]" aria-hidden />
          <p className="search-history-empty-title">No instant scans yet</p>
          <p className="search-history-empty-text">
            Run a search above to start your first scan. Results appear here
            when the scan completes.
          </p>
        </>
      ) : (
        <>
          <CalendarClock
            size={22}
            className="text-[var(--theme-color)]"
            aria-hidden
          />
          <p className="search-history-empty-title">No scheduled scans</p>
          <p className="search-history-empty-text">
            Switch to Schedule on the search card to plan one-off or recurring
            scans. They will show up here until they run.
          </p>
        </>
      )}
    </div>
  );

  return (
    <div className="search-history">
      <div className="search-history-top">
        <h2 className="flex items-center gap-2 text-xl font-normal">
          <TbHistory size={24} aria-hidden className="text-[var(--theme-color)]" />
          Scan History</h2>
        {/* <Tabs defaultValue="account" className="w-[500px]">
          <TabsList>
            <TabsTrigger value="account"> <Zap size={14} aria-hidden />
              Instant scans
              <span className="search-history-tab-count">{instantScans.length}</span>
            </TabsTrigger>
            <TabsTrigger value="password"> <CalendarClock size={14} aria-hidden />
              Scheduled
              <span className="search-history-tab-count">{scheduledScans.length}</span>
            </TabsTrigger>
          </TabsList>
          <TabsContent value="account">Make changes to your account here.</TabsContent>
          <TabsContent value="password">Change your password here.</TabsContent>
        </Tabs> */}

      </div>

      {/* {historyLoading ? (
        <div className="flex justify-center items-center py-10 min-h-[calc(40vh-120px)]">
          <ClassicLoader />
        </div>
      ) : (
        < Tabs defaultValue="instant" className="w-full p-0 m-0">
          <TabsList className="bg-transparent p-0 mb-0 search-history-tabs">
            <TabsTrigger value="instant"
              className={`search-history-tab ${activeTab === "instant" ? "active" : ""} rounded-b-none`}
              onClick={() => setActiveTab("instant")}>
              <Zap size={14} aria-hidden className="data-[state=active]:text-[var(--theme-color)]" />
              Instant scans
              <span className="search-history-tab-count">{instantScans.length}</span>
            </TabsTrigger>
            <TabsTrigger value="scheduled"
              className={`search-history-tab ${activeTab === "scheduled" ? "active" : ""} rounded-b-none`}
              onClick={() => setActiveTab("scheduled")}>
              <CalendarClock size={14} aria-hidden />
              Scheduled
              <span className="search-history-tab-count">{scheduledScans.length}</span>
            </TabsTrigger>
          </TabsList>
          <TabsContent value="instant" className="bg-[var(--theme-card-bg)] p-2 mt-0 rounded-t-none">
            <Table
              className="dashboard-table"
              containerClassName="max-h-[400px] overflow-y-auto "
            >
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[30%]">Domain</TableHead>
                  <TableHead className="w-[10%]">Score</TableHead>
                  <TableHead className="w-[50%]">Usecases</TableHead>
                  <TableHead className="w-[10%] text-center">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {instantScans.map((history: any) => {
                  const scores = (history.usecases ?? [])
                    .map((u: any) => u?.riskScore?.overallScore)
                    .filter(
                      (s: unknown): s is number =>
                        typeof s === "number" && !Number.isNaN(s)
                    );
                  const avg =
                    scores.length > 0
                      ? scores.reduce((a: number, b: number) => a + b, 0) /
                      scores.length
                      : null;

                  return (
                    <TableRow key={history.sessionId ?? getDeleteId(history)}>
                      <TableCell className="w-[30%]">
                        {renderDomainCell(
                          history.searchQuery,
                          formatHistoryDate(history.completed_at)
                        )}
                      </TableCell>
                      <TableCell className="w-[10%]">
                        {avg !== null ? (
                          <CircularProgress score={avg} size={44} />
                        ) : (
                          <span className="text-sm text-[var(--theme-text-secondary)]">
                            N/A
                          </span>
                        )}
                      </TableCell>
                      <TableCell className="w-[50%]">
                        {renderUsecaseTags(history.usecases)}
                      </TableCell>
                      <TableCell className="w-[10%]">
                        <p className="flex items-center gap-2 justify-center">
                          {history.status !== "COMPLETED" ? (
                            <button
                              type="button"
                              className="text-[var(--theme-text)] hover:underline flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
                              onClick={() => {
                                router.push(
                                  `/scanning?sessionId=${history.sessionId}&inputType=${history.inputType}&searchQuery=${history.searchQuery}&useCases=${history.usecases.map((u: any) => u.usecaseId).join(",")}`
                                );
                              }}
                            >
                              <TbLoader
                                size={20}
                                className="mr-1 text-[var(--theme-color)]"
                              />
                              Running
                            </button>
                          ) : (
                            <button
                              type="button"
                              className="text-[var(--theme-text)] hover:underline flex items-center"
                              onClick={() => {
                                router.push(
                                  `/dashboard?sessionId=${history.sessionId}&inputType=${history.inputType}&searchQuery=${history.searchQuery}&useCases=${history.usecases.map((u: any) => u.usecaseId).join(",")}`
                                );
                              }}
                            >
                              <FaEye
                                size={20}
                                className="mr-1 text-[var(--theme-color)]"
                              />
                              View
                            </button>
                          )}
                          <button
                            type="button"
                            className="text-[var(--critical)] hover:underline flex items-center"
                            onClick={() =>
                              deleteSearchHistory(getDeleteId(history))
                            }
                          >
                            <MdOutlineDelete size={24} className="ml-4" />
                          </button>
                        </p>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table></TabsContent>
          <TabsContent value="scheduled" className="bg-[var(--theme-card-bg)] p-2 mt-0 rounded-t-none"><ScheduledScans scheduledScans={scheduledScans} /></TabsContent>
        </Tabs>
      )} */}
      <div
        className="search-history-tabs"
        role="tablist"
        aria-label="Search history type"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "instant"}
          className={`search-history-tab ${activeTab === "instant" ? "active" : ""}`}
          onClick={() => setActiveTab("instant")}
        >
          <Zap size={14} aria-hidden />
          Instant scans
          <span className="search-history-tab-count">{instantScans.length}</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "scheduled"}
          className={`search-history-tab ${activeTab === "scheduled" ? "active" : ""}`}
          onClick={() => setActiveTab("scheduled")}
        >
          <CalendarClock size={14} aria-hidden />
          Scheduled
          <span className="search-history-tab-count">
            {scheduledScans.length}
          </span>
        </button>
      </div>
      {
        historyLoading ? (
          <div className="flex justify-center items-center py-10 min-h-[calc(40vh-120px)]">
            <ClassicLoader />
          </div>
        ) : activeTab === "instant" ? (
          instantScans.length === 0 ? (
            emptyState("instant")
          ) : (
            <div className="bg-[var(--theme-card-bg)] p-2 mt-0 rounded-md rounded-tl-none">
              <Table
                className="dashboard-table"
                containerClassName="max-h-[400px] overflow-y-auto mt-1"
              >
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[30%]">Domain</TableHead>
                    <TableHead className="w-[10%]">Score</TableHead>
                    <TableHead className="w-[50%]">Usecases</TableHead>
                    <TableHead className="w-[10%] text-center">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {instantScans.map((history: any) => {
                    const scores = (history.usecases ?? [])
                      .map((u: any) => u?.riskScore?.overallScore)
                      .filter(
                        (s: unknown): s is number =>
                          typeof s === "number" && !Number.isNaN(s)
                      );
                    const avg =
                      scores.length > 0
                        ? scores.reduce((a: number, b: number) => a + b, 0) /
                        scores.length
                        : null;

                    return (
                      <TableRow key={history.sessionId ?? getDeleteId(history)}>
                        <TableCell className="w-[30%]">
                          {renderDomainCell(
                            history.searchQuery,
                            formatHistoryDate(history.completed_at)
                          )}
                        </TableCell>
                        <TableCell className="w-[10%]">
                          {avg !== null ? (
                            <CircularProgress score={avg} size={44} />
                          ) : (
                            <span className="text-sm text-[var(--theme-text-secondary)]">
                              N/A
                            </span>
                          )}
                        </TableCell>
                        <TableCell className="w-[50%]">
                          {renderUsecaseTags(history.usecases)}
                        </TableCell>
                        <TableCell className="w-[10%]">
                          <p className="flex items-center gap-2 justify-center">
                            {history.status !== "COMPLETED" ? (
                              <button
                                type="button"
                                className="text-[var(--theme-text)] hover:underline flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
                                onClick={() => {
                                  router.push(
                                    `/scanning?sessionId=${history.sessionId}&inputType=${history.inputType}&searchQuery=${history.searchQuery}&useCases=${history.usecases.map((u: any) => u.usecaseId).join(",")}`
                                  );
                                }}
                              >
                                <TbLoader
                                  size={20}
                                  className="mr-1 text-[var(--theme-color)]"
                                />
                                Running
                              </button>
                            ) : (
                              <button
                                type="button"
                                className="text-[var(--theme-text)] hover:underline flex items-center"
                                onClick={() => {
                                  router.push(
                                    `/dashboard?sessionId=${history.sessionId}&inputType=${history.inputType}&searchQuery=${history.searchQuery}&useCases=${history.usecases.map((u: any) => u.usecaseId).join(",")}`
                                  );
                                }}
                              >
                                <FaEye
                                  size={20}
                                  className="mr-1 text-[var(--theme-color)]"
                                />
                                View
                              </button>
                            )}
                            <button
                              type="button"
                              className="text-[var(--critical)] hover:underline flex items-center"
                              onClick={() =>
                                deleteSearchHistory(getDeleteId(history))
                              }
                            >
                              <MdOutlineDelete size={24} className="ml-4" />
                            </button>
                          </p>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          )
        ) : scheduledScans.length === 0 ? (
          emptyState("scheduled")
        ) : (
          <div className="bg-[var(--theme-card-bg)] p-2 mt-0  rounded-md rounded-tl-none">
            <ScheduledScans scheduledScans={scheduledScans} />
          </div>
        )
      }
    </div >
  );
};

export default SearchHistory;
