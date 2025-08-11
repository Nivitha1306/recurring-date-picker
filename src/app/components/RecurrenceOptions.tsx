// src/app/components/RecurrenceOptions.tsx
"use client";
import React, { useMemo } from "react";
import { useRecurrence, Frequency } from "../context/RecurrenceContext";

const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function RecurrenceOptions() {
  const { frequency, setFrequency, custom, setCustom } = useRecurrence();

  const tabList = useMemo(() => (["daily", "weekly", "monthly", "yearly"] as Frequency[]), []);

  const toggleWeekday = (i: number) => {
    setCustom((prev) => {
      const present = prev.daysOfWeek.includes(i);
      return { ...prev, daysOfWeek: present ? prev.daysOfWeek.filter((d) => d !== i) : [...prev.daysOfWeek, i] };
    });
  };

  return (
    <div className="section" aria-label="recurrence-section">
      <div className="tabs" role="tablist" aria-label="Frequency">
        {tabList.map((t) => (
          <button key={t} className={`tab ${frequency === t ? "active" : ""}`} onClick={() => setFrequency(t)} aria-pressed={frequency === t}>
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      <div style={{ marginTop: 8 }}>
        <label htmlFor="interval">Every</label>
        <input id="interval" type="number" min={1} value={custom.interval} onChange={(e) => setCustom({ interval: Math.max(1, Number(e.target.value) || 1) })} />
      </div>

      {frequency === "weekly" && (
        <>
          <label style={{ marginTop: 8 }}>Days</label>
          <div className="weekdays" role="group" aria-label="Select weekdays">
            {weekdays.map((d, i) => {
              const active = custom.daysOfWeek.includes(i);
              return (
                <button
                  key={d}
                  role="checkbox"
                  aria-checked={active}
                  tabIndex={0}
                  className={`day-pill ${active ? "active" : ""}`}
                  onClick={() => toggleWeekday(i)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      toggleWeekday(i);
                    }
                  }}
                  aria-label={`Toggle ${d}`}
                >
                  {d.slice(0, 2)}
                </button>
              );
            })}
          </div>
        </>
      )}

      {frequency === "monthly" && (
        <>
          <label style={{ marginTop: 8 }}>Pattern</label>
          <div style={{ display: "flex", gap: 8 }}>
            <select value={custom.monthlyNth ?? ""} onChange={(e) => setCustom({ monthlyNth: e.target.value ? Number(e.target.value) : null })}>
              <option value="">Choose</option>
              <option value="1">First</option>
              <option value="2">Second</option>
              <option value="3">Third</option>
              <option value="4">Fourth</option>
              <option value="5">Fifth</option>
            </select>

            <select value={custom.monthlyWeekday ?? ""} onChange={(e) => setCustom({ monthlyWeekday: e.target.value ? Number(e.target.value) : null })}>
              <option value="">Weekday</option>
              {weekdays.map((d, idx) => (
                <option key={d} value={idx}>
                  {d}
                </option>
              ))}
            </select>
          </div>
          <p className="small-muted">e.g. &quot;Second Tuesday&quot; style</p>
        </>
      )}
    </div>
  );
}


