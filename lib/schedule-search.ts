export type RecurrenceInterval = "day" | "week" | "month";

export type ScheduleSearchPayload = {
  searchQuery: string;
  searchType: string;
  useCases: string[];
  scheduledAt: string;
  scheduledDates: string[];
  recurring: boolean;
  recurrenceCount?: number;
  recurrenceInterval?: RecurrenceInterval;
};

export function computeScheduledDates(
  startDate: Date,
  recurring: boolean,
  count: number,
  interval: RecurrenceInterval,
): Date[] {
  if (!recurring) {
    return [startDate];
  }

  const dates: Date[] = [];
  const safeCount = Math.max(1, Math.min(count, 365));

  for (let i = 0; i < safeCount; i++) {
    const next = new Date(startDate);
    if (interval === "day") {
      next.setDate(next.getDate() + i);
    } else if (interval === "week") {
      next.setDate(next.getDate() + i * 7);
    } else {
      next.setMonth(next.getMonth() + i);
    }
    dates.push(next);
  }

  return dates;
}

export function formatSchedulePreview(dates: Date[]): string {
  return dates
    .map((d) =>
      d.toLocaleString(undefined, {
        dateStyle: "medium",
        timeStyle: "short",
      }),
    )
    .join(" · ");
}

/** Minimum datetime-local value (now, local timezone). */
export function minScheduleDateTimeLocal(): string {
  const now = new Date();
  now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
  return now.toISOString().slice(0, 16);
}

export function parseDateTimeLocal(value: string): Date | null {
  if (!value) return null;
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}
