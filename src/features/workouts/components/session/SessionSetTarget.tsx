import { Typography } from "antd";

import type { SessionSet } from "@/features/workouts/types/session.types";

interface SessionSetTargetProps {
  set: SessionSet;
}

export const SessionSetTarget = ({ set }: SessionSetTargetProps) => {
  const values: string[] = [];

  if (set.plannedWeight !== null) {
    values.push(`${set.plannedWeight} kg`);
  }

  if (set.plannedReps !== null) {
    const reps =
      set.plannedMaxReps !== null
        ? `${set.plannedReps}–${set.plannedMaxReps}`
        : String(set.plannedReps);

    values.push(`${reps} reps`);
  }

  if (set.plannedDurationSeconds !== null) {
    values.push(`${set.plannedDurationSeconds}s`);
  }

  if (set.plannedDistanceMeters !== null) {
    values.push(`${set.plannedDistanceMeters / 1000} km`);
  }

  return (
    <Typography.Text type="secondary" className="!text-xs whitespace-nowrap">
      {values.length ? values.join(" · ") : "—"}
    </Typography.Text>
  );
};
