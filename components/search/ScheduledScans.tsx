"use client";

import React, { useEffect, useState } from "react";
import { CalendarClock, Globe, RotateCw, CheckCircle2, Clock, XCircle } from "lucide-react";
import { TbShieldCog } from "react-icons/tb";
import { LuIdCard } from "react-icons/lu";
import { MdOutlineDelete } from "react-icons/md";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { FaEye } from "react-icons/fa";

type ScheduledScanItem = {
  id: string;
  title: string;
  domain: string;
  status: "ACTIVE" | "PAUSED" | "COMPLETED" | "CANCELLED";
  scheduledAt: string;
  recurring: boolean;
  recurrenceInterval?: "day" | "week" | "month";
  recurrenceCount?: number;
  totalRuns: number;
  completedRuns: number;
  useCases: { id: string; name: string }[];
  runs: { date: string; status: "completed" | "running" | "pending" | "failed" }[];
};

const DUMMY_DATA: ScheduledScanItem[] = [
  {
    id: "sched-1",
    title: "Weekly Infoseck2k Scan",
    domain: "infoseck2k.com",
    status: "ACTIVE",
    scheduledAt: "2026-05-26T09:00:00Z",
    recurring: true,
    recurrenceInterval: "week",
    recurrenceCount: 4,
    totalRuns: 4,
    completedRuns: 2,
    useCases: [
      { id: "credential_exposure", name: "Credential Exposure & Identity Leakage" },
      { id: "spoofed_domains", name: "Spoofed Domain & Brand Impersonation Risk" },
    ],
    runs: [
      { date: "2026-05-12T09:00:00Z", status: "completed" },
      { date: "2026-05-19T09:00:00Z", status: "completed" },
      { date: "2026-05-26T09:00:00Z", status: "pending" },
      { date: "2026-06-02T09:00:00Z", status: "pending" },
    ],
  },
  {
    id: "sched-2",
    title: "Daily Sclowy Check",
    domain: "sclowy.com",
    status: "ACTIVE",
    scheduledAt: "2026-05-25T06:00:00Z",
    recurring: true,
    recurrenceInterval: "day",
    recurrenceCount: 7,
    totalRuns: 7,
    completedRuns: 5,
    useCases: [
      { id: "credential_exposure", name: "Credential Exposure & Identity Leakage" },
    ],
    runs: [
      { date: "2026-05-19T06:00:00Z", status: "completed" },
      { date: "2026-05-20T06:00:00Z", status: "completed" },
      { date: "2026-05-21T06:00:00Z", status: "completed" },
      { date: "2026-05-22T06:00:00Z", status: "completed" },
      { date: "2026-05-23T06:00:00Z", status: "completed" },
      { date: "2026-05-24T06:00:00Z", status: "running" },
      { date: "2026-05-25T06:00:00Z", status: "pending" },
    ],
  },
  {
    id: "sched-3",
    title: "Monthly HKJC Audit",
    domain: "hkjc.com",
    status: "COMPLETED",
    scheduledAt: "2026-04-01T10:00:00Z",
    recurring: true,
    recurrenceInterval: "month",
    recurrenceCount: 3,
    totalRuns: 3,
    completedRuns: 3,
    useCases: [
      { id: "threat_actor_infrastructure_mapping", name: "Threat Actor Infrastructure Mapping" },
    ],
    runs: [
      { date: "2026-04-01T10:00:00Z", status: "completed" },
      { date: "2026-05-01T10:00:00Z", status: "completed" },
      { date: "2026-06-01T10:00:00Z", status: "completed" },
    ],
  },
  {
    id: "sched-4",
    title: "One-time Google Scan",
    domain: "google.com",
    status: "COMPLETED",
    scheduledAt: "2026-05-20T14:00:00Z",
    recurring: false,
    totalRuns: 1,
    completedRuns: 1,
    useCases: [
      { id: "spoofed_domains", name: "Spoofed Domain & Brand Impersonation Risk" },
      { id: "threat_actor_infrastructure_mapping", name: "Threat Actor Infrastructure Mapping" },
    ],
    runs: [{ date: "2026-05-20T14:00:00Z", status: "completed" }],
  },
  {
    id: "sched-5",
    title: "Bi-weekly Example Corp",
    domain: "example-corp.io",
    status: "CANCELLED",
    scheduledAt: "2026-05-18T08:30:00Z",
    recurring: true,
    recurrenceInterval: "week",
    recurrenceCount: 6,
    totalRuns: 6,
    completedRuns: 1,
    useCases: [
      { id: "credential_exposure", name: "Credential Exposure & Identity Leakage" },
    ],
    runs: [
      { date: "2026-05-18T08:30:00Z", status: "completed" },
      { date: "2026-05-25T08:30:00Z", status: "failed" },
      { date: "2026-06-01T08:30:00Z", status: "pending" },
      { date: "2026-06-08T08:30:00Z", status: "pending" },
      { date: "2026-06-15T08:30:00Z", status: "pending" },
      { date: "2026-06-22T08:30:00Z", status: "pending" },
    ],
  },
];

const mockData = [
  {
    "scheduledTaskId": "2ec2db0f3fbf4cc4852d2a6e69c2eb85",
    "searchQuery": "infoseck2k.com",
    "searchType": "domain",
    "useCases": [
      "credential_exposure"
    ],
    "startDate": 1780384680000,
    "untilDate": 1780644180000,
    "repeatCount": 2,
    "repeatUnit": "week",
    "frequency": 2,
    "frequencyUnit": "week",
    "isRecurring": true,
    "nextRunAt": 1780384680000,
    "lastRunAt": null,
    "runCount": 0,
    "status": "ACTIVE",
    "company_logo_url": "https://img.logo.dev/infoseck2k.com?token=pk_TSdhf4CaQqavXK4uq6O4_A&size=64&format=webp&retina=true",
    "createdAt": 1779867024450,
    "updatedAt": 1779867024450,
    "runHistory": [
      {
        "id": 1,
        "scheduledTaskId": "ae3fdb5bd8d74dffa56da614ba155193",
        "sessionMapperId": "c2590e989823412c9e24b4874c77fa20",
        "runNumber": 1,
        "status": "COMPLETED",
        "triggeredAt": 1779784020011,
        "completedAt": 1779784231054
      }
    ]
  },
  {
    "scheduledTaskId": "5545daf7cb314cf9ab16c254285e8bcc",
    "searchQuery": "sclowy.com",
    "searchType": "domain",
    "useCases": [
      "credential_exposure"
    ],
    "startDate": 1779872460000,
    "untilDate": 1780736460000,
    "repeatCount": 2,
    "repeatUnit": "week",
    "frequency": 2,
    "frequencyUnit": "week",
    "isRecurring": true,
    "nextRunAt": 1779872460000,
    "lastRunAt": null,
    "runCount": 0,
    "status": "ACTIVE",
    "company_logo_url": "https://img.logo.dev/sclowy.com?token=pk_TSdhf4CaQqavXK4uq6O4_A&size=64&format=webp&retina=true",
    "createdAt": 1779786205266,
    "updatedAt": 1779786205266
  },
  {
    "scheduledTaskId": "ae3fdb5bd8d74dffa56da614ba155193",
    "searchQuery": "infoseck2k.com",
    "searchType": "domain",
    "useCases": [
      "spoofed_domains"
    ],
    "startDate": 1779784020000,
    "untilDate": 1779870420000,
    "repeatCount": 2,
    "repeatUnit": "week",
    "frequency": 2,
    "frequencyUnit": "week",
    "isRecurring": true,
    "nextRunAt": null,
    "lastRunAt": 1779784020011,
    "runCount": 1,
    "status": "COMPLETED",
    "company_logo_url": "https://img.logo.dev/infoseck2k.com?token=pk_TSdhf4CaQqavXK4uq6O4_A&size=64&format=webp&retina=true",
    "createdAt": 1779697797229,
    "updatedAt": 1779784020040
  },
  {
    "scheduledTaskId": "71a42b59a1d7437c82a2738f727db855",
    "searchQuery": "sclowy.com",
    "searchType": "domain",
    "useCases": [
      "credential_exposure"
    ],
    "startDate": 1779542580000,
    "untilDate": null,
    "repeatCount": 2,
    "repeatUnit": "week",
    "frequency": 2,
    "frequencyUnit": "week",
    "isRecurring": true,
    "nextRunAt": null,
    "lastRunAt": null,
    "runCount": 0,
    "status": "CANCELLED",
    "company_logo_url": "https://img.logo.dev/sclowy.com?token=pk_TSdhf4CaQqavXK4uq6O4_A&size=64&format=webp&retina=true",
    "createdAt": 1779369928400,
    "updatedAt": 1779373097519
  },
  {
    "scheduledTaskId": "40690b01b1aa491d89a25e2002bfaa0e",
    "searchQuery": "sclowy.com",
    "searchType": "domain",
    "useCases": [
      "spoofed_domains"
    ],
    "startDate": 1779452580000,
    "untilDate": null,
    "repeatCount": 2,
    "repeatUnit": "week",
    "frequency": 2,
    "frequencyUnit": "week",
    "isRecurring": true,
    "nextRunAt": null,
    "lastRunAt": null,
    "runCount": 0,
    "status": "CANCELLED",
    "company_logo_url": "https://img.logo.dev/sclowy.com?token=pk_TSdhf4CaQqavXK4uq6O4_A&size=64&format=webp&retina=true",
    "createdAt": 1779366562511,
    "updatedAt": 1779370042490
  }
]


function getStatusBadge(status: ScheduledScanItem["status"]) {
  const map = {
    ACTIVE: { label: "Active", cls: "scheduled-badge-active" },
    PAUSED: { label: "Paused", cls: "scheduled-badge-paused" },
    COMPLETED: { label: "Completed", cls: "scheduled-badge-completed" },
    CANCELLED: { label: "Cancelled", cls: "scheduled-badge-cancelled" },
  };
  const { label, cls } = map[status];
  return <span className={`scheduled-badge ${cls}`}>{label}</span>;
}

function getRunStatusIcon(status: string) {
  switch (status) {
    case "COMPLETED":
      return <CheckCircle2 size={14} className="text-emerald-500" />;
    case "RUNNING":
      return <RotateCw size={14} className="text-[var(--theme-color)] animate-spin" />;
    case "FAILED":
      return <XCircle size={14} className="text-[var(--critical)]" />;
    default:
      return <Clock size={14} className="text-[var(--theme-text-secondary)]" />;
  }
}

function formatDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
}

function formatDateTime(iso: string) {
  const d = new Date(iso);
  return d.toLocaleString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function getFaviconUrl(domain: string) {
  if (!domain?.trim()) return "/icon/globe-search.svg";
  return `https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain)}&sz=64`;
}

const ScheduledScans = () => {
  // const data: ScheduledScanItem[] = DUMMY_DATA;
  const [selectedId, setSelectedId] = useState<string>("");
  const [scheduledScans, setScheduledScans] = useState<any[]>([]);
  const router = useRouter();

  const getScheduledScans = async () => {
    try {
      const scheduledRes = await fetch("/api/getScheduledScans");
      const scheduledData = await scheduledRes.json();

      if (scheduledRes.ok) {
        setScheduledScans(scheduledData?.data ?? []);
      } else {
        console.error(scheduledData?.error || "Failed to get scheduled scans");
      }
    } catch (error) {
      console.error(error || "Failed to get scheduled scans");
    } finally {
      // setHistoryLoading(false);
    }
  };

  useEffect(() => {
    setSelectedId(scheduledScans[0]?.scheduledTaskId ?? "");
  }, [scheduledScans]);

  useEffect(() => {
    getScheduledScans();
  }, []);

  if (scheduledScans.length === 0) return null;

  const selected = scheduledScans.find((s) => s.scheduledTaskId === selectedId) ?? scheduledScans[0];

  return (
    <div className="scheduled-scans-container ">
      {/* Left: list */}
      <div className="scheduled-scans-list">
        {scheduledScans.map((scheduledScan) => (
          <button
            key={scheduledScan.scheduledTaskId}
            type="button"
            className={`scheduled-scans-list-item ${scheduledScan.scheduledTaskId === selectedId ? "active" : ""}`}
            onClick={() => setSelectedId(scheduledScan.scheduledTaskId)}
          >
            <span className="scheduled-scans-list-favicon">
              <Image
                src={getFaviconUrl(scheduledScan.searchQuery)}
                alt=""
                width={22}
                height={22}
                unoptimized
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = "/icon/globe-search.svg";
                }}
              />
            </span>
            <span className="scheduled-scans-list-text">
              <span className="scheduled-scans-list-title">{scheduledScan.searchQuery}</span>
              <span className="scheduled-scans-list-domain">{scheduledScan.searchQuery}</span>
            </span>
            {getStatusBadge(scheduledScan.status)}
          </button>
        ))}
      </div>

      {/* Right: detail */}
      {selected && (
        <div className="scheduled-scans-detail">
          <div className="scheduled-scans-detail-header">
            <div className="flex items-center gap-3">
              <span className="scheduled-scans-detail-favicon">
                <Image
                  src={getFaviconUrl(selected.searchQuery)}
                  alt=""
                  width={28}
                  height={28}
                  unoptimized
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = "/icon/globe-search.svg";
                  }}
                />
              </span>
              <div>
                <h3 className="scheduled-scans-detail-title">{selected.searchQuery}</h3>
                <p className="scheduled-scans-detail-domain">{selected.searchQuery}</p>
              </div>
            </div>
            {getStatusBadge(selected.status)}
          </div>

          {/* Meta grid */}
          <div className="scheduled-scans-detail-grid">
            <div className="scheduled-scans-detail-card">
              <span className="scheduled-scans-detail-card-label">Scheduled At</span>
              <span className="scheduled-scans-detail-card-value">{formatDateTime(selected.startDate)}</span>
            </div>
            <div className="scheduled-scans-detail-card">
              <span className="scheduled-scans-detail-card-label">Recurrence</span>
              <span className="scheduled-scans-detail-card-value">
                {selected.isRecurring
                  ? `Every ${selected.repeatUnit} × ${selected.repeatCount}`
                  : "One-time"}
              </span>
            </div>
            <div className="scheduled-scans-detail-card">
              <span className="scheduled-scans-detail-card-label">Progress</span>
              <span className="scheduled-scans-detail-card-value">
                {selected.runCount} / {selected.totalRuns} runs
              </span>
            </div>
          </div>

          {/* Use cases */}
          <div className="scheduled-scans-detail-section">
            <h4 className="scheduled-scans-detail-section-title">Use Cases</h4>
            <div className="scheduled-scans-detail-usecases">
              {selected.useCases.map((uc: string) => (
                <span key={uc} className="scheduled-scans-detail-usecase-tag">
                  {uc === "spoofed_domains" ? (
                    <Globe size={14} className="text-[#dd8b47]" />
                  ) : uc === "threat_actor_infrastructure_mapping" ? (
                    <TbShieldCog size={14} className="text-[#5e68f0]" />
                  ) : (
                    <LuIdCard size={14} className="text-[var(--theme-color)]" />
                  )}
                  {uc === "spoofed_domains" ? "Spoofed Domain & Brand Impersonation Risk" : uc === "infrastructure" ? "Threat Actor Infrastructure Mapping" : uc === "credential_exposure" ? "Credential Exposure & Identity Leakage" : "Unknown"}
                </span>
              ))}
            </div>
          </div>

          {/* Run history */}
          <div className="scheduled-scans-detail-section">
            <h4 className="scheduled-scans-detail-section-title">Run History</h4>
            <div className="scheduled-scans-runs-list">
              {
                selected?.runHistory?.length === 0 && (
                  <div className="scheduled-scans-run-item">
                    Runs will appear here after the first run.
                  </div>
                )
              }
              {selected?.runHistory?.map((run: any, idx: number) => (
                <div key={idx} className="scheduled-scans-run-item">
                  <span className="flex items-center gap-2 flex-1">
                    {getRunStatusIcon(run.status)}
                    <span className="scheduled-scans-run-date">{formatDateTime(run.triggeredAt)}</span>
                  </span>
                  <span>
                    <button type="button" className="scheduled-scans-run-view-button text-[var(--theme-color)] hover:underline flex items-center gap-1"
                      onClick={() => router.push(`/dashboard?sessionId=${run.sessionMapperId}&inputType=domain&searchQuery=${selected.searchQuery}&useCases=${selected.useCases.map((uc: string) => uc).join(",")}`)}>
                      <FaEye size={16} />
                      <span className="text-[12px]">Dashboard</span>
                    </button>
                  </span>
                  <span className={`scheduled-scans-run-status scheduled-scans-run-status--${run?.status?.toLowerCase()}`}>
                    {run.status === "COMPLETED" ? "Completed" : run.status === "RUNNING" ? "Running" : run.status === "FAILED" ? "Failed" : "Pending"}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ScheduledScans;
