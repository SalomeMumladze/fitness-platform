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

  // Reset pagination when the language changes.
  useEffect(() => {
    if (previousLanguage.current === language) return;

    previousLanguage.current = language;

    setPage(1);
  }, [language, setPage]);

  // Build API query parameters.
  const params: GetExercisesParams = {
    language,

    search: debouncedSearch || undefined,

    category: filters.category === "ALL" ? undefined : filters.category,

    muscle: filters.muscle === "ALL" ? undefined : filters.muscle,

    equipment: filters.equipment === "ALL" ? undefined : filters.equipment,

    difficulty: filters.difficulty === "ALL" ? undefined : filters.difficulty,

    sort: filters.sort === "NAME_DESC" ? "NAME_DESC" : "NAME_ASC",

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
