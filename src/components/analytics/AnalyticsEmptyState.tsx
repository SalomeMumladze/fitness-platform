import { Typography, theme } from "antd";
import { ChartNoAxesCombined } from "lucide-react";

interface AnalyticsEmptyStateProps {
  title?: string;
  description?: string;
}

export const AnalyticsEmptyState = ({
  title = "No statistics yet",
  description = "Complete a workout to start tracking your progress.",
}: AnalyticsEmptyStateProps) => {
  const { token } = theme.useToken();

  return (
    <div className="flex min-h-52 flex-col items-center justify-center gap-3 px-4 py-8 text-center">
      <div
        className="flex size-14 items-center justify-center rounded-2xl"
        style={{
          backgroundColor: token.colorFillAlter,
          color: token.colorTextSecondary,
        }}
      >
        <ChartNoAxesCombined size={26} strokeWidth={1.5} />
      </div>

      <div className="max-w-sm space-y-1">
        <Typography.Title level={5} className="!m-0">
          {title}
        </Typography.Title>

        <Typography.Text type="secondary">{description}</Typography.Text>
      </div>
    </div>
  );
};
