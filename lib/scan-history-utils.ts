export type ScanHistoryTab = "instant" | "scheduled";

/** Detect scheduled-scan rows from mixed history payloads. */
export function isScheduledScanHistoryItem(
  item: Record<string, unknown>,
): boolean {
  if (!item || typeof item !== "object") return false;

  if (
    item.isScheduled === true ||
    item.scheduled === true ||
    item.scanType === "scheduled" ||
    item.type === "scheduled"
  ) {
    return true;
  }

  if (typeof item.scheduleId === "string" && item.scheduleId.length > 0) {
    return true;
  }

  if (
    Array.isArray(item.scheduledDates) &&
    item.scheduledDates.length > 0 &&
    !item.sessionId
  ) {
    return true;
  }

  const status = String(item.status ?? "").toUpperCase();
  if (
    (status === "SCHEDULED" || status === "PENDING" || status === "UPCOMING") &&
    (item.scheduledAt || item.nextRunAt)
  ) {
    return true;
  }

  if ((item.scheduledAt || item.nextRunAt) && !Array.isArray(item.usecases)) {
    return true;
  }

  return false;
}

export function partitionScanHistory(items: unknown[]): {
  instant: any[];
  scheduled: any[];
} {
  const instant: any[] = [];
  const scheduled: any[] = [];

  for (const raw of items) {
    if (!raw || typeof raw !== "object") continue;
    const item = raw as Record<string, unknown>;
    if (isScheduledScanHistoryItem(item)) {
      scheduled.push(raw);
    } else {
      instant.push(raw);
    }
  }

  return { instant, scheduled };
}

export function formatHistoryDate(
  raw: string | number | Date | null | undefined,
): string {
  if (!raw) return "Unknown date";
  const dateObj = new Date(raw);
  if (Number.isNaN(dateObj.getTime())) return "Invalid date";
  return dateObj.toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function getScheduleSummary(item: Record<string, unknown>): string {
  if (item.isRecurring) {
    const count =
      typeof item.frequency === "number"
        ? item.frequency
        : Array.isArray(item.scheduledDates)
          ? item.scheduledDates.length
          : undefined;
    const interval = String(item.recurrenceInterval ?? "week");
    if (count) {
      return `Every ${interval} · ${count} run${count === 1 ? "" : "s"}`;
    }
    return `Recurring · ${interval}`;
  }

  const scheduledDates = item.scheduledDates;
  const firstScheduled =
    Array.isArray(scheduledDates) && scheduledDates.length > 0
      ? scheduledDates[0]
      : undefined;
  const next = item.nextRunAt ?? item.scheduledAt ?? firstScheduled;
  return next ? `Next: ${formatHistoryDate(next as string)}` : "Scheduled";
}

export function getDeleteId(item: Record<string, unknown>): string {
  return String(item.sessionId ?? item.scheduleId ?? item.id ?? item._id ?? "");
}
