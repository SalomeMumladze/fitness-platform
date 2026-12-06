import { ExerciseCategories } from "./ExerciseCategories";
import { ExerciseMuscles } from "./ExerciseMuscles";
import { ExerciseEquipment } from "./ExerciseEquipment";

import type {
  Language,
  ExerciseFilters as ExerciseFilterValues,
} from "../types/exercise.types";

interface ExerciseFiltersProps {
  language: Language;
  filters: ExerciseFilterValues;
  onChange: (
    values: Partial<ExerciseFilterValues>,
  ) => void;
  vertical?: boolean;
}

export const ExerciseFilters = ({
  language,
  filters,
  onChange,
  vertical = false,
}: ExerciseFiltersProps) => {
  return (
    <div
      className={
        vertical
          ? "flex flex-col gap-5"
          : "grid grid-cols-3 gap-3"
      }
    >
      {/* Category filter */}
      <div className="space-y-2">
        <span className="block text-sm font-medium">
          Category
        </span>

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

      {/* Muscle filter */}
      <div className="space-y-2">
        <span className="block text-sm font-medium">
          Muscle group
        </span>

        <ExerciseMuscles
          language={language}
          value={filters.muscle}
          onChange={(muscle) =>
            onChange({
              muscle: muscle ?? "ALL",
            })
          }
        />
      </div>

      {/* Equipment filter */}
      <div className="space-y-2">
        <span className="block text-sm font-medium">
          Equipment
        </span>

        <ExerciseEquipment
          language={language}
          value={filters.equipment}
          onChange={(equipment) =>
            onChange({
              equipment: equipment ?? "ALL",
            })
          }
        />
      </div>
    </div>
  );
};