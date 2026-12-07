import { useState } from "react";

import { Button } from "antd";

import { ChevronDown, ChevronUp, SlidersHorizontal } from "lucide-react";

import { ExerciseCategories } from "./ExerciseCategories";
import { ExerciseMuscles } from "./ExerciseMuscles";
import { ExerciseEquipment } from "./ExerciseEquipment";
import { ExerciseDifficulty } from "./ExerciseDifficulty";
import { ExerciseMuscleRole } from "./ExerciseMuscleRole";
import { ExerciseLocations } from "./ExerciseLocations";
import { ExerciseMechanic } from "./ExerciseMechanic";
import { ExerciseForce } from "./ExerciseForce";
import { ExerciseSort } from "./ExerciseSort";

import type {
  Language,
  ExerciseFilters as FilterValues,
} from "../types/exercise.types";

interface ExerciseFiltersProps {
  language: Language;
  filters: FilterValues;
  onChange: (values: Partial<FilterValues>) => void;
  vertical?: boolean;
}

export const ExerciseFilters = ({
  language,
  filters,
  onChange,
  vertical = false,
}: ExerciseFiltersProps) => {
  const [advancedOpen, setAdvancedOpen] = useState(false);

  const advancedFilterCount = [
    filters.muscleRole !== "ALL",
    filters.location.length > 0,
    filters.mechanic !== "ALL",
    filters.force !== "ALL",
    filters.sort !== "NAME_ASC",
  ].filter(Boolean).length;

  const showAdvanced = vertical || advancedOpen || advancedFilterCount > 0;

  const layout = vertical
    ? "flex flex-col gap-4"
    : "grid grid-cols-2 gap-4 xl:grid-cols-4";

  return (
    <div className="space-y-4">
      {/* Basic filters */}
      <div className={layout}>
        <div className="space-y-2">
          <span className="block text-sm font-medium">Category</span>

          <ExerciseCategories
            language={language}
            selectedCategory={filters.category}
            onChange={(category) =>
              onChange({
                category: category ?? "ALL",
              })
            }
          />
        </div>

        <div className="space-y-2">
          <span className="block text-sm font-medium">Muscle groups</span>

          <ExerciseMuscles
            language={language}
            value={filters.muscle}
            onChange={(muscle) => onChange({ muscle })}
          />
        </div>

        <div className="space-y-2">
          <span className="block text-sm font-medium">Equipment</span>

          <ExerciseEquipment
            language={language}
            value={filters.equipment}
            onChange={(equipment) => onChange({ equipment })}
          />
        </div>

        <div className="space-y-2">
          <span className="block text-sm font-medium">Difficulty</span>

          <ExerciseDifficulty
            value={filters.difficulty}
            onChange={(difficulty) => onChange({ difficulty })}
          />
        </div>
      </div>

      {/* Advanced filter toggle */}
      {!vertical && (
        <Button
          type="text"
          icon={<SlidersHorizontal size={16} />}
          onClick={() => setAdvancedOpen((value) => !value)}
          aria-expanded={showAdvanced}
          disabled={advancedFilterCount > 0}
        >
          <span>Advanced filters</span>

          {advancedFilterCount > 0 && <span>({advancedFilterCount})</span>}

          {showAdvanced ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </Button>
      )}

      {/* Advanced filters */}
      {showAdvanced && (
        <div className={layout}>
          <div className="space-y-2">
            <span className="block text-sm font-medium">Muscle role</span>

            <ExerciseMuscleRole
              value={filters.muscleRole}
              onChange={(muscleRole) => onChange({ muscleRole })}
            />
          </div>

          <div className="space-y-2">
            <span className="block text-sm font-medium">Workout location</span>

            <ExerciseLocations
              value={filters.location}
              onChange={(location) => onChange({ location })}
            />
          </div>

          <div className="space-y-2">
            <span className="block text-sm font-medium">Mechanic</span>

            <ExerciseMechanic
              value={filters.mechanic}
              onChange={(mechanic) => onChange({ mechanic })}
            />
          </div>

          <div className="space-y-2">
            <span className="block text-sm font-medium">Force</span>

            <ExerciseForce
              value={filters.force}
              onChange={(force) => onChange({ force })}
            />
          </div>

          <div className="space-y-2">
            <span className="block text-sm font-medium">Sort by</span>

            <ExerciseSort
              value={filters.sort === "NAME_DESC" ? "NAME_DESC" : "NAME_ASC"}
              onChange={(sort) => onChange({ sort })}
            />
          </div>
        </div>
      )}
    </div>
  );
};
