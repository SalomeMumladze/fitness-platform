import { useEffect, useState } from "react";

import { useGetExercisesQuery } from "../api/exercisesApi";

import type { Language, GetExercisesParams } from "../types/exercise.types";

type Filters = Omit<GetExercisesParams, "language" | "page" | "limit">;

const DEFAULT_FILTERS: Filters = {
  search: "",
  sort: "NAME_ASC",
};

const PAGE_SIZE = 30;
const SEARCH_DELAY = 700;

export const useExercises = (language: Language = "KA") => {
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);
  const [page, setPage] = useState(1);
  const [debouncedSearch, setDebouncedSearch] = useState("");

  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedSearch(filters.search?.trim() ?? "");
    }, SEARCH_DELAY);

    return () => clearTimeout(timeout);
  }, [filters.search]);

  const query = useGetExercisesQuery({
    ...filters,
    language,
    search: debouncedSearch || undefined,
    page,
    limit: PAGE_SIZE,
  });

  const updateFilters = (values: Partial<Filters>) => {
    setFilters((previous) => ({
      ...previous,
      ...values,
    }));

    setPage(1);
  };

  const resetFilters = () => {
    setFilters(DEFAULT_FILTERS);
    setDebouncedSearch("");
    setPage(1);
  };

  return {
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
