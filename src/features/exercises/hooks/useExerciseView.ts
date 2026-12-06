import { useUrlSearchParams } from "@/shared/hooks/useUrlSearchParams";

import { getEnumParam } from "@/shared/utils/searchParams";

import {
  DEFAULT_EXERCISE_VIEW,
  EXERCISE_VIEW_OPTIONS,
} from "../constants/exercise.constants";

import type { ExerciseView } from "../types/exercise.types";

export const useExerciseView = () => {
  const { params, updateParams } = useUrlSearchParams();

  const view = getEnumParam(
    params,
    "view",
    EXERCISE_VIEW_OPTIONS,
    DEFAULT_EXERCISE_VIEW,
  );

  const setView = (view: ExerciseView) => {
    updateParams({ view }, { view: DEFAULT_EXERCISE_VIEW });
  };

  return {
    view,
    setView,
    isGrid: view === "grid",
    isList: view === "list",
  };
};
