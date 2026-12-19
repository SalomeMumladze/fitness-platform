import { useMemo, useState } from "react";

import type { Language } from "@/features/language/types/language.types";

import { useGetRoutinesQuery } from "../api/routinesApi";

export type RoutineSort = "RECENT" | "NAME_ASC" | "NAME_DESC";

export function useRoutines(language: Language) {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<RoutineSort>("RECENT");

  const { data, isLoading, isFetching, isError, refetch } =
    useGetRoutinesQuery(language);

  const routines = useMemo(() => {
    const query = search.trim().toLowerCase();

    const items = (data ?? []).filter((routine) =>
      [
        routine.name,
        routine.description ?? "",
        ...routine.exercises.map((exercise) => exercise.exercise.name),
      ].some((value) => value.toLowerCase().includes(query)),
    );

    return items.sort((a, b) => {
      switch (sort) {
        case "NAME_ASC":
          return a.name.localeCompare(b.name, language.toLowerCase());

        case "NAME_DESC":
          return b.name.localeCompare(a.name, language.toLowerCase());

        default:
          return (
            new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
          );
      }
    });
  }, [data, search, sort, language]);

  return {
    routines,
    allRoutines: data ?? [],

    total: data?.length ?? 0,
    filteredTotal: routines.length,

    search,
    setSearch,

    sort,
    setSort,

    isLoading,
    isFetching,
    isError,
    refetch,
  };
}
