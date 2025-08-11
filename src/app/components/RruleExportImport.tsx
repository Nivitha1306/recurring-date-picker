"use client";
import React, { useState } from "react";
import { useRecurrence } from "../context/RecurrenceContext";
import { generateRRule, parseRRule } from "../utils/rruleUtils";
import { RRule } from "rrule";

interface WeekdayLike {
  weekday: number;
  n?: number;
}

export default function RruleExportImport() {
  const { startDate, frequency: currentFrequency, custom, setStartDate, setEndDate, setFrequency, setCustom } = useRecurrence();
  const [importText, setImportText] = useState("");
  const [message, setMessage] = useState<string | null>(null);

  const handleExport = async () => {
    if (!startDate) {
      setMessage("Pick a start date first.");
      return;
    }
    const ruleString = generateRRule({ startDate, frequency: currentFrequency, custom });
    try {
      await navigator.clipboard.writeText(ruleString);
      setMessage("RRULE copied to clipboard.");
    } catch {
      setMessage("RRULE (copy failed) — " + ruleString);
    }
  };

  function isWeekdayLike(obj: unknown): obj is WeekdayLike {
    if (obj && typeof obj === "object") {
      const o = obj as Record<string, unknown>;
      return typeof o["weekday"] === "number" || typeof o["n"] === "number";
    }
    return false;
  }

  const handleImport = () => {
    try {
      const parsed = parseRRule(importText);

      const freqMap: Record<number, "daily" | "weekly" | "monthly" | "yearly"> = {
        [RRule.DAILY]: "daily",
        [RRule.WEEKLY]: "weekly",
        [RRule.MONTHLY]: "monthly",
        [RRule.YEARLY]: "yearly",
      };

      const newFrequency = freqMap[(parsed.freq as number) ?? 0] ?? "daily";
      setFrequency(newFrequency);

      if (parsed.dtstart) setStartDate(new Date(parsed.dtstart as string));
      if (parsed.until) setEndDate(new Date(parsed.until as string));
      if (parsed.interval) setCustom({ interval: parsed.interval as number });

      const byweekday = parsed.byweekday;
      if (byweekday) {
        const arr = Array.isArray(byweekday) ? byweekday : [byweekday];
        const hasNth = arr.some(
          (x) => isWeekdayLike(x) && typeof (x as WeekdayLike).n === "number"
        );

        if (hasNth) {
          const first = arr[0] as WeekdayLike;
          const weekdayIndex = ((first.weekday + 1) % 7);
          setCustom({ monthlyNth: first.n, monthlyWeekday: weekdayIndex });
        } else {
          const days = arr
            .map((x) => (isWeekdayLike(x) && typeof x.weekday === "number" ? ((x.weekday + 1) % 7) : null))
            .filter((v): v is number => v !== null);
          setCustom({ daysOfWeek: days });
        }
      }

      setMessage("RRULE imported.");
    } catch (err) {
      console.error(err);
      setMessage("Failed to parse RRULE. Ensure it's a valid RRULE string.");
    }
  };

  return (
    <div style={{ marginTop: 10 }}>
      <button className="btn" type="button" onClick={handleExport} aria-label="Export RRULE">
        Copy RRULE
      </button>

      <div style={{ marginTop: 8 }}>
        <label htmlFor="rruleImport">Import RRULE</label>
        <textarea
          id="rruleImport"
          value={importText}
          onChange={(e) => setImportText(e.target.value)}
          placeholder="Paste RRULE here (e.g. RRULE:FREQ=MONTHLY;...)"
          style={{ width: "100%", minHeight: 72, padding: 8, borderRadius: 8, border: "1px solid #e6eefb" }}
        />
        <div style={{ marginTop: 6 }}>
          <button className="btn" type="button" onClick={handleImport} aria-label="Import RRULE">
            Import RRULE
          </button>
        </div>
        {message && <p style={{ marginTop: 8, color: "#6b7280" }}>{message}</p>}
      </div>
    </div>
  );
}
