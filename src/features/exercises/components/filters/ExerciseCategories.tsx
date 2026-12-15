import { Select } from "antd";

import { useGetExerciseCategoriesQuery } from "@/features/exercises/api/exercisesApi";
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
  const {
    currentData: categories = [],
    isFetching,
    isError,
  } = useGetExerciseCategoriesQuery(language);

  const options = [
    {
      label: language === "KA" ? "ყველა კატეგორია" : "All categories",
      value: "ALL",
    },
    ...categories.map(({ slug, name }) => ({
      label: name,
      value: slug,
    })),
  ];

  if (isError) {
    <span className="text-xs text-red-500">Failed to load categories.</span>;
  }

  return (
    <Select
      className="w-full"
      size="large"
      value={selectedCategory ?? "ALL"}
      options={options}
      onChange={(value) => onChange(value === "ALL" ? null : value)}
      loading={isFetching}
      disabled={isError}
      status={isError ? "error" : undefined}
      showSearch={{ optionFilterProp: "label" }}
    />
  );
};
