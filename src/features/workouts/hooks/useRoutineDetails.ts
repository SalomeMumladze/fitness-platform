import { skipToken } from "@reduxjs/toolkit/query";

import type { Language } from "@/features/language/types/language.types";

import { useGetRoutineByIdQuery } from "../api/routinesApi";

export function useRoutineDetails(id: string | undefined, language: Language) {
  const { data, isLoading, isFetching, isError, refetch } =
    useGetRoutineByIdQuery(id ? { id, language } : skipToken);

  return {
    routine: data,
    isLoading,
    isFetching,
    isError,
    refetch,
  };
}
