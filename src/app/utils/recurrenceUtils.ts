// src/app/utils/recurrenceUtils.ts
import { addDays, addWeeks, addMonths, addYears } from "date-fns";
import type { CustomRecurrence, Frequency } from "../context/RecurrenceContext";

/**
 * Generate human-readable ISO dates (YYYY-MM-DD) for the recurrence
 * - startDate: Date | null
 * - endDate: Date | null
 * - frequency: 'daily'|'weekly'|'monthly'|'yearly'
 * - custom: CustomRecurrence
 */
export function generateRecurringDates(
  startDate: Date | null,
  endDate: Date | null,
  frequency: Frequency,
  custom: CustomRecurrence,
  count = 24
): string[] {
  const out: string[] = [];
  if (!startDate) return out;

  const limit = endDate ? new Date(endDate) : null;
  let iter = 0;
  const maxIter = 10000;

  // Weekly with specific weekdays: step day-by-day and collect matching weekdays
  if (frequency === "weekly" && custom.daysOfWeek && custom.daysOfWeek.length > 0) {
    let cur = new Date(startDate);
    while (out.length < count && iter++ < maxIter) {
      if (limit && cur > limit) break;
      if (custom.daysOfWeek.includes(cur.getDay())) {
        out.push(cur.toISOString().slice(0, 10));
      }
      cur = addDays(cur, 1);
    }
    return out;
  }

  // Monthly with "nth weekday" pattern
  if (frequency === "monthly" && custom.monthlyNth && custom.monthlyWeekday !== null) {
    const getNthWeekday = (year: number, month: number, nth: number, weekday: number): Date | null => {
      const first = new Date(year, month, 1);
      const firstWeekday = first.getDay();
      const offset = (weekday - firstWeekday + 7) % 7;
      const date = 1 + offset + (nth - 1) * 7;
      const d = new Date(year, month, date);
      return d.getMonth() === month ? d : null;
    };

    let monthCursor = new Date(startDate.getFullYear(), startDate.getMonth(), 1);
    while (out.length < count && iter++ < maxIter) {
      const candidate = getNthWeekday(monthCursor.getFullYear(), monthCursor.getMonth(), custom.monthlyNth!, custom.monthlyWeekday!);
      if (candidate && candidate >= startDate && (!limit || candidate <= limit)) {
        out.push(candidate.toISOString().slice(0, 10));
      }
      monthCursor = addMonths(monthCursor, custom.interval || 1);
    }
    return out;
  }

  // Generic stepping: daily, weekly (no specific days), monthly, yearly
  let cur = new Date(startDate);
  while (out.length < count && iter++ < maxIter) {
    if (limit && cur > limit) break;
    out.push(cur.toISOString().slice(0, 10));

    if (frequency === "daily") cur = addDays(cur, custom.interval || 1);
    else if (frequency === "weekly") cur = addWeeks(cur, custom.interval || 1);
    else if (frequency === "monthly") cur = addMonths(cur, custom.interval || 1);
    else if (frequency === "yearly") cur = addYears(cur, custom.interval || 1);
    else cur = addDays(cur, custom.interval || 1);
  }

  return out;
}
