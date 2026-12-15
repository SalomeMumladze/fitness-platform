import { Select } from "antd";

import { useGetExerciseEquipmentQuery } from "@/features/exercises/api/exercisesApi";
import { EXERCISE_TRANSLATIONS } from "@/features/exercises/constants/exercise.translations";

import type { Language } from "@/features/exercises/types/exercise.types";

interface ExerciseEquipmentProps {
  language: Language;
  value: string[];
  onChange: (value: string[]) => void;
}

export const ExerciseEquipment = ({
  language,
  value,
  onChange,
}: ExerciseEquipmentProps) => {
  const t = EXERCISE_TRANSLATIONS[language];

  const {
    currentData: equipment = [],
    isFetching,
    isError,
  } = useGetExerciseEquipmentQuery(language);

  const options = [
    ...equipment.map(({ name, slug }) => ({
      label: name,
      value: slug,
    })),
  ];

  return (
    <Select<string[]>
      mode="multiple"
      className="w-full"
      aria-label={t.filters.equipment}
      placeholder={t.placeholders.equipment}
      value={value}
      options={options}
      onChange={onChange}
      loading={isFetching}
      disabled={isError}
      status={isError ? "error" : undefined}
      notFoundContent={isError ? t.common.loadError : t.common.noResults}
      showSearch={{ optionFilterProp: "label" }}
      maxTagCount="responsive"
      allowClear
    />
  );
};
