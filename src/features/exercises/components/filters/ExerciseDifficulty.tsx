import { Select } from "antd";

import { EXERCISE_DIFFICULTIES } from "@/features/exercises/constants/exercise.constants";
import { EXERCISE_TRANSLATIONS } from "@/features/exercises/constants/exercise.translations";

import type {
  Language,
  ExerciseDifficulty as Difficulty,
} from "@/features/exercises/types/exercise.types";

type DifficultyValue = Difficulty | "ALL";

interface ExerciseDifficultyProps {
  language: Language;
  value: DifficultyValue;
  onChange: (value: DifficultyValue) => void;
}

export const ExerciseDifficulty = ({
  language,
  value,
  onChange,
}: ExerciseDifficultyProps) => {
  const t = EXERCISE_TRANSLATIONS[language];

  const options = EXERCISE_DIFFICULTIES.filter(
    (difficulty) => difficulty !== "ALL",
  ).map((difficulty) => ({
    label: t.difficulty[difficulty],
    value: difficulty,
  }));

  return (
    <Select<Difficulty>
      className="w-full"
      aria-label={t.filters.difficulty}
      placeholder={t.placeholders.difficulty}
      value={value === "ALL" ? undefined : value}
      onChange={(value) => onChange(value ?? "ALL")}
      options={options}
      allowClear
    />
  );
};
