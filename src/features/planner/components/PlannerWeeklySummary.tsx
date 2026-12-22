import { Card, Progress, Typography, theme } from "antd";

import {
  CalendarDays,
  CircleCheck,
  Clock3,
  ChartNoAxesCombined,
} from "lucide-react";

import type { PlannerTask } from "../types/planner.types";

interface PlannerWeeklySummaryProps {
  tasks: PlannerTask[];
}

export const PlannerWeeklySummary = ({ tasks }: PlannerWeeklySummaryProps) => {
  const { token } = theme.useToken();

  const completed = tasks.filter((task) => task.status === "COMPLETED").length;

  const remaining = tasks.filter(
    (task) => task.status === "PENDING" || task.status === "IN_PROGRESS",
  ).length;

  const percent = tasks.length
    ? Math.round((completed / tasks.length) * 100)
    : 0;

  const metrics = [
    {
      label: "Planned workouts",
      value: tasks.length,
      icon: CalendarDays,
      color: token.colorPrimary,
      background: token.colorPrimaryBg,
    },
    {
      label: "Completed",
      value: completed,
      icon: CircleCheck,
      color: token.colorSuccess,
      background: token.colorSuccessBg,
    },
    {
      label: "Remaining",
      value: remaining,
      icon: Clock3,
      color: token.colorWarning,
      background: token.colorWarningBg,
    },
    {
      label: "Completion rate",
      value: `${percent}%`,
      icon: ChartNoAxesCombined,
      color: token.colorPrimary,
      background: token.colorPrimaryBg,
    },
  ];

  return (
    <section
      aria-label="Weekly workout summary"
      className="grid grid-cols-2 gap-3 xl:grid-cols-4"
    >
      {metrics.map((metric, index) => {
        const Icon = metric.icon;

        return (
          <Card
            key={metric.label}
            className="min-w-0 !rounded-xl"
            styles={{
              body: { padding: 16 },
            }}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <Typography.Text type="secondary" className="block !text-xs">
                  {metric.label}
                </Typography.Text>

                <Typography.Title
                  level={2}
                  className="!mb-0 !mt-2 tabular-nums"
                >
                  {metric.value}
                </Typography.Title>
              </div>

              <div
                className="flex size-10 shrink-0 items-center justify-center rounded-xl"
                style={{
                  color: metric.color,
                  backgroundColor: metric.background,
                }}
              >
                <Icon size={20} strokeWidth={1.8} />
              </div>
            </div>

            {index === 3 && (
              <Progress
                percent={percent}
                showInfo={false}
                size="small"
                status={percent === 100 ? "success" : "normal"}
                className="!mb-0 !mt-2"
              />
            )}
          </Card>
        );
      })}
    </section>
  );
};
