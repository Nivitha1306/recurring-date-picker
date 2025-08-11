// src/app/utils/rruleUtils.ts
import { RRule, rrulestr, Weekday, Options } from "rrule";
import type { CustomRecurrence, Frequency } from "../context/RecurrenceContext";

const freqMap: Record<Frequency, number> = {
  daily: RRule.DAILY,
  weekly: RRule.WEEKLY,
  monthly: RRule.MONTHLY,
  yearly: RRule.YEARLY,
};

const rrWeekdays: Weekday[] = [RRule.SU, RRule.MO, RRule.TU, RRule.WE, RRule.TH, RRule.FR, RRule.SA];

type GenerateParams = {
  startDate: Date;
  frequency: Frequency;
  custom: CustomRecurrence;
  count?: number;
  until?: Date | null;
};

export function generateRRule({ startDate, frequency, custom, count, until }: GenerateParams): string {
  const options: Partial<Options> = {
    freq: freqMap[frequency],
    dtstart: startDate,
    interval: custom.interval || 1,
  };

  if (frequency === "weekly" && custom.daysOfWeek && custom.daysOfWeek.length > 0) {
    options.byweekday = custom.daysOfWeek.map((d) => rrWeekdays[d]);
  }

  if (frequency === "monthly" && custom.monthlyNth && custom.monthlyWeekday !== null) {
    const weekdayObj = rrWeekdays[custom.monthlyWeekday];
    options.byweekday = [weekdayObj.nth(custom.monthlyNth)];
  }

  if (count) options.count = count;
  if (until) options.until = until;

  const rule = new RRule(options as Options);
  return rule.toString();
}

export function parseRRule(rruleString: string) {
  const rule = rrulestr(rruleString) as RRule;
  type MaybeOpts = { origOptions?: Record<string, unknown>; options?: Record<string, unknown> };
  const anyRule = rule as unknown as MaybeOpts;
  const opts = (anyRule.origOptions ?? anyRule.options ?? {}) as Record<string, unknown>;

  return {
    freq: (opts.freq as number) ?? null,
    interval: (opts.interval as number) ?? 1,
    dtstart: (opts.dtstart as string | Date) ?? null,
    count: (opts.count as number) ?? null,
    until: (opts.until as string | Date) ?? null,
    byweekday: opts.byweekday ?? null,
  };
}
