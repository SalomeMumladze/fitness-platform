import { Card, Progress, Typography, theme } from "antd";
import { CalendarDays, CircleCheck, Clock3 } from "lucide-react";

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
      label: "Planned",
      value: tasks.length,
      icon: CalendarDays,
      color: token.colorPrimary,
    },
    {
      label: "Completed",
      value: completed,
      icon: CircleCheck,
      color: token.colorSuccess,
    },
    {
      label: "Remaining",
      value: remaining,
      icon: Clock3,
      color: token.colorWarning,
    },
  ];

  return (
    <section aria-label="Weekly workout summary">
      <Card className="!rounded-xl" styles={{ body: { padding: "14px 20px" } }}>
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <dl className="m-0 flex flex-wrap gap-x-8 gap-y-3">
            {metrics.map(({ label, value, icon: Icon, color }) => (
              <div key={label} className="flex items-center gap-2">
                <Icon size={18} style={{ color }} aria-hidden />
                <dt>
                  <Typography.Text type="secondary">{label}</Typography.Text>
                </dt>
                <dd className="m-0 text-xl font-semibold tabular-nums">
                  {value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="w-full md:max-w-xs">
            <div className="flex justify-between">
              <Typography.Text type="secondary">
                {tasks.length
                  ? `${completed} of ${tasks.length} done`
                  : "Nothing planned this week"}
              </Typography.Text>
              <Typography.Text strong className="tabular-nums">
                {percent}%
              </Typography.Text>
            </div>
            <Progress
              aria-label="Completion rate"
              percent={percent}
              showInfo={false}
              status={percent === 100 ? "success" : "normal"}
              className="!m-0"
            />
          </div>
        </div>
      </Card>
    </section>
  );
};
