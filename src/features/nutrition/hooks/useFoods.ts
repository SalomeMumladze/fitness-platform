import { useEffect, useRef, useState } from "react";

import { useLanguage } from "@/features/language/hooks/useLanguage";

import { useGetFoodsQuery } from "../api/food.api";

import { useFoodFilters } from "./useFoodFilters";

import { FOOD_PAGE_SIZE, FOOD_SEARCH_DELAY } from "../constants/food.constants";

import type { GetFoodsParams } from "../types/food.types";

export const useFoods = () => {
  const { language } = useLanguage();

  const filterState = useFoodFilters();

  const { filters, page, setPage, search } = filterState;

  const [debouncedSearch, setDebouncedSearch] = useState(search.trim());

  const previousLanguage = useRef(language);

  // Debounce search requests.
  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedSearch(search.trim());
    }, FOOD_SEARCH_DELAY);

    return () => clearTimeout(timeout);
  }, [search]);

  // Reset pagination when language changes.
  useEffect(() => {
    if (previousLanguage.current === language) return;

    previousLanguage.current = language;

    setPage(1);
  }, [language, setPage]);

  // Build server-side filter parameters.
  const params: GetFoodsParams = {
    language,

    search: debouncedSearch || undefined,

    category: filters.category === "ALL" ? undefined : filters.category,

    preparation:
      filters.preparation === "ALL" ? undefined : filters.preparation,

    maxCalories: filters.maxCalories,
    minProtein: filters.minProtein,
    maxCarbohydrates: filters.maxCarbohydrates,
    maxFat: filters.maxFat,

    favoritesOnly: filters.favoritesOnly === true ? true : undefined,
    customOnly: filters.customOnly === true ? true : undefined,
    
    sortBy: filters.sortBy,
    sortOrder: filters.sortOrder,

    page,
    limit: FOOD_PAGE_SIZE,
  };

  const query = useGetFoodsQuery(params);

  return {
    ...filterState,

    language,

    foods: query.currentData?.items ?? [],
    pagination: query.currentData?.pagination,

    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,

    refetch: query.refetch,

    pageSize: FOOD_PAGE_SIZE,
  };
};
