import { Select } from "antd";

import type { ExerciseMuscleRole as MuscleRole } from "@/features/exercises/types/exercise.types";

type MuscleRoleValue = MuscleRole | "ALL";

interface ExerciseMuscleRoleProps {
  value: MuscleRoleValue;
  onChange: (value: MuscleRoleValue) => void;
}

const OPTIONS = [
  { label: "All roles", value: "ALL" },
  { label: "Primary", value: "PRIMARY" },
  { label: "Secondary", value: "SECONDARY" },
];

export const ExerciseMuscleRole = ({
  value,
  onChange,
}: ExerciseMuscleRoleProps) => {
  return (
    <Select<MuscleRoleValue>
      size="large"
      className="w-full"
      aria-label="Muscle role"
      value={value}
      onChange={onChange}
      options={OPTIONS}
    />
  );
};
