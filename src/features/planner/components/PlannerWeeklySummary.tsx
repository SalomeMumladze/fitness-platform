import { Card, Progress, Typography } from "antd";

import type { PlannerTask } from "../types/planner.types";

interface PlannerWeeklySummaryProps {
  tasks: PlannerTask[];
}

export const PlannerWeeklySummary = ({ tasks }: PlannerWeeklySummaryProps) => {
  const completed = tasks.filter((task) => task.status === "COMPLETED").length;

  const pending = tasks.filter((task) => task.status === "PENDING").length;

  const inProgress = tasks.filter(
    (task) => task.status === "IN_PROGRESS",
  ).length;

  const trainingDays = new Set(
    tasks
      .filter((task) => task.type === "WORKOUT" && task.status !== "SKIPPED")
      .map((task) => task.scheduledDate),
  ).size;

  const percent = tasks.length
    ? Math.round((completed / tasks.length) * 100)
    : 0;

  const metrics = [
    {
      label: "Planned workouts",
      value: tasks.length,
    },
    {
      label: "Completed",
      value: completed,
    },
    {
      label: "In progress",
      value: inProgress,
    },
    {
      label: "Remaining",
      value: pending,
    },
    {
      label: "Rest days",
      value: 7 - trainingDays,
    },
  ];

  return (
    <Card className="!rounded-xl" styles={{ body: { padding: 16 } }}>
      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-5">
          {metrics.map((metric) => (
            <div key={metric.label} className="min-w-0">
              <Typography.Text type="secondary" className="block !text-xs">
                {metric.label}
              </Typography.Text>

              <Typography.Title level={3} className="!mb-0 !mt-1 tabular-nums">
                {metric.value}
              </Typography.Title>
            </div>
          ))}
        </div>

        <Progress
          percent={percent}
          status={percent === 100 ? "success" : "normal"}
          size="small"
        />
      </div>
    </Card>
  );
};
