import { Select } from "antd";

import { WORKOUT_SET_TYPES } from "@/features/workouts/constants/workout.constants";

import type { WorkoutSetType as SetType } from "@/features/workouts/types/workout.types";

interface WorkoutSetTypeProps {
  value: SetType;
  onChange: (value: SetType) => void;
}

const OPTIONS = Object.entries(WORKOUT_SET_TYPES).map(([value, config]) => ({
  value: value as SetType,
  label: config.label,
  title: config.label,
}));

export function WorkoutSetType({ value, onChange }: WorkoutSetTypeProps) {
  return (
    <Select<SetType>
      value={value}
      options={OPTIONS}
      onChange={onChange}
      className="w-26"
      aria-label="Set type"
    />
  );
}
