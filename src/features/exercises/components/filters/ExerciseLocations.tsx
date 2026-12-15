import { Select } from "antd";

import type { ExerciseLocation } from "@/features/exercises/types/exercise.types";

interface ExerciseLocationsProps {
  value: ExerciseLocation[];
  onChange: (value: ExerciseLocation[]) => void;
}

const OPTIONS = [
  { label: "Home", value: "HOME" },
  { label: "Gym", value: "GYM" },
  { label: "Outdoors", value: "OUTDOORS" },
];

export const ExerciseLocations = ({
  value,
  onChange,
}: ExerciseLocationsProps) => {
  return (
    <Select<ExerciseLocation[]>
      mode="multiple"
      size="large"
      className="w-full"
      aria-label="Workout locations"
      placeholder="All locations"
      value={value}
      onChange={onChange}
      options={OPTIONS}
      maxTagCount="responsive"
      allowClear
    />
  );
};
