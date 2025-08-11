// src/app/context/RecurrenceContext.tsx
"use client";

import React, { createContext, useContext, useEffect, useState, ReactNode } from "react";

export type Frequency = "daily" | "weekly" | "monthly" | "yearly";

export type CustomRecurrence = {
  interval: number;
  daysOfWeek: number[];
  monthlyNth: number | null;
  monthlyWeekday: number | null;
};

export type RecurrenceContextType = {
  startDate: Date | null;
  endDate: Date | null;
  frequency: Frequency;
  custom: CustomRecurrence;
  setStartDate: (d: Date | null) => void;
  setEndDate: (d: Date | null) => void;
  setFrequency: (f: Frequency) => void;
  setCustom: (c: Partial<CustomRecurrence> | ((prev: CustomRecurrence) => CustomRecurrence)) => void;
};

const defaultCustom: CustomRecurrence = {
  interval: 1,
  daysOfWeek: [],
  monthlyNth: null,
  monthlyWeekday: null,
};

const STORAGE_KEY = "recurrence-settings-v1";

const RecurrenceContext = createContext<RecurrenceContextType | undefined>(undefined);

export const RecurrenceProvider = ({ children }: { children: ReactNode }) => {
  const [startDate, setStartDate] = useState<Date | null>(() => new Date());
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [frequency, setFrequency] = useState<Frequency>("daily");
  const [custom, setCustomState] = useState<CustomRecurrence>(defaultCustom);

  const setCustom = (c: Partial<CustomRecurrence> | ((prev: CustomRecurrence) => CustomRecurrence)) => {
    setCustomState((prev) => {
      if (typeof c === "function") {
        const updater = c as (p: CustomRecurrence) => CustomRecurrence;
        return { ...prev, ...updater(prev) };
      }
      return { ...prev, ...c };
    });
  };

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed.startDate) setStartDate(new Date(parsed.startDate));
      if (parsed.endDate) setEndDate(new Date(parsed.endDate));
      if (parsed.frequency) setFrequency(parsed.frequency);
      if (parsed.custom) setCustomState(parsed.custom);
    } catch (err) {
      console.warn("Failed to load recurrence settings:", err);
    }
  }, []);

  useEffect(() => {
    try {
      const payload = {
        startDate: startDate ? startDate.toISOString() : null,
        endDate: endDate ? endDate.toISOString() : null,
        frequency,
        custom,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // ignore
    }
  }, [startDate, endDate, frequency, custom]);

  return (
    <RecurrenceContext.Provider value={{ startDate, endDate, frequency, custom, setStartDate, setEndDate, setFrequency, setCustom }}>
      {children}
    </RecurrenceContext.Provider>
  );
};

export const useRecurrence = () => {
  const ctx = useContext(RecurrenceContext);
  if (!ctx) throw new Error("useRecurrence must be used within RecurrenceProvider");
  return ctx;
};
