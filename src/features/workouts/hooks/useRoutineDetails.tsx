import { skipToken } from "@reduxjs/toolkit/query";
import type { Language } from "@/features/language/types/language.types";
import { useGetRoutineByIdQuery } from "../api/routinesApi";

export function useRoutineDetails(id: string | undefined, language: Language) {
  const query = useGetRoutineByIdQuery(id ? { id, language } : skipToken);

  return {
    routine: query.currentData,
    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    refetch: query.refetch,
  };
}
