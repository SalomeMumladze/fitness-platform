import { useCallback } from "react";

import { useUrlSearchParams } from "@/shared/hooks/useUrlSearchParams";

import {
  getStringParam,
  getNumberParam,
  getEnumParam,
} from "@/shared/utils/searchParams";

import {
  DEFAULT_EXERCISE_FILTERS,
  DEFAULT_EXERCISE_SEARCH_PARAMS,
  DEFAULT_EXERCISE_VIEW,
  EXERCISE_DIFFICULTIES,
  EXERCISE_SORT_OPTIONS,
  EXERCISE_VIEW_OPTIONS,
} from "../constants/exercise.constants";

import type { ExerciseFilters, ExerciseView } from "../types/exercise.types";

export const useExerciseFilters = () => {
  const { params, updateParams, clearParams } = useUrlSearchParams();

  // Read exercise filters from URL search parameters.
  const filters: ExerciseFilters = {
    ...DEFAULT_EXERCISE_FILTERS,

    search: getStringParam(params, "search"),

    category: getStringParam(params, "category") || "ALL",

    muscle: getStringParam(params, "muscle") || "ALL",

    equipment: getStringParam(params, "equipment") || "ALL",

    difficulty: getEnumParam(
      params,
      "difficulty",
      EXERCISE_DIFFICULTIES,
      "ALL",
    ),

    sort: getEnumParam(params, "sort", EXERCISE_SORT_OPTIONS, "NAME_ASC"),
  };

  // Read pagination and layout preferences.
  const page = getNumberParam(params, "page", 1);

  const view = getEnumParam(
    params,
    "view",
    EXERCISE_VIEW_OPTIONS,
    DEFAULT_EXERCISE_VIEW,
  );

  // Update filters and reset pagination.
  const updateFilters = useCallback(
    (values: Partial<ExerciseFilters>) => {
      updateParams(
        { ...values },
        { ...DEFAULT_EXERCISE_SEARCH_PARAMS },
        { resetKeys: ["page"] },
      );
    },
    [updateParams],
  );

  // Update the search value.
  const setSearch = useCallback(
    (search: string) => {
      updateFilters({ search });
    },
    [updateFilters],
  );

  // Update pagination without modifying filters.
  const setPage = useCallback(
    (page: number) => {
      updateParams({ page }, { page: 1 });
    },
    [updateParams],
  );

  // Update the layout without resetting pagination.
  const setView = useCallback(
    (view: ExerciseView) => {
      updateParams({ view }, { view: DEFAULT_EXERCISE_VIEW });
    },
    [updateParams],
  );

  // Reset filters while preserving the selected layout.
  const resetFilters = useCallback(() => {
    clearParams([...Object.keys(DEFAULT_EXERCISE_FILTERS), "page"]);
  }, [clearParams]);

  return {
    filters,

    search: filters.search,
    setSearch,

    page,
    setPage,

    view,
    setView,

    isGrid: view === "grid",
    isList: view === "list",

    updateFilters,
    resetFilters,
  };
};
