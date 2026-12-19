import { Card, Statistic, theme } from "antd";

import { ClipboardList, Dumbbell, Layers } from "lucide-react";

import type { WorkoutRoutine } from "../../types/routine.types";

interface RoutineStatsProps {
  routines: WorkoutRoutine[];
}

export function RoutineStats({ routines }: RoutineStatsProps) {
  const { token } = theme.useToken();

  const exerciseCount = new Set(
    routines.flatMap(({ exercises }) =>
      exercises.map(({ exerciseId }) => exerciseId),
    ),
  ).size;

  const setCount = routines.reduce(
    (total, routine) => total + routine.setCount,
    0,
  );

  const stats = [
    {
      label: "Total routines",
      value: routines.length,
      icon: ClipboardList,
    },
    {
      label: "Unique exercises",
      value: exerciseCount,
      icon: Dumbbell,
    },
    {
      label: "Planned sets",
      value: setCount,
      icon: Layers,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      {stats.map(({ label, value, icon: Icon }) => (
        <Card key={label} styles={{ body: { padding: 16 } }}>
          <div className="flex items-center gap-4">
            <div
              className="flex size-12 shrink-0 items-center justify-center rounded-xl"
              style={{
                background: token.colorFillSecondary,
                color: token.colorTextSecondary,
              }}
            >
              <Icon size={22} />
            </div>

            <Statistic title={label} value={value} />
          </div>
        </Card>
      ))}
    </div>
  );
}
