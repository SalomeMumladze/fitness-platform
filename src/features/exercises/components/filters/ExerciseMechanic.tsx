import { Select } from "antd";

import { EXERCISE_MECHANICS } from "@/features/exercises/constants/exercise.constants";
import { EXERCISE_TRANSLATIONS } from "@/features/exercises/constants/exercise.translations";

import type {
  Language,
  ExerciseMechanic as Mechanic,
} from "@/features/exercises/types/exercise.types";

type MechanicValue = Mechanic | "ALL";

interface ExerciseMechanicProps {
  language: Language;
  value: MechanicValue;
  onChange: (value: MechanicValue) => void;
}

export const ExerciseMechanic = ({
  language,
  value,
  onChange,
}: ExerciseMechanicProps) => {
  const t = EXERCISE_TRANSLATIONS[language];

  const options = EXERCISE_MECHANICS.filter(
    (mechanic) => mechanic !== "ALL",
  ).map((mechanic) => ({
    label: t.mechanic[mechanic],
    value: mechanic,
  }));

  return (
    <Select<Mechanic>
      className="w-full"
      aria-label={t.filters.mechanic}
      placeholder={t.placeholders.mechanic}
      value={value === "ALL" ? undefined : value}
      onChange={(value) => onChange(value ?? "ALL")}
      options={options}
      allowClear
    />
  );
};
