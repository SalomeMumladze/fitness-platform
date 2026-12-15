import { Select } from "antd";

import { EXERCISE_TRANSLATIONS } from "@/features/exercises/constants/exercise.translations";

import type {
  Language,
  ExerciseForce as Force,
} from "@/features/exercises/types/exercise.types";

type ForceValue = Force | "ALL";

interface ExerciseForceProps {
  language: Language;
  value: ForceValue;
  onChange: (value: ForceValue) => void;
}

export const ExerciseForce = ({
  language,
  value,
  onChange,
}: ExerciseForceProps) => {
  const t = EXERCISE_TRANSLATIONS[language];

  const options = Object.entries(t.force).map(([value, label]) => ({
    label,
    value,
  }));

  return (
    <Select<Force>
      className="w-full"
      aria-label={t.filters.force}
      placeholder={t.placeholders.force}
      value={value === "ALL" ? undefined : value}
      onChange={(value) => onChange(value ?? "ALL")}
      options={options}
      allowClear
    />
  );
};
