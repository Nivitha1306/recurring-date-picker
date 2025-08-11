// src/app/components/DatePicker.tsx
"use client";
import React from "react";
import { useRecurrence } from "../context/RecurrenceContext";

export default function DatePicker() {
  const { startDate, endDate, setStartDate, setEndDate } = useRecurrence();

  const format = (d: Date | null) => (d ? d.toISOString().slice(0, 10) : "");

  return (
    <div className="section" aria-label="date-section">
      <label htmlFor="start">Start Date</label>
      <input
        id="start"
        type="date"
        value={format(startDate)}
        onChange={(e) => setStartDate(e.target.value ? new Date(e.target.value) : null)}
      />

      <label htmlFor="end" style={{ marginTop: 8 }}>
        End Date (optional)
      </label>
      <input
        id="end"
        type="date"
        value={format(endDate)}
        onChange={(e) => setEndDate(e.target.value ? new Date(e.target.value) : null)}
      />
    </div>
  );
}
