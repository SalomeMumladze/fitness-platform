import { useMemo, useState } from "react";

import { INITIAL_EXERCISE_FILTERS } from "../constants/exercise.constants";
import { filterExercises } from "../utils/filterExercises";

import type { Exercise, ExerciseFilters } from "../types/exercise.types";

export const useExerciseFilters = (exercises: Exercise[]) => {
  const [filters, setFilters] = useState<ExerciseFilters>(
    INITIAL_EXERCISE_FILTERS,
  );

  const filteredExercises = useMemo(
    () => filterExercises(exercises, filters),
    [exercises, filters],
  );

  const updateFilters = (values: Partial<ExerciseFilters>) => {
    setFilters((prev) => ({ ...prev, ...values }));
  };

  const resetFilters = () => {
    setFilters(INITIAL_EXERCISE_FILTERS);
  };

  return {
    filters,
    filteredExercises,
    updateFilters,
    resetFilters,
  };
};
