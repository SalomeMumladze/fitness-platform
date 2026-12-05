import { Select } from "antd";

import { useGetExerciseEquipmentQuery } from "../api/exercisesApi";
import type { Language } from "../types/exercise.types";

interface ExerciseEquipmentProps {
  language: Language;
  value: string | null;
  onChange: (equipment: string | null) => void;
}

export const ExerciseEquipment = ({
  language,
  value,
  onChange,
}: ExerciseEquipmentProps) => {
  const {
    currentData: equipment = [],
    isFetching,
    isError,
  } = useGetExerciseEquipmentQuery(language);

  const options = [
    {
      label: language === "KA" ? "ინვენტარის გარეშე" : "All equipment",
      value: "ALL",
    },
    ...equipment.map(({ name, slug }) => ({
      label: name,
      value: slug,
    })),
  ];

  if (isError) {
    <span className="text-xs text-red-500">Failed to load equipment.</span>;
  }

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
    />
  );
};
