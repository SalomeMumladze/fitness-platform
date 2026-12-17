import { FilterField } from "@/components/FilterField";

import { ExerciseCategories } from "./ExerciseCategories";
import { ExerciseMuscles } from "./ExerciseMuscles";
import { ExerciseEquipment } from "./ExerciseEquipment";
import { ExerciseDifficulty } from "./ExerciseDifficulty";
import { ExerciseMuscleRole } from "./ExerciseMuscleRole";
import { ExerciseLocations } from "./ExerciseLocations";
import { ExerciseMechanic } from "./ExerciseMechanic";
import { ExerciseForce } from "./ExerciseForce";
import { ExerciseOwnershipFilters } from "./ExerciseOwnershipFilters";
import { ExerciseVisibilityFilter } from "./ExerciseVisibilityFilter";

import { EXERCISE_TRANSLATIONS } from "../../constants/exercise.translations";

import type {
  Language,
  ExerciseFilters as FilterValues,
} from "../../types/exercise.types";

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
  const t = EXERCISE_TRANSLATIONS[language].filters;

  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-2">
      <div className="col-span-2">
        <FilterField label={language === "KA" ? "ხილვადობა" : "Visibility"}>
          <ExerciseVisibilityFilter
            language={language}
            value={filters.visibility}
            onChange={(visibility) => onChange({ visibility })}
          />
        </FilterField>
      </div>

      <FilterField label={t.category}>
        <ExerciseCategories
          language={language}
          selectedCategory={filters.category}
          onChange={(category) => onChange({ category: category ?? "ALL" })}
        />
      </FilterField>

      <FilterField label={t.equipment}>
        <ExerciseEquipment
          language={language}
          value={filters.equipment}
          onChange={(equipment) => onChange({ equipment })}
        />
      </FilterField>

      <FilterField
        label={language === "KA" ? "კუნთების ჯგუფები" : "Muscle Groups"}
      >
        <ExerciseMuscles
          language={language}
          level="GROUP"
          value={filters.muscle}
          onChange={(muscle) => onChange({ muscle })}
        />
      </FilterField>

      <FilterField
        label={language === "KA" ? "ანატომიური კუნთები" : "Anatomical Muscles"}
      >
        <ExerciseMuscles
          language={language}
          level="ANATOMICAL"
          value={filters.muscle}
          onChange={(muscle) => onChange({ muscle })}
        />
      </FilterField>

      <FilterField label={t.difficulty}>
        <ExerciseDifficulty
          language={language}
          value={filters.difficulty}
          onChange={(difficulty) => onChange({ difficulty })}
        />
      </FilterField>

      <FilterField label={t.muscleRole}>
        <ExerciseMuscleRole
          language={language}
          value={filters.muscleRole}
          onChange={(muscleRole) => onChange({ muscleRole })}
        />
      </FilterField>

      <FilterField label={t.location}>
        <ExerciseLocations
          language={language}
          value={filters.location}
          onChange={(location) => onChange({ location })}
        />
      </FilterField>

      <FilterField label={t.mechanic}>
        <ExerciseMechanic
          language={language}
          value={filters.mechanic}
          onChange={(mechanic) => onChange({ mechanic })}
        />
      </FilterField>

      <FilterField label={t.force}>
        <ExerciseForce
          language={language}
          value={filters.force}
          onChange={(force) => onChange({ force })}
        />
      </FilterField>

      <div className="col-span-2">
        <ExerciseOwnershipFilters filters={filters} onChange={onChange} />
      </div>
    </div>
  );
};
