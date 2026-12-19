import { Card, Statistic, Typography, Divider } from "antd";

import type { WorkoutBuilderState } from "@/features/workouts/hooks/useWorkoutBuilder";

interface WorkoutSummaryProps {
  summary: WorkoutBuilderState["summary"];
}

export function WorkoutSummary({ summary }: WorkoutSummaryProps) {
  return (
    <Card title="Routine summary">
      <div className="flex flex-col gap-4">
        <div className="grid grid-cols-2 gap-4">
          <Statistic title="Exercises" value={summary.exerciseCount} />

          <Statistic title="Total sets" value={summary.setCount} />
        </div>

        <Divider className="!my-0" />

        <Statistic
          title="Planned volume"
          value={summary.volume}
          precision={2}
          suffix="kg"
        />

        <Typography.Text type="secondary" className="text-xs">
          External weight × planned repetitions. Assisted weight is excluded.
        </Typography.Text>
      </div>
    </Card>
  );
}
