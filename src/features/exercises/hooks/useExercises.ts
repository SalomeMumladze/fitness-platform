import { useEffect, useRef, useState } from "react";

import { useLanguage } from "@/features/language/hooks/useLanguage";

import { useGetExercisesQuery } from "../api/exercisesApi";

import { useExerciseFilters } from "./useExerciseFilters";

import {
  EXERCISE_PAGE_SIZE,
  EXERCISE_SEARCH_DELAY,
} from "../constants/exercise.constants";

import type { GetExercisesParams } from "../types/exercise.types";

export const useExercises = () => {
  const { language } = useLanguage();

  const filterState = useExerciseFilters();

  const { filters, page, setPage, search } = filterState;

  const [debouncedSearch, setDebouncedSearch] = useState(search.trim());

  const previousLanguage = useRef(language);

  // Debounce search requests.
  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedSearch(search.trim());
    }, EXERCISE_SEARCH_DELAY);

    return () => clearTimeout(timeout);
  }, [search]);

  // Reset pagination when language changes.
  useEffect(() => {
    if (previousLanguage.current === language) return;

    previousLanguage.current = language;

    setPage(1);
  }, [language, setPage]);

  const params: GetExercisesParams = {
    language,
    search: debouncedSearch || undefined,
    category: filters.category === "ALL" ? undefined : filters.category,
    muscle: filters.muscle.length ? filters.muscle.join(",") : undefined,
    equipment: filters.equipment.length
      ? filters.equipment.join(",")
      : undefined,
    difficulty: filters.difficulty === "ALL" ? undefined : filters.difficulty,
    muscleRole: filters.muscleRole === "ALL" ? undefined : filters.muscleRole,
    location: filters.location.length ? filters.location.join(",") : undefined,
    mechanic: filters.mechanic === "ALL" ? undefined : filters.mechanic,
    force: filters.force === "ALL" ? undefined : filters.force,
    sort: filters.sort || undefined,
    favoritesOnly: filters.favoritesOnly || undefined,
    customOnly: filters.customOnly || undefined,
    visibility: filters.visibility,
    page,
    limit: EXERCISE_PAGE_SIZE,
  };

  const query = useGetExercisesQuery(params);

  return {
    ...filterState,

    language,

    exercises: query.currentData?.items ?? [],
    pagination: query.currentData?.meta,

    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,

    refetch: query.refetch,

    pageSize: EXERCISE_PAGE_SIZE,
  };
};
