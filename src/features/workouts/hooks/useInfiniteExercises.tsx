import { useEffect, useState } from "react";

import { useGetExercisesQuery } from "@/features/exercises/api/exercisesApi";

import { EXERCISE_PICKER_PAGE_SIZE } from "../types/exercise-picker.constants";

import type { Language } from "@/features/language/types/language.types";
import type { ExerciseListItem } from "@/features/exercises/types/exercise.types";
import type { ExerciseScope } from "../types/exercise-picker.types";

interface UseInfiniteExercisesOptions {
  language: Language;
  search: string;
  scope: ExerciseScope;
}

export function useInfiniteExercises({
  language,
  search,
  scope,
}: UseInfiniteExercisesOptions) {
  const [page, setPage] = useState(1);

  const [loadedExercises, setLoadedExercises] = useState<ExerciseListItem[]>(
    [],
  );

  const { currentData, isFetching, isError, refetch } = useGetExercisesQuery({
    language,
    search: search || undefined,
    favoritesOnly: scope === "FAVORITES" || undefined,
    customOnly: scope === "CUSTOM" || undefined,
    visibility: "ACTIVE",
    page,
    limit: EXERCISE_PICKER_PAGE_SIZE,
  });

  const hasNextPage = currentData?.meta.hasNextPage ?? false;

  useEffect(() => {
    if (!currentData) return;

    setLoadedExercises((previous) => {
      if (page === 1) {
        return currentData.items;
      }

      const items = new Map(
        previous.map((exercise) => [exercise.id, exercise]),
      );

      currentData.items.forEach((exercise) => {
        items.set(exercise.id, exercise);
      });

      return Array.from(items.values());
    });
  }, [currentData, page]);

  const loadMore = () => {
    if (isFetching || isError || !hasNextPage) return;

    setPage(page + 1);
  };

  return {
    exercises: loadedExercises,
    total: currentData?.meta.total ?? loadedExercises.length,

    hasNextPage,
    isError,
    isFetching,

    isInitialLoading: isFetching && page === 1,
    isLoadingMore: isFetching && page > 1,

    loadMore,
    refetch,
  };
}
