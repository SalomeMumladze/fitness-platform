import { Card, Progress, Typography } from "antd";
import { Clock, Weight, Layers, Dumbbell } from "lucide-react";

import type { calculateSessionSummary } from "@/features/exercises/utils/calculateSessionSummary";

interface ActiveWorkoutSummaryProps {
  duration: string;
  summary: ReturnType<typeof calculateSessionSummary>;
}

export const ActiveWorkoutSummary = ({
  duration,
  summary,
}: ActiveWorkoutSummaryProps) => {
  const items = [
    {
      label: "Duration",
      value: duration,
      icon: Clock,
    },
    {
      label: "Volume",
      value: `${summary.totalVolume.toLocaleString()} kg`,
      icon: Weight,
    },
    {
      label: "Sets",
      value: `${summary.completedSetCount} / ${summary.setCount}`,
      icon: Layers,
    },
    {
      label: "Exercises",
      value: `${summary.completedExerciseCount} / ${summary.exerciseCount}`,
      icon: Dumbbell,
    },
  ];

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {items.map(({ label, value, icon: Icon }) => (
          <Card key={label} size="small">
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <Icon size={16} className="text-slate-400" />

                <Typography.Text type="secondary">{label}</Typography.Text>
              </div>

              <Typography.Text className="!text-xl !font-semibold tabular-nums">
                {value}
              </Typography.Text>
            </div>
          </Card>
        ))}
      </div>

      <div className="flex items-center gap-3">
        <Progress
          percent={summary.progress}
          showInfo={false}
          strokeColor="#22c55e"
          size="small"
          className="!mb-0 flex-1"
        />

        <Typography.Text type="secondary" className="text-xs">
          {summary.progress}%
        </Typography.Text>
      </div>
    </div>
  );
};
