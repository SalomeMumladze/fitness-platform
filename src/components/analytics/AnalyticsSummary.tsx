import { Typography, theme } from "antd";

import type { AnalyticsMetric } from "./analytics.types";

interface AnalyticsSummaryProps {
  metrics: AnalyticsMetric[];
}

export const AnalyticsSummary = ({
  metrics,
}: AnalyticsSummaryProps) => {
  const { token } = theme.useToken();

  return (
    <div
      className="grid min-w-0 grid-cols-2 gap-x-4 gap-y-6 rounded-xl border p-4 sm:grid-cols-3 sm:p-5"
      style={{
        borderColor: token.colorBorderSecondary,
        backgroundColor: token.colorBgContainer,
      }}
    >
      {metrics.map(({ label, value, unit }) => (
        <div key={label} className="min-w-0 space-y-1">
          <Typography.Text
            type="secondary"
            className="block !text-xs sm:!text-sm"
          >
            {label}
          </Typography.Text>

          <div className="flex flex-wrap items-baseline gap-1">
            <span className="break-words text-xl font-semibold tabular-nums sm:text-2xl">
              {value}
            </span>

            {unit && (
              <Typography.Text
                type="secondary"
                className="!text-xs"
              >
                {unit}
              </Typography.Text>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};