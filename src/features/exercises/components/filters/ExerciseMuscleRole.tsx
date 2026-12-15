import { Select } from "antd";

import { EXERCISE_MUSCLE_ROLES } from "@/features/exercises/constants/exercise.constants";
import { EXERCISE_TRANSLATIONS } from "@/features/exercises/constants/exercise.translations";

import type {
  Language,
  ExerciseMuscleRole as MuscleRole,
} from "@/features/exercises/types/exercise.types";

type MuscleRoleValue = MuscleRole | "ALL";

interface ExerciseMuscleRoleProps {
  language: Language;
  value: MuscleRoleValue;
  onChange: (value: MuscleRoleValue) => void;
}

export const ExerciseMuscleRole = ({
  language,
  value,
  onChange,
}: ExerciseMuscleRoleProps) => {
  const t = EXERCISE_TRANSLATIONS[language];

  const options = EXERCISE_MUSCLE_ROLES.filter((role) => role !== "ALL").map(
    (role) => ({
      label: t.muscleRole[role],
      value: role,
    }),
  );

  return (
    <Select<MuscleRole>
      className="w-full"
      aria-label={t.filters.muscleRole}
      placeholder={t.placeholders.muscleRole}
      value={value === "ALL" ? undefined : value}
      onChange={(value) => onChange(value ?? "ALL")}
      options={options}
      allowClear
    />
  );
};
