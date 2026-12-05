import { Input, Select, Button } from "antd";
import { Search, RotateCcw } from "lucide-react";

import {
  DIFFICULTY_OPTIONS,
  SORT_OPTIONS,
} from "../constants/exercise.constants";
import { ExerciseCategories } from "../components/ExerciseCategories";
import { ExerciseEquipment } from "../components/ExerciseEquipment";
import type { ExerciseFilters as Filters } from "../types/exercise.types";
import { ExerciseMuscles } from "./ExerciseMuscles";

interface ExerciseFiltersProps {
  filters: Filters;
  onChange: (filters: Partial<Filters>) => void;
  onReset: () => void;
}

export const ExerciseFilters = ({
  filters,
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
        value={filters.search}
        onChange={(e) => onChange({ search: e.target.value })}
        className="xl:flex-1"
      />

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4 xl:flex">
        <ExerciseCategories
          language="EN"
          selectedCategory={
            filters.category === "ALL" ? null : filters.category
          }
          onChange={(category) => onChange({ category: category ?? "ALL" })}
        />
        <ExerciseEquipment
          language="EN"
          value={filters.equipment === "ALL" ? null : filters.equipment}
          onChange={(equipment) => onChange({ equipment: equipment ?? "ALL" })}
        />
        <ExerciseMuscles
          language="EN"
          value={filters.muscle}
          onChange={(muscle) => onChange({ muscle: muscle ?? "ALL" })}
        />
        <Select
          size="large"
          value={filters.difficulty}
          options={DIFFICULTY_OPTIONS}
          onChange={(difficulty) => onChange({ difficulty })}
          className="w-full xl:w-36"
        />

        <Select
          size="large"
          value={filters.sort}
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
