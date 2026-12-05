import { Select } from "antd";

import { useGetExerciseMusclesQuery } from "../api/exercisesApi";
import type { Language } from "../types/exercise.types";

interface ExerciseMusclesProps {
  language: Language;
  value: string | null;
  onChange: (muscle: string | null) => void;
}

export const ExerciseMuscles = ({
  language,
  value,
  onChange,
}: ExerciseMusclesProps) => {
  // Fetch muscles from the API.
  const {
    currentData: muscles = [],
    isFetching,
    isError,
  } = useGetExerciseMusclesQuery(language);

  // Convert muscles into selectable options.
  const options = [
    {
      label: language === "KA" ? "ყველა კუნთი" : "All muscles",
      value: "ALL",
    },
    ...muscles.map(({ slug, name }) => ({
      label: name,
      value: slug,
    })),
  ];

  return (
    <Select
      className="w-full"
      size="large"
      value={value ?? "ALL"}
      options={options}
      onChange={(value) => onChange(value === "ALL" ? null : value)}
      loading={isFetching}
      disabled={isError}
      status={isError ? "error" : undefined}
      showSearch={{ optionFilterProp: "label" }}
      notFoundContent="No muscles found."
    />
  );
};
