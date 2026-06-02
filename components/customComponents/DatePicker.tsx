"use client";

import * as React from "react";
import { format, startOfMonth, endOfMonth, startOfYear, endOfYear, subDays, subMonths } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { useId, useState } from "react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { DateRange } from "react-day-picker";

type Mode = "single" | "range";

export function DatePicker({ className, selectMode = "single", selectedDate, placeholder = "Pick a date", onDateChange, showPresets = true, showCalender = true, showYears = true }: { className?: string, selectMode?: "single" | "range", selectedDate?: Date, placeholder?: string, onDateChange?: (date: Date | DateRange | any) => void, showPresets?: boolean, showCalender?: boolean, showYears?: boolean }) {
    const id = useId();
    const [mode, setMode] = useState<Mode>("single");
    const [date, setDate] = useState<Date | undefined>();
    const [range, setRange] = useState<DateRange | undefined>();
    const [expanded, setExpanded] = useState(false);
    const today = new Date();
    const presets = [
        { label: "Today", range: { from: today, to: today } },
        { label: "Yesterday", range: { from: subDays(today, 1), to: subDays(today, 1) } },
        { label: "Last 7 days", range: { from: subDays(today, 6), to: today } },
        { label: "Last 30 days", range: { from: subDays(today, 29), to: today } },
        { label: "This Month", range: { from: startOfMonth(today), to: endOfMonth(today) } },
        { label: "Last Month", range: { from: startOfMonth(subMonths(today, 1)), to: endOfMonth(subMonths(today, 1)) } },
        { label: "This Year", range: { from: startOfYear(today), to: endOfYear(today) } },
    ];

    return (
        <Popover open={expanded} onOpenChange={(open) => setExpanded(open)}>
            <PopoverTrigger asChild>
                <Button
                    id={id}
                    variant="outline"
                    className={cn(
                        "group w-full justify-between bg-background px-3 font-normal outline-offset-0 hover:bg-background focus-visible:border-ring focus-visible:outline-[3px] focus-visible:outline-ring/20",
                        !date && !range && !selectedDate && "text-muted-foreground"
                    )}
                >
                    <span className="truncate">
                        {selectMode === "single" && date
                            ? format(date, "PPP") : selectMode === "single" && selectedDate
                                ? format(selectedDate, "PPP")
                                : selectMode === "range" && range
                                    ? `${range.from ? format(range.from, "PPP") : "—"} – ${range.to ? format(range.to, "PPP") : "—"
                                    }`
                                    : placeholder}
                    </span>
                    <CalendarIcon
                        size={16}
                        strokeWidth={2}
                        className="shrink-0 text-muted-foreground/80 transition-colors group-hover:text-foreground"
                        aria-hidden="true"
                    />
                </Button>
            </PopoverTrigger>

            <PopoverContent className="w-auto max-h-[300px] overflow-y-auto p-3 space-y-3" align="start">
                {/* Presets */}
                {
                    showPresets && (
                        <Card className="p-2">
                            <div className="grid grid-cols-2 gap-2">
                                {presets.map((p) => (
                                    <Button
                                        key={p.label}
                                        variant="ghost"
                                        size="sm"
                                        className="justify-start"
                                        onClick={() => {
                                            if (mode === "single") {
                                                setDate(p.range.to);
                                            } else {
                                                setRange(p.range);
                                            }
                                        }}
                                    >
                                        {p.label}
                                    </Button>
                                ))}
                            </div>
                        </Card>
                    )
                }

                {/* Calendar */}
                {/* {
                    showCalender && (
                        <Calendar
                            mode={selectMode}
                            selected={selectMode === "single" ? date : range}
                            onSelect={selectMode === "single" ? setDate : setRange}
                            showOutsideDays
                            className="rounded-md border"
                            onDayClick={(day) => {

                                if (onDateChange) {
                                    if (selectMode === "single") {
                                        onDateChange(date ?? new Date());
                                        setExpanded(false);
                                    } else {
                                        onDateChange(range ?? { from: new Date(), to: new Date() });
                                        // If the clicked day is either the 'from' or 'to' date, let user pick another time, else close.

                                        if (range?.from && range?.to) {
                                            const isSameDay = range.from.getTime() === range.to.getTime();
                                            console.log(day.getTime(), range.from.getTime(), range.to.getTime())
                                            if (
                                                (day.getTime() === range.from.getTime() ||
                                                    day.getTime() === range.to.getTime())) {
                                                setExpanded(true);
                                            } else {
                                                setExpanded(false);
                                            }
                                        }
                                    }
                                }
                            }}
                        />
                    )
                } */}
                {
                    showCalender && (
                        selectMode === "single" ? (
                            <Calendar
                                mode="single"
                                selected={date}
                                onSelect={(selected) => {
                                    setDate(selected);
                                    if (onDateChange) {
                                        onDateChange(selected ?? new Date());
                                        setExpanded(false);
                                    }
                                }}
                                showOutsideDays
                                className="rounded-md border"
                            />
                        ) : (
                            <Calendar
                                mode="range"
                                selected={range}
                                onSelect={(selected) => {
                                    setRange(selected as any);
                                    if (onDateChange) {
                                        onDateChange(selected ?? { from: new Date(), to: new Date() });
                                        // If the selected range is complete, handle expand/close
                                        if ((selected as any)?.from && (selected as any)?.to) {
                                            const from = (selected as any).from;
                                            const to = (selected as any).to;
                                            if (from && to) {
                                                if (
                                                    (from.getTime() === to.getTime())
                                                ) {
                                                    setExpanded(true);
                                                } else {
                                                    setExpanded(false);
                                                }
                                            }
                                        }
                                    }
                                }}
                                showOutsideDays
                                className="rounded-md border"
                            />
                        )
                    )
                }

                {/* Year Selector */}
                {
                    showYears && (
                        <Card className="p-3">
                            <div className="grid grid-cols-4 gap-2">
                                {Array.from({ length: 9 }, (_, i) => today.getFullYear() - 4 + i).map(
                                    (year) => (
                                        <Button
                                            key={year}
                                            size="sm"
                                            variant="ghost"
                                            onClick={() => {
                                                const yDate = new Date(year, today.getMonth(), today.getDate());
                                                if (mode === "single") {
                                                    setDate(yDate);
                                                } else {
                                                    setRange({ from: startOfYear(yDate), to: endOfYear(yDate) });
                                                }
                                            }}
                                        >
                                            {year}
                                        </Button>
                                    )
                                )}
                            </div>
                        </Card>
                    )
                }
            </PopoverContent>
        </Popover>
    );
}
