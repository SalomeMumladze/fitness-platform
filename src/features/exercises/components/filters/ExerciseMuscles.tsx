import { Select } from "antd";

import { useGetExerciseMusclesQuery } from "@/features/exercises/api/exercisesApi";

import type { Language } from "@/features/exercises//types/exercise.types";

interface ExerciseMusclesProps {
  language: Language;
  value: string[];
  onChange: (value: string[]) => void;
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

  const options = muscles.map((muscle) => ({
    label: muscle.name,
    value: muscle.slug,
  }));

  return (
    <Select<string[]>
      mode="multiple"
      className="w-full"
      aria-label="Muscle groups"
      placeholder={language === "KA" ? "აირჩიეთ კუნთები" : "Select muscles"}
      value={value}
      options={options}
      onChange={onChange}
      loading={isFetching}
      disabled={isError}
      status={isError ? "error" : undefined}
      showSearch={{
        optionFilterProp: "label",
      }}
      maxTagCount="responsive"
      allowClear
    />
  );
};
