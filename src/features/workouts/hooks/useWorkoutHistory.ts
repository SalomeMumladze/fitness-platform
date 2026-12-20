import { useEffect, useState } from "react";

import { useGetSessionHistoryQuery } from "../api/sessionApi";

import type { SessionHistoryParams } from "../types/session.types";

export type WorkoutHistoryFilters = Pick<
  SessionHistoryParams,
  "from" | "to" | "routineId" | "exerciseId"
>;

const DEFAULT_PAGE_SIZE = 20;

export const useWorkoutHistory = () => {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);

  const [filters, setFilters] = useState<WorkoutHistoryFilters>({});

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setDebouncedSearch(search.trim());
      setPage(1);
    }, 300);

    return () => window.clearTimeout(timeout);
  }, [search]);

  const query = useGetSessionHistoryQuery({
    page,
    limit: pageSize,
    search: debouncedSearch || undefined,
    ...filters,
  });

  const updateFilters = (changes: Partial<WorkoutHistoryFilters>) => {
    setFilters((previous) => ({
      ...previous,
      ...changes,
    }));

    setPage(1);
  };

  const resetFilters = () => {
    setFilters({});
    setSearch("");
    setDebouncedSearch("");
    setPage(1);
  };

  const updatePagination = (nextPage: number, nextPageSize: number) => {
    setPage(nextPageSize !== pageSize ? 1 : nextPage);
    setPageSize(nextPageSize);
  };

  const activeFilterCount = [
    filters.from || filters.to,
    filters.routineId,
    filters.exerciseId,
  ].filter(Boolean).length;

  return {
    workouts: query.currentData?.items ?? [],
    pagination: query.currentData?.meta,

    search,
    setSearch,

    filters,
    updateFilters,
    resetFilters,
    activeFilterCount,

    page,
    pageSize,
    updatePagination,

    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    error: query.error,
    refetch: query.refetch,
  };
};
