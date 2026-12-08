import { useParams } from "react-router-dom";

import { skipToken } from "@reduxjs/toolkit/query";

import { useLanguage } from "@/features/language/hooks/useLanguage";

import { useGetFoodByIdQuery } from "../api/food.api";

export const useFoodDetails = () => {
  const { id } = useParams<{ id: string }>();

  const { language } = useLanguage();

  const query = useGetFoodByIdQuery(id ? { id, language } : skipToken);

  return {
    id,
    language,

    food: query.currentData,

    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,

    error: query.error,
    refetch: query.refetch,
  };
};
