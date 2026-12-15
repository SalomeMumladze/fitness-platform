import { Select } from "antd";

import type { ExerciseMechanic as Mechanic } from "@/features/exercises/types/exercise.types";

type MechanicValue = Mechanic | "ALL";

interface ExerciseMechanicProps {
  value: MechanicValue;
  onChange: (value: MechanicValue) => void;
}

const OPTIONS = [
  { label: "All mechanics", value: "ALL" },
  { label: "Compound", value: "COMPOUND" },
  { label: "Isolation", value: "ISOLATION" },
];

export const ExerciseMechanic = ({
  value,
  onChange,
}: ExerciseMechanicProps) => {
  return (
    <Select<MechanicValue>
      size="large"
      className="w-full"
      aria-label="Exercise mechanic"
      value={value}
      onChange={onChange}
      options={OPTIONS}
    />
  );
};
