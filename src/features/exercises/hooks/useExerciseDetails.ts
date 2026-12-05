import { useParams } from "react-router-dom";
import { skipToken } from "@reduxjs/toolkit/query";

import { useGetExerciseByIdQuery } from "../api/exercisesApi";
import type { Language } from "../types/exercise.types";

export const useExerciseDetails = (language: Language = "EN") => {
  const { id } = useParams<{ id: string }>();

  // Skip the request when the route parameter is missing.
  const query = useGetExerciseByIdQuery(
    id ? { id, language } : skipToken,
  );

  // Expose exercise details and request states.
  return {
    exercise: query.currentData,
    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    error: query.error,
    refetch: query.refetch,
  };
};