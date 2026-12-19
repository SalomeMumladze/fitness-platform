import { Card, Statistic, theme } from "antd";
import { Dumbbell, Layers, Weight } from "lucide-react";

import { calculateWorkoutVolume } from "@/features/workouts/utils/calculateWorkoutVolume";

import type { WorkoutRoutine } from "@/features/workouts/types/routine.types";

interface RoutineDetailsSummaryProps {
  routine: WorkoutRoutine;
}

export const RoutineDetailsSummary = ({
  routine,
}: RoutineDetailsSummaryProps) => {
  const { token } = theme.useToken();

  const stats = [
    {
      key: "exercises",
      label: "Exercises",
      value: routine.exerciseCount,
      icon: Dumbbell,
    },
    {
      key: "sets",
      label: "Total sets",
      value: routine.setCount,
      icon: Layers,
    },
    {
      key: "volume",
      label: "Planned volume",
      value: calculateWorkoutVolume(routine.exercises),
      suffix: "kg",
      icon: Weight,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {stats.map(({ key, label, value, suffix, icon: Icon }) => (
        <Card key={key}>
          <div className="flex items-center gap-4">
            <div
              className="flex size-12 shrink-0 items-center justify-center rounded-xl"
              style={{
                background: token.colorPrimaryBg,
                color: token.colorPrimary,
              }}
            >
              <Icon size={23} />
            </div>

            <Statistic
              title={label}
              value={value}
              suffix={suffix}
              formatter={(value) =>
                Number(value).toLocaleString(undefined, {
                  maximumFractionDigits: 2,
                })
              }
            />
          </div>
        </Card>
      ))}
    </div>
  );
};
