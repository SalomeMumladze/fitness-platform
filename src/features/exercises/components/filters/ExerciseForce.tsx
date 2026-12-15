import { Select } from "antd";

import type { ExerciseForce as Force } from "@/features/exercises/types/exercise.types";

type ForceValue = Force | "ALL";

interface ExerciseForceProps {
  value: ForceValue;
  onChange: (value: ForceValue) => void;
}

const OPTIONS = [
  { label: "All force types", value: "ALL" },
  { label: "Push", value: "PUSH" },
  { label: "Pull", value: "PULL" },
  { label: "Static", value: "STATIC" },
];

export const ExerciseForce = ({ value, onChange }: ExerciseForceProps) => {
  return (
    <Select<ForceValue>
      size="large"
      className="w-full"
      aria-label="Exercise force"
      value={value}
      onChange={onChange}
      options={OPTIONS}
    />
  );
};
