import { Select } from "antd";

import { EXERCISE_LOCATIONS } from "@/features/exercises/constants/exercise.constants";
import { EXERCISE_TRANSLATIONS } from "@/features/exercises/constants/exercise.translations";

import type {
  Language,
  ExerciseLocation,
} from "@/features/exercises/types/exercise.types";

interface ExerciseLocationsProps {
  language: Language;
  value: ExerciseLocation[];
  onChange: (value: ExerciseLocation[]) => void;
}

export const ExerciseLocations = ({
  language,
  value,
  onChange,
}: ExerciseLocationsProps) => {
  const t = EXERCISE_TRANSLATIONS[language];

  const options = EXERCISE_LOCATIONS.map((location) => ({
    label: t.location[location],
    value: location,
  }));

  return (
    <Select<ExerciseLocation[]>
      mode="multiple"
      className="w-full"
      aria-label={t.filters.location}
      placeholder={t.placeholders.location}
      value={value}
      onChange={onChange}
      options={options}
      maxTagCount="responsive"
      allowClear
    />
  );
};
