import { Select } from "antd";

import { useGetExerciseCategoriesQuery } from "@/features/exercises/api/exercisesApi";
import { EXERCISE_TRANSLATIONS } from "@/features/exercises/constants/exercise.translations";

import type { Language } from "@/features/exercises/types/exercise.types";

interface ExerciseCategoriesProps {
  language: Language;
  selectedCategory: string | null;
  onChange: (category: string | null) => void;
}

export const ExerciseCategories = ({
  language,
  selectedCategory,
  onChange,
}: ExerciseCategoriesProps) => {
  const t = EXERCISE_TRANSLATIONS[language];

  const {
    currentData: categories = [],
    isFetching,
    isError,
  } = useGetExerciseCategoriesQuery(language);

  const options = categories.map(({ slug, name }) => ({
    label: name,
    value: slug,
  }));

  return (
    <Select<string>
      className="w-full"
      aria-label={t.filters.category}
      placeholder={t.placeholders.category}
      value={
        selectedCategory === "ALL" ? undefined : selectedCategory || undefined
      }
      options={options}
      onChange={(value) => onChange(value ?? null)}
      loading={isFetching}
      disabled={isError}
      status={isError ? "error" : undefined}
      notFoundContent={isError ? t.common.loadError : t.common.noResults}
      showSearch={{ optionFilterProp: "label" }}
      allowClear
    />
  );
};
