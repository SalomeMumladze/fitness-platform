import { useParams } from "react-router-dom";
import { skipToken } from "@reduxjs/toolkit/query";

import { useLanguage } from "@/features/language/hooks/useLanguage";

import { useGetExerciseByIdQuery } from "../api/exercisesApi";

export const useExerciseDetails = () => {
  const { id } = useParams<{ id: string }>();

  const { language } = useLanguage();

  const query = useGetExerciseByIdQuery(id ? { id, language } : skipToken);

  return {
    language,
    exercise: query.currentData,

    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,

    error: query.error,
    refetch: query.refetch,
  };
};
