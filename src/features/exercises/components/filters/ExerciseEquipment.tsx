import { Select } from "antd";

import { useGetExerciseEquipmentQuery } from "@/features/exercises/api/exercisesApi";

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
  const {
    currentData: equipment = [],
    isFetching,
    isError,
  } = useGetExerciseEquipmentQuery(language);

  const options = [
    {
      label: language === "KA" ? "ინვენტარის გარეშე" : "Bodyweight",
      value: "BODYWEIGHT",
    },

    ...equipment.map((item) => ({
      label: item.name,
      value: item.slug,
    })),
  ];

  return (
    <Select<string[]>
      mode="multiple"
      size="large"
      className="w-full"
      aria-label="Equipment"
      placeholder="All equipment"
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
