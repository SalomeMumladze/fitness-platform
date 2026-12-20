import dayjs from "dayjs";

import type { AnalyticsPeriod } from "./analytics.types";

const PERIOD_MONTHS: Record<AnalyticsPeriod, number> = {
  "1M": 1,
  "3M": 3,
  "6M": 6,
  "1Y": 12,
};

const numberFormatter = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 2,
});

export const formatAnalyticsNumber = (
  value: number | null | undefined,
): string => {
  return value == null ? "—" : numberFormatter.format(value);
};

export const getAnalyticsDateRange = (
  period: AnalyticsPeriod,
) => {
  const to = dayjs().add(1, "day").startOf("day");

  const from = to.subtract(PERIOD_MONTHS[period], "month");

  return {
    from: from.toISOString(),
    to: to.toISOString(),
  };
};