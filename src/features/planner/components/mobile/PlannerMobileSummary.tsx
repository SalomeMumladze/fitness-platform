import { Card, Progress, Typography, theme } from "antd";
import { TrendingUp } from "lucide-react";

import type { PlannerTask } from "../../types/planner.types";

interface PlannerMobileSummaryProps {
  tasks: PlannerTask[];
}

export const PlannerMobileSummary = ({
  tasks,
}: PlannerMobileSummaryProps) => {
  const { token } = theme.useToken();

  const completed = tasks.filter(
    (task) => task.status === "COMPLETED",
  ).length;

  const trainingDays = new Set(
    tasks
      .filter((task) => task.status !== "SKIPPED")
      .map((task) => task.scheduledDate),
  ).size;

  const percent = tasks.length
    ? Math.round((completed / tasks.length) * 100)
    : 0;

  const metrics = [
    {
      label: "Planned",
      value: tasks.length,
      color: token.colorText,
    },
    {
      label: "Completed",
      value: completed,
      color: token.colorSuccess,
    },
    {
      label: "Rest days",
      value: Math.max(0, 7 - trainingDays),
      color: token.colorText,
    },
  ];

  return (
    <Card
      className="!rounded-2xl"
      styles={{ body: { padding: 16 } }}
    >
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <TrendingUp
              size={18}
              style={{ color: token.colorPrimary }}
            />

            <Typography.Text strong>
              Weekly progress
            </Typography.Text>
          </div>

          <Typography.Text type="secondary" className="!text-xs">
            {completed} of {tasks.length} workouts
          </Typography.Text>
        </div>

        <Progress
          percent={percent}
          showInfo={false}
          size="small"
          strokeColor={
            percent === 100
              ? token.colorSuccess
              : token.colorPrimary
          }
          className="!m-0"
        />

        <div className="grid grid-cols-3">
          {metrics.map((metric, index) => (
            <div
              key={metric.label}
              className="flex flex-col items-center gap-1"
              style={{
                borderInlineStart:
                  index > 0
                    ? `1px solid ${token.colorBorderSecondary}`
                    : undefined,
              }}
            >
              <span
                className="text-2xl font-semibold tabular-nums"
                style={{ color: metric.color }}
              >
                {metric.value}
              </span>

              <Typography.Text
                type="secondary"
                className="!text-xs"
              >
                {metric.label}
              </Typography.Text>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
};