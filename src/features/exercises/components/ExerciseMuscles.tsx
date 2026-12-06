import { Select } from "antd";

import { useGetExerciseMusclesQuery } from "../api/exercisesApi";

import type { Language } from "../types/exercise.types";

interface ExerciseMusclesProps {
  language: Language;
  value: string | null;
  onChange: (value: string | null) => void;
}

export const ExerciseMuscles = ({
  language,
  value,
  onChange,
}: ExerciseMusclesProps) => {
  const {
    currentData: muscles = [],
    isFetching,
    isError,
  } = useGetExerciseMusclesQuery(language);

  // Build localized muscle filter options.
  const options = [
    {
      label: language === "KA" ? "ყველა კუნთი" : "All muscles",
      value: "ALL",
    },

    ...muscles.map((muscle) => ({
      label: muscle.name,
      value: muscle.slug,
    })),
  ];

  return (
    <Select<string>
      size="large"
      className="w-full"
      value={value ?? "ALL"}
      options={options}
      loading={isFetching}
      disabled={isError}
      status={isError ? "error" : undefined}
      showSearch={{
        optionFilterProp: "label",
      }}
      allowClear
      onChange={(nextValue) => {
        onChange(!nextValue || nextValue === "ALL" ? null : nextValue);
      }}
    />
  );
};
