import { Select } from "antd";

import { useGetExerciseEquipmentQuery } from "../api/exercisesApi";
import type { Language } from "../types/exercise.types";

interface ExerciseEquipmentProps {
  language?: Language;
  value: string;
  onChange: (value: string) => void;
}

export const ExerciseEquipment = ({
  language = "KA",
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
      label: language === "KA" ? "ყველა ინვენტარი" : "All equipment",
      value: "ALL",
    },
    {
      label: language === "KA" ? "ინვენტარის გარეშე" : "Bodyweight",
      value: "BODYWEIGHT",
    },
    ...equipment.map(({ name, slug }) => ({
      label: name,
      value: slug,
    })),
  ];

  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-medium text-gray-700">
        {language === "KA" ? "ინვენტარი" : "Equipment"}
      </label>

      <Select
        className="w-full"
        size="large"
        value={value}
        options={options}
        onChange={onChange}
        loading={isFetching}
        disabled={isError}
        status={isError ? "error" : undefined}
        showSearch={{ optionFilterProp: "label" }}
      />

      {isError && (
        <span className="text-xs text-red-500">Failed to load equipment.</span>
      )}
    </div>
  );
};
