import { Select } from "antd";

import type { ExerciseDifficulty as Difficulty } from "@/features/exercises/types/exercise.types";

type DifficultyValue = Difficulty | "ALL";

interface ExerciseDifficultyProps {
  value: DifficultyValue;
  onChange: (value: DifficultyValue) => void;
}

const OPTIONS = [
  { label: "All levels", value: "ALL" },
  { label: "Beginner", value: "BEGINNER" },
  { label: "Intermediate", value: "INTERMEDIATE" },
  { label: "Advanced", value: "ADVANCED" },
];

export const ExerciseDifficulty = ({
  value,
  onChange,
}: ExerciseDifficultyProps) => {
  return (
    <Select<DifficultyValue>
      size="large"
      className="w-full"
      aria-label="Difficulty"
      value={value}
      onChange={onChange}
      options={OPTIONS}
    />
  );
};
