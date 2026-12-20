import { Card, Segmented, Select, Spin, Typography, theme } from "antd";

import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import dayjs from "dayjs";

import { AnalyticsEmptyState } from "./AnalyticsEmptyState";

import { formatAnalyticsNumber } from "./analytics.utils";

import {
  ANALYTICS_PERIOD_OPTIONS,
  type AnalyticsChartMetric,
  type AnalyticsChartPoint,
  type AnalyticsPeriod,
} from "./analytics.types";

interface ProgressChartProps {
  title?: string;

  points: AnalyticsChartPoint[];
  metrics: AnalyticsChartMetric[];

  metric: string;
  period: AnalyticsPeriod;

  loading?: boolean;

  onMetricChange: (metric: string) => void;
  onPeriodChange: (period: AnalyticsPeriod) => void;
}

export const ProgressChart = ({
  title = "Progress",
  points,
  metrics,
  metric,
  period,
  loading = false,
  onMetricChange,
  onPeriodChange,
}: ProgressChartProps) => {
  const { token } = theme.useToken();

  const selectedMetric =
    metrics.find((item) => item.key === metric) ?? metrics[0];

  const data = points.map((point) => ({
    id: point.id,
    date: point.date,
    value: selectedMetric ? (point.values[selectedMetric.key] ?? null) : null,
  }));

  const hasData = data.some((point) => point.value !== null);

  return (
    <Card className="min-w-0 !rounded-xl">
      <div className="min-w-0 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Typography.Title level={5} className="!m-0">
            {title}
          </Typography.Title>

          <Select
            value={selectedMetric?.key}
            disabled={!metrics.length}
            options={metrics.map(({ key, label }) => ({
              label,
              value: key,
            }))}
            onChange={onMetricChange}
            className="!w-full sm:!w-44"
          />
        </div>

        <Segmented<AnalyticsPeriod>
          block
          value={period}
          options={ANALYTICS_PERIOD_OPTIONS}
          onChange={onPeriodChange}
        />

        <Spin spinning={loading}>
          {!hasData ? (
            <AnalyticsEmptyState
              title="No progress data"
              description="There are no recorded results for this metric in the selected period."
            />
          ) : (
            <div className="h-64 min-w-0 sm:h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={data}
                  margin={{
                    top: 12,
                    right: 12,
                    bottom: 4,
                    left: 0,
                  }}
                >
                  <CartesianGrid
                    vertical={false}
                    stroke={token.colorBorderSecondary}
                    strokeDasharray="4 4"
                  />

                  <XAxis
                    dataKey="date"
                    tickFormatter={(value: string) =>
                      dayjs(value).format("MMM D")
                    }
                    tick={{
                      fill: token.colorTextSecondary,
                      fontSize: 11,
                    }}
                    tickLine={false}
                    axisLine={false}
                    minTickGap={24}
                    tickMargin={12}
                  />

                  <YAxis
                    width={52}
                    domain={[0, "auto"]}
                    tick={{
                      fill: token.colorTextSecondary,
                      fontSize: 11,
                    }}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(value: number) =>
                      formatAnalyticsNumber(value)
                    }
                  />

                  <Tooltip
                    contentStyle={{
                      backgroundColor: token.colorBgElevated,
                      borderColor: token.colorBorderSecondary,
                      borderRadius: token.borderRadiusLG,
                      color: token.colorText,
                      boxShadow: token.boxShadowSecondary,
                    }}
                    labelStyle={{
                      color: token.colorTextSecondary,
                    }}
                    labelFormatter={(value) =>
                      dayjs(String(value)).format("MMM D, YYYY · HH:mm")
                    }
                    formatter={(value) => [
                      `${formatAnalyticsNumber(
                        value == null ? null : Number(value),
                      )}${
                        selectedMetric?.unit ? ` ${selectedMetric.unit}` : ""
                      }`,
                      selectedMetric?.label ?? "Value",
                    ]}
                  />

                  <Line
                    type="linear"
                    dataKey="value"
                    stroke={token.colorPrimary}
                    strokeWidth={2.5}
                    connectNulls={false}
                    dot={{
                      r: 3,
                      fill: token.colorPrimary,
                      strokeWidth: 0,
                    }}
                    activeDot={{
                      r: 5,
                      stroke: token.colorBgContainer,
                      strokeWidth: 2,
                    }}
                    isAnimationActive={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}
        </Spin>
      </div>
    </Card>
  );
};
