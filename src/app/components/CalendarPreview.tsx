"use client";
import React, { useMemo } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import { useRecurrence } from "../context/RecurrenceContext";
import { generateRecurringDates } from "../utils/recurrenceUtils";

export default function CalendarPreview() {
  const { startDate, endDate, frequency, custom } = useRecurrence();

  const occurrences = useMemo(() => {
    return generateRecurringDates(startDate, endDate, frequency, custom, 60);
  }, [startDate, endDate, frequency, custom]);

  const occurrencesSet = useMemo(() => new Set(occurrences), [occurrences]);

  const tileClassName = ({ date, view }: { date: Date; view: string }) => {
    if (view === "month") {
      const d = date.toISOString().slice(0, 10);
      if (occurrencesSet.has(d)) return "highlight-day";
    }
    return null;
  };

  return (
    <div className="section" aria-label="calendar-preview">
      <label>Calendar Preview</label>
      <div style={{ marginTop: 8 }}>
        <Calendar tileClassName={tileClassName} />
      </div>
    </div>
  );
}
