import { useState } from "react";

import { useUrlSearchParams } from "@/shared/hooks/useUrlSearchParams";

import {
  getStringParam,
  getNumberParam,
  getEnumParam,
  getArrayParam,
  getEnumArrayParam,
  getBooleanParam,
} from "@/shared/utils/searchParams";

import {
  DEFAULT_EXERCISE_FILTERS,
  DEFAULT_EXERCISE_SEARCH_PARAMS,
  DEFAULT_EXERCISE_VIEW,
  EXERCISE_DIFFICULTIES,
  EXERCISE_MUSCLE_ROLES,
  EXERCISE_LOCATIONS,
  EXERCISE_MECHANICS,
  EXERCISE_FORCES,
  EXERCISE_VISIBILITIES,
  EXERCISE_SORT_OPTIONS,
  EXERCISE_VIEW_OPTIONS,
} from "../constants/exercise.constants";

import type { ExerciseFilters, ExerciseView } from "../types/exercise.types";

export const useExerciseFilters = () => {
  const { params, updateParams, clearParams } = useUrlSearchParams();

  const filters: ExerciseFilters = {
    ...DEFAULT_EXERCISE_FILTERS,

    search: getStringParam(params, "search"),
    category: getStringParam(params, "category") || "ALL",

    muscle: getArrayParam(params, "muscle").filter((value) => value !== "ALL"),

    equipment: getArrayParam(params, "equipment").filter(
      (value) => value !== "ALL",
    ),

    difficulty: getEnumParam(
      params,
      "difficulty",
      EXERCISE_DIFFICULTIES,
      "ALL",
    ),

    muscleRole: getEnumParam(
      params,
      "muscleRole",
      EXERCISE_MUSCLE_ROLES,
      "ALL",
    ),

    location: getEnumArrayParam(params, "location", EXERCISE_LOCATIONS),

    mechanic: getEnumParam(params, "mechanic", EXERCISE_MECHANICS, "ALL"),

    force: getEnumParam(params, "force", EXERCISE_FORCES, "ALL"),

    visibility: getEnumParam(
      params,
      "visibility",
      EXERCISE_VISIBILITIES,
      "ALL",
    ),

    sort:
      EXERCISE_SORT_OPTIONS.find((value) => value === params.get("sort")) ??
      null,

    favoritesOnly: getBooleanParam(params, "favoritesOnly", false),
    customOnly: getBooleanParam(params, "customOnly", false),
  };

  const page = getNumberParam(params, "page", 1);

  const view = getEnumParam(
    params,
    "view",
    EXERCISE_VIEW_OPTIONS,
    DEFAULT_EXERCISE_VIEW,
  );

  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [draftFilters, setDraftFilters] = useState<ExerciseFilters>(filters);

  const updateFilters = (values: Partial<ExerciseFilters>) => {
    updateParams(
      values,
      { ...DEFAULT_EXERCISE_SEARCH_PARAMS },
      { resetKeys: ["page"] },
    );
  };

  const onFilterOpenChange = (open: boolean) => {
    if (open) {
      setDraftFilters({ ...filters });
    }

    setIsFilterOpen(open);
  };

  const updateDraftFilters = (values: Partial<ExerciseFilters>) => {
    setDraftFilters((previous) => ({
      ...previous,
      ...values,
    }));
  };

  const applyFilters = () => {
    updateFilters({
      ...draftFilters,
      search: filters.search,
      sort: filters.sort,
      usage: filters.usage,
    });

    setIsFilterOpen(false);
  };

  const resetPanelFilters = () => {
    const nextFilters: ExerciseFilters = {
      ...DEFAULT_EXERCISE_FILTERS,
      search: filters.search,
      sort: filters.sort,
      usage: filters.usage,
    };

    setDraftFilters(nextFilters);
    updateFilters(nextFilters);
    setIsFilterOpen(false);
  };

  const resetFilters = () => {
    clearParams([...Object.keys(DEFAULT_EXERCISE_FILTERS), "page"]);

    setDraftFilters({ ...DEFAULT_EXERCISE_FILTERS });
    setIsFilterOpen(false);
  };

  const setSearch = (search: string) => {
    updateFilters({ search });
  };

  const setPage = (page: number) => {
    updateParams({ page }, { page: 1 });
  };

  const setView = (view: ExerciseView) => {
    updateParams({ view }, { view: DEFAULT_EXERCISE_VIEW });
  };

  const activeFilterCount = [
    filters.category !== "ALL",
    filters.muscle.length > 0,
    filters.equipment.length > 0,
    filters.difficulty !== "ALL",
    filters.muscleRole !== "ALL",
    filters.location.length > 0,
    filters.mechanic !== "ALL",
    filters.force !== "ALL",
    filters.visibility !== "ALL",
    filters.favoritesOnly,
    filters.customOnly,
  ].filter(Boolean).length;

  return {
    filters,
    activeFilterCount,
    updateFilters,
    resetFilters,

    filterPanel: {
      open: isFilterOpen,
      draft: draftFilters,
      onOpenChange: onFilterOpenChange,
      onChange: updateDraftFilters,
      onSubmit: applyFilters,
      onReset: resetPanelFilters,
    },

    search: filters.search,
    setSearch,

    page,
    setPage,

    view,
    setView,

    isGrid: view === "grid",
    isList: view === "list",
  };
};
