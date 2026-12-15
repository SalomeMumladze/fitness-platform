import { ExerciseCategories } from "./ExerciseCategories";
import { ExerciseMuscles } from "./ExerciseMuscles";
import { ExerciseEquipment } from "./ExerciseEquipment";
import { ExerciseDifficulty } from "./ExerciseDifficulty";
import { ExerciseMuscleRole } from "./ExerciseMuscleRole";
import { ExerciseLocations } from "./ExerciseLocations";
import { ExerciseMechanic } from "./ExerciseMechanic";
import { ExerciseForce } from "./ExerciseForce";

import type {
  Language,
  ExerciseFilters as FilterValues,
} from "@/features/exercises/types/exercise.types";

interface ExerciseFiltersProps {
  language: Language;
  filters: FilterValues;
  onChange: (values: Partial<FilterValues>) => void;
}

export const ExerciseFilters = ({
  language,
  filters,
  onChange,
}: ExerciseFiltersProps) => {
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-5">
      <div className="min-w-0 space-y-2">
        <span className="block text-sm font-medium">Category</span>

        <ExerciseCategories
          language={language}
          selectedCategory={filters.category}
          onChange={(category) => onChange({ category: category ?? "ALL" })}
        />
      </div>

      <div className="min-w-0 space-y-2">
        <span className="block text-sm font-medium">Muscle groups</span>

        <ExerciseMuscles
          language={language}
          value={filters.muscle}
          onChange={(muscle) => onChange({ muscle })}
        />
      </div>

      <div className="min-w-0 space-y-2">
        <span className="block text-sm font-medium">Equipment</span>

        <ExerciseEquipment
          language={language}
          value={filters.equipment}
          onChange={(equipment) => onChange({ equipment })}
        />
      </div>

      <div className="min-w-0 space-y-2">
        <span className="block text-sm font-medium">Difficulty</span>

        <ExerciseDifficulty
          value={filters.difficulty}
          onChange={(difficulty) => onChange({ difficulty })}
        />
      </div>

      <div className="min-w-0 space-y-2">
        <span className="block text-sm font-medium">Muscle role</span>

        <ExerciseMuscleRole
          value={filters.muscleRole}
          onChange={(muscleRole) => onChange({ muscleRole })}
        />
      </div>

      <div className="min-w-0 space-y-2">
        <span className="block text-sm font-medium">Workout location</span>

        <ExerciseLocations
          value={filters.location}
          onChange={(location) => onChange({ location })}
        />
      </div>

      <div className="min-w-0 space-y-2">
        <span className="block text-sm font-medium">Mechanic</span>

        <ExerciseMechanic
          value={filters.mechanic}
          onChange={(mechanic) => onChange({ mechanic })}
        />
      </div>

      <div className="min-w-0 space-y-2">
        <span className="block text-sm font-medium">Force</span>

        <ExerciseForce
          value={filters.force}
          onChange={(force) => onChange({ force })}
        />
      </div>
    </div>
  );
};
