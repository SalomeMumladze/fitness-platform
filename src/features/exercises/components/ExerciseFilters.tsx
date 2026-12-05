import { Input, Select, Button } from "antd";
import { Search, RotateCcw } from "lucide-react";

import {
  DIFFICULTY_OPTIONS,
  SORT_OPTIONS,
} from "../constants/exercise.constants";

import type { ExerciseFilters as Filters } from "../types/exercise.types";

interface ExerciseFiltersProps {
  filters: Filters;
  onChange: (filters: Partial<Filters>) => void;
  onReset: () => void;
}

export const ExerciseFilters = ({
  onChange,
  onReset,
}: ExerciseFiltersProps) => {
  return (
    <div className="flex flex-col gap-3 xl:flex-row">
      <Input
        size="large"
        allowClear
        prefix={<Search size={18} />}
        placeholder="Search by name or muscle..."
        onChange={(e) => onChange({ search: e.target.value })}
        className="xl:flex-1"
      />

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4 xl:flex">
        <Select
          size="large"
          options={DIFFICULTY_OPTIONS}
          onChange={(difficulty) => onChange({ difficulty })}
          className="w-full xl:w-36"
        />

        <Select
          size="large"
          options={SORT_OPTIONS}
          onChange={(sort) => onChange({ sort })}
          className="w-full xl:w-40"
        />
      </div>

      <Button
        size="large"
        icon={<RotateCcw size={16} />}
        onClick={onReset}
        aria-label="Reset filters"
      />
    </div>
  );
};
