"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { showToast } from "@/components/customComponents/toast";
import {
  IoCheckmarkCircleOutline,
  IoCloseCircleOutline,
} from "react-icons/io5";
import { formatDomain, validateSearchQuery } from "@/lib/domain-utils";
import {
  computeScheduledDates,
  formatSchedulePreview,
  minScheduleDateTimeLocal,
  parseDateTimeLocal,
  type RecurrenceInterval,
} from "@/lib/schedule-search";

type ScheduleSearchModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialDomain: string;
  inputType: string;
  useCases: string[];
  onScheduled?: () => void;
};

const ScheduleSearchModal = ({
  open,
  onOpenChange,
  initialDomain,
  inputType,
  useCases,
  onScheduled,
}: ScheduleSearchModalProps) => {
  const [domain, setDomain] = useState(initialDomain);
  const [title, setTitle] = useState("");
  const [scheduleAt, setScheduleAt] = useState("");
  const [recurring, setRecurring] = useState(false);
  const [recurrenceCount, setRecurrenceCount] = useState(2);
  const [recurrenceInterval, setRecurrenceInterval] =
    useState<RecurrenceInterval>("week");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [untilDate, setUntilDate] = useState("");

  useEffect(() => {
    if (open) {
      setDomain(initialDomain);
      setTitle("");
      setScheduleAt("");
      setRecurring(false);
      setRecurrenceCount(2);
      setRecurrenceInterval("week");
      setUntilDate("");
    }
  }, [open, initialDomain]);

  const scheduledDates = useMemo(() => {
    const start = parseDateTimeLocal(scheduleAt);
    if (!start) return [];
    return computeScheduledDates(
      start,
      recurring,
      recurrenceCount,
      recurrenceInterval
    );
  }, [scheduleAt, recurring, recurrenceCount, recurrenceInterval]);

  const handleSubmit = async () => {
    const formattedQuery = formatDomain(domain);
    const { valid, message } = validateSearchQuery(formattedQuery, inputType);
    if (!valid) {
      showToast(message, {
        type: "custom",
        jsx: (
          <div className="flex justify-center items-center w-[250px]">
            {message}
          </div>
        ),
        icon: null,
      });
      return;
    }
    const startDate = parseDateTimeLocal(scheduleAt);
    if (!startDate) {
      showToast("Please select a date and time to schedule", {
        type: "error",
        icon: <IoCloseCircleOutline className="text-2xl text-red-500" />,
      });
      return;
    }

    if (startDate.getTime() <= Date.now()) {
      showToast("Scheduled time must be in the future", {
        type: "error",
        icon: <IoCloseCircleOutline className="text-2xl text-red-500" />,
      });
      return;
    }

    if (recurring && recurrenceCount < 1) {
      showToast("Number of times must be at least 1", {
        type: "error",
        icon: <IoCloseCircleOutline className="text-2xl text-red-500" />,
      });
      return;
    }

    const dates = computeScheduledDates(
      startDate,
      recurring,
      recurrenceCount,
      recurrenceInterval
    );

    const payload = {
      title: title,
      searchQuery: formattedQuery,
      searchType: inputType,
      useCases,
      // scheduledAt: dates[0].toISOString(),
      // scheduledDates: dates.map((d) => d.toISOString()),
      startDate: dates[0].getTime(),

      repeatCount: recurrenceCount,
      repeatUnit: recurrenceInterval,
      untilDate: untilDate ? new Date(untilDate).getTime() : null,
      // recurring,
      // ...(recurring
      //   ? {
      //     recurrenceCount,
      //     recurrenceInterval,
      //   }
      //   : {}),
    };

    try {
      setIsSubmitting(true);
      const response = await fetch("/api/scheduleSearch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await response.json();

      if (response.ok) {
        showToast(
          recurring
            ? `Search scheduled (${dates.length} runs)`
            : "Search scheduled successfully",
          {
            type: "success",
            icon: (
              <IoCheckmarkCircleOutline className="text-2xl text-green-500" />
            ),
          }
        );
        onOpenChange(false);
        onScheduled?.();
      } else {
        showToast(data?.error || "Failed to schedule search", {
          type: "error",
          icon: <IoCloseCircleOutline className="text-2xl text-red-500" />,
        });
      }
    } catch (error) {
      showToast(
        error instanceof Error ? error.message : "Error scheduling search",
        {
          type: "error",
          icon: <IoCloseCircleOutline className="text-2xl text-red-500" />,
        }
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="schedule-search-dialog sm:max-w-[480px] md:max-w-[580px] border border-[var(--table-border)] bg-[var(--theme-card-bg)] text-[var(--theme-text)]">
        <DialogHeader>
          <DialogTitle className="text-[var(--theme-text)]">
            Schedule search
          </DialogTitle>
          <DialogDescription className="text-[var(--theme-text-secondary)]">
            Run this scan automatically at the chosen time. With recurring
            enabled, scans repeat on the same schedule (e.g. 2 × week = today
            and the same day next week).
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-4 py-2">
          <div className="grid gap-2">
            <Label htmlFor="schedule-title" className="text-[var(--theme-text)]">
              Title
            </Label>
            <input
              id="schedule-title"
              type="text"
              className="schedule-modal-input"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Weekly Scan"
              disabled={isSubmitting}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="schedule-domain" className="text-[var(--theme-text)]">
              Domain
            </Label>
            <input
              id="schedule-domain"
              type="text"
              className="schedule-modal-input"
              value={domain}
              onChange={(e) => setDomain(e.target.value)}
              placeholder="example.com"
              disabled={isSubmitting}
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="schedule-at" className="text-[var(--theme-text)]">
              Start Date & Time
            </Label>
            <input
              id="schedule-at"
              type="datetime-local"
              className="schedule-modal-input"
              value={scheduleAt}
              min={minScheduleDateTimeLocal()}
              onChange={(e) => setScheduleAt(e.target.value)}
              disabled={isSubmitting}
            />
          </div>

          <div className="flex items-center gap-3">
            <Checkbox
              id="schedule-recurring"
              checked={recurring}
              onCheckedChange={(checked) => setRecurring(checked === true)}
              disabled={isSubmitting}
              className="border-[var(--table-border)] data-[state=checked]:bg-[var(--theme-color)] data-[state=checked]:border-[var(--theme-color)]"
            />
            <Label
              htmlFor="schedule-recurring"
              className="cursor-pointer text-[var(--theme-text)] font-normal"
            >
              Recurring
            </Label>
          </div>

          {recurring && (
            <div>
              <div className="grid grid-cols-2 gap-3">
                <div className="grid gap-2">
                  <Label
                    htmlFor="recurrence-count"
                    className="text-[var(--theme-text)]"
                  >
                    Repeat every
                  </Label>
                  <input
                    id="recurrence-count"
                    type="number"
                    min={1}
                    max={365}
                    className="schedule-modal-input"
                    value={recurrenceCount}
                    onChange={(e) =>
                      setRecurrenceCount(
                        Math.max(1, parseInt(e.target.value, 10) || 1)
                      )
                    }
                    disabled={isSubmitting}
                  />
                </div>
                <div className="grid gap-2">
                  <Label className="text-[var(--theme-text)] mb-3"></Label>
                  <Select
                    value={recurrenceInterval}
                    onValueChange={(v) =>
                      setRecurrenceInterval(v as RecurrenceInterval)
                    }
                    disabled={isSubmitting}
                  >
                    <SelectTrigger className="schedule-modal-input h-auto py-3 rounded-full border border-[var(--table-border)] bg-[var(--table-header-bg)]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-[var(--theme-card-bg)] text-[var(--theme-text)] border border-[var(--table-border)]">
                      <SelectItem value="day">Days</SelectItem>
                      <SelectItem value="week">Weeks</SelectItem>
                      <SelectItem value="month">Months</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label
                    htmlFor="recurrence-count"
                    className="text-[var(--theme-text)]"
                  >
                    Until (optional)
                  </Label>
                  <input
                    id="until-date"
                    type="datetime-local" //YYYY-MM-DDTHH:mm:ss.sssZ (UTC)
                    className="schedule-modal-input"
                    value={untilDate}
                    min={scheduleAt}
                    placeholder="YYYY-MM-DDTHH:mm:ss.sssZ"
                    pattern="\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z"
                    onChange={(e) => setUntilDate(e.target.value)}
                    disabled={isSubmitting}
                  />

                </div>
              </div>
            </div>

          )}

          {scheduledDates.length > 0 && (
            <p className="text-xs text-[var(--theme-text-secondary)] rounded-lg border border-[var(--table-border)] bg-[var(--table-header-bg)] px-3 py-2">
              <span className="font-medium text-[var(--theme-text)]">
                Planned runs:{" "}
              </span>
              {formatSchedulePreview(scheduledDates)}
            </p>
          )}
        </div>

        <DialogFooter className="gap-2 sm:gap-2">
          <button
            type="button"
            className="schedule-modal-btn schedule-modal-btn-secondary"
            onClick={() => onOpenChange(false)}
            disabled={isSubmitting}
          >
            Cancel
          </button>
          <button
            type="button"
            className="schedule-modal-btn schedule-modal-btn-primary"
            onClick={handleSubmit}
            disabled={isSubmitting}
          >
            {isSubmitting ? "Scheduling…" : "Confirm schedule"}
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ScheduleSearchModal;
