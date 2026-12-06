import { useEffect, useState } from "react";

import { useLanguage } from "@/features/language/hooks/useLanguage";

import { useGetExercisesQuery } from "../api/exercisesApi";

import type {
  ExerciseFilters,
  GetExercisesParams,
} from "../types/exercise.types";

const DEFAULT_FILTERS: ExerciseFilters = {
  search: "",
  category: "ALL",
  muscle: "ALL",
  equipment: "ALL",
  difficulty: "ALL",
  usage: "ALL",
  muscleGroup: "ALL",
  sort: "NAME_ASC",
};

const PAGE_SIZE = 30;
const SEARCH_DELAY = 400;

export const useExercises = () => {
  const { language } = useLanguage();

  const [filters, setFilters] = useState<ExerciseFilters>(DEFAULT_FILTERS);

  const [page, setPage] = useState(1);

  const [debouncedSearch, setDebouncedSearch] = useState("");

  // Debounce search to reduce unnecessary API requests.
  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedSearch(filters.search.trim());
    }, SEARCH_DELAY);

    return () => clearTimeout(timeout);
  }, [filters.search]);

  // Reset pagination when the application language changes.
  useEffect(() => {
    setPage(1);
  }, [language]);

  // Build localized exercise query parameters.
  const params: GetExercisesParams = {
    language,
    search: debouncedSearch || undefined,

    category: filters.category === "ALL" ? undefined : filters.category,

    muscle: filters.muscle === "ALL" ? undefined : filters.muscle,

    equipment: filters.equipment === "ALL" ? undefined : filters.equipment,

    difficulty: filters.difficulty === "ALL" ? undefined : filters.difficulty,

    sort: filters.sort === "NAME_DESC" ? "NAME_DESC" : "NAME_ASC",

    page,
    limit: PAGE_SIZE,
  };

  const query = useGetExercisesQuery(params);

  // Update filters and reset pagination.
  const updateFilters = (values: Partial<ExerciseFilters>) => {
    setFilters((previous) => ({
      ...previous,
      ...values,
    }));

    setPage(1);
  };

  // Restore default filters.
  const resetFilters = () => {
    setFilters(DEFAULT_FILTERS);
    setDebouncedSearch("");
    setPage(1);
  };

  return {
    language,
    exercises: query.currentData?.items ?? [],
    pagination: query.currentData?.meta,

    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,

    refetch: query.refetch,

    filters,
    updateFilters,
    resetFilters,

    page,
    setPage,
    pageSize: PAGE_SIZE,
  };
};
