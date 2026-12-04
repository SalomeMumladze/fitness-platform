import { Button } from "antd";

import { MUSCLE_GROUP_OPTIONS } from "../constants/exercise.constants";
import type { MuscleGroup } from "../types/exercise.types";

interface MuscleGroupFilterProps {
  value: MuscleGroup | "ALL";
  onChange: (value: MuscleGroup | "ALL") => void;
}

export const MuscleGroupFilter = ({
  value,
  onChange,
}: MuscleGroupFilterProps) => {
  return (
    <div className="flex flex-wrap gap-2">
      {MUSCLE_GROUP_OPTIONS.map((option) => (
        <Button
          key={option.value}
          shape="round"
          type={value === option.value ? "primary" : "default"}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </Button>
      ))}
    </div>
  );
};
