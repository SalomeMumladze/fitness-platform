export type AnalyticsPeriod = "1M" | "3M" | "6M" | "1Y";

export interface AnalyticsMetric {
  label: string;
  value: string;
  unit?: string;
}

export interface AnalyticsChartMetric {
  key: string;
  label: string;
  unit?: string;
}

export interface AnalyticsChartPoint {
  id: string;
  date: string;
  values: Record<string, number | null>;
}

export const ANALYTICS_PERIOD_OPTIONS: {
  label: string;
  value: AnalyticsPeriod;
}[] = [
  { label: "1M", value: "1M" },
  { label: "3M", value: "3M" },
  { label: "6M", value: "6M" },
  { label: "1Y", value: "1Y" },
];
