"use client";

import React, { useState } from "react";
import { CalendarClock, Globe, RotateCw, CheckCircle2, Clock, XCircle } from "lucide-react";
import { TbShieldCog } from "react-icons/tb";
import { LuIdCard } from "react-icons/lu";
import { MdOutlineDelete } from "react-icons/md";
import Image from "next/image";

type ScheduledScanItem = {
  id: string;
  title: string;
  domain: string;
  status: "active" | "paused" | "completed" | "cancelled";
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
    status: "active",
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
    status: "active",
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
    status: "completed",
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
    status: "completed",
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
    status: "cancelled",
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

function getStatusBadge(status: ScheduledScanItem["status"]) {
  const map = {
    active: { label: "Active", cls: "scheduled-badge-active" },
    paused: { label: "Paused", cls: "scheduled-badge-paused" },
    completed: { label: "Completed", cls: "scheduled-badge-completed" },
    cancelled: { label: "Cancelled", cls: "scheduled-badge-cancelled" },
  };
  const { label, cls } = map[status];
  return <span className={`scheduled-badge ${cls}`}>{label}</span>;
}

function getRunStatusIcon(status: string) {
  switch (status) {
    case "completed":
      return <CheckCircle2 size={14} className="text-emerald-500" />;
    case "running":
      return <RotateCw size={14} className="text-[var(--theme-color)] animate-spin" />;
    case "failed":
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

const ScheduledScans = ({ scheduledScans }: { scheduledScans: any[] }) => {
  const data: ScheduledScanItem[] = DUMMY_DATA;
  const [selectedId, setSelectedId] = useState<string>(data[0]?.id ?? "");

  const selected = data.find((s) => s.id === selectedId) ?? data[0];

  if (data.length === 0) return null;

  return (
    <div className="scheduled-scans-container">
      {/* Left: list */}
      <div className="scheduled-scans-list">
        {data.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`scheduled-scans-list-item ${item.id === selectedId ? "active" : ""}`}
            onClick={() => setSelectedId(item.id)}
          >
            <span className="scheduled-scans-list-favicon">
              <Image
                src={getFaviconUrl(item.domain)}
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
              <span className="scheduled-scans-list-title">{item.title}</span>
              <span className="scheduled-scans-list-domain">{item.domain}</span>
            </span>
            {getStatusBadge(item.status)}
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
                  src={getFaviconUrl(selected.domain)}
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
                <h3 className="scheduled-scans-detail-title">{selected.title}</h3>
                <p className="scheduled-scans-detail-domain">{selected.domain}</p>
              </div>
            </div>
            {getStatusBadge(selected.status)}
          </div>

          {/* Meta grid */}
          <div className="scheduled-scans-detail-grid">
            <div className="scheduled-scans-detail-card">
              <span className="scheduled-scans-detail-card-label">Scheduled At</span>
              <span className="scheduled-scans-detail-card-value">{formatDateTime(selected.scheduledAt)}</span>
            </div>
            <div className="scheduled-scans-detail-card">
              <span className="scheduled-scans-detail-card-label">Recurrence</span>
              <span className="scheduled-scans-detail-card-value">
                {selected.recurring
                  ? `Every ${selected.recurrenceInterval} × ${selected.recurrenceCount}`
                  : "One-time"}
              </span>
            </div>
            <div className="scheduled-scans-detail-card">
              <span className="scheduled-scans-detail-card-label">Progress</span>
              <span className="scheduled-scans-detail-card-value">
                {selected.completedRuns} / {selected.totalRuns} runs
              </span>
            </div>
          </div>

          {/* Use cases */}
          <div className="scheduled-scans-detail-section">
            <h4 className="scheduled-scans-detail-section-title">Use Cases</h4>
            <div className="scheduled-scans-detail-usecases">
              {selected.useCases.map((uc) => (
                <span key={uc.id} className="scheduled-scans-detail-usecase-tag">
                  {uc.id === "spoofed_domains" ? (
                    <Globe size={14} className="text-[#dd8b47]" />
                  ) : uc.id === "threat_actor_infrastructure_mapping" ? (
                    <TbShieldCog size={14} className="text-[#5e68f0]" />
                  ) : (
                    <LuIdCard size={14} className="text-[var(--theme-color)]" />
                  )}
                  {uc.name}
                </span>
              ))}
            </div>
          </div>

          {/* Run history */}
          <div className="scheduled-scans-detail-section">
            <h4 className="scheduled-scans-detail-section-title">Run History</h4>
            <div className="scheduled-scans-runs-list">
              {selected.runs.map((run, idx) => (
                <div key={idx} className="scheduled-scans-run-item">
                  <span className="flex items-center gap-2">
                    {getRunStatusIcon(run.status)}
                    <span className="scheduled-scans-run-date">{formatDateTime(run.date)}</span>
                  </span>
                  <span className={`scheduled-scans-run-status scheduled-scans-run-status--${run.status}`}>
                    {run.status.charAt(0).toUpperCase() + run.status.slice(1)}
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
