import { Select } from "antd";

type SortValue = "NAME_ASC" | "NAME_DESC";

interface ExerciseSortProps {
  value: SortValue;
  onChange: (value: SortValue) => void;
}

const OPTIONS = [
  {
    label: "Name A–Z",
    value: "NAME_ASC",
  },
  {
    label: "Name Z–A",
    value: "NAME_DESC",
  },
];

export const ExerciseSort = ({ value, onChange }: ExerciseSortProps) => {
  return (
    <Select<SortValue>
      size="large"
      className="w-full"
      aria-label="Sort exercises"
      value={value}
      onChange={onChange}
      options={OPTIONS}
    />
  );
};
