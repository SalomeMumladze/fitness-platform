import { useCallback } from "react";

import { useUrlSearchParams } from "@/shared/hooks/useUrlSearchParams";

import {
  getStringParam,
  getNumberParam,
  getEnumParam,
  getOptionalNumberParam,
  getBooleanParam,
} from "@/shared/utils/searchParams";

import {
  DEFAULT_FOOD_FILTERS,
  DEFAULT_FOOD_SEARCH_PARAMS,
  DEFAULT_FOOD_VIEW,
  FOOD_PREPARATIONS,
  FOOD_SORT_OPTIONS,
  FOOD_SORT_ORDERS,
  FOOD_VIEW_OPTIONS,
} from "../constants/food.constants";

import type { FoodFilters, FoodView } from "../types/food.types";

export const useFoodFilters = () => {
  const { params, updateParams, clearParams } = useUrlSearchParams();

  // Read all filters from the URL.
  const filters: FoodFilters = {
    ...DEFAULT_FOOD_FILTERS,

    search: getStringParam(params, "search"),

    category: getStringParam(params, "category") || "ALL",

    preparation: getEnumParam(params, "preparation", FOOD_PREPARATIONS, "ALL"),

    maxCalories: getOptionalNumberParam(params, "maxCalories"),

    minProtein: getOptionalNumberParam(params, "minProtein"),

    maxCarbohydrates: getOptionalNumberParam(params, "maxCarbohydrates"),

    maxFat: getOptionalNumberParam(params, "maxFat"),

    sortBy: getEnumParam(params, "sortBy", FOOD_SORT_OPTIONS, "createdAt"),

    sortOrder: getEnumParam(params, "sortOrder", FOOD_SORT_ORDERS, "desc"),

    favoritesOnly: getBooleanParam(params, "favoritesOnly", false),
    customOnly: getBooleanParam(params, "customOnly", false),
  };

  const page = Math.min(10000, getNumberParam(params, "page", 1));

  const view = getEnumParam(
    params,
    "view",
    FOOD_VIEW_OPTIONS,
    DEFAULT_FOOD_VIEW,
  );

  // Update filters and reset pagination.
  const updateFilters = useCallback(
    (values: Partial<FoodFilters>) => {
      updateParams(
        { ...values },
        { ...DEFAULT_FOOD_SEARCH_PARAMS },
        { resetKeys: ["page"] },
      );
    },
    [updateParams],
  );

  // Update search.
  const setSearch = useCallback(
    (search: string) => {
      updateFilters({ search });
    },
    [updateFilters],
  );

  // Update pagination.
  const setPage = useCallback(
    (page: number) => {
      updateParams({ page }, { page: 1 });
    },
    [updateParams],
  );

  // Update the layout.
  const setView = useCallback(
    (view: FoodView) => {
      updateParams({ view }, { view: DEFAULT_FOOD_VIEW });
    },
    [updateParams],
  );

  // Reset filters while preserving the selected layout.
  const resetFilters = useCallback(() => {
    clearParams([...Object.keys(DEFAULT_FOOD_FILTERS), "page"]);
  }, [clearParams]);

  // Count active filter groups.
  const activeFilterCount = [
    filters.category !== "ALL",
    filters.preparation !== "ALL",
    filters.maxCalories !== undefined,
    filters.minProtein !== undefined,
    filters.maxCarbohydrates !== undefined,
    filters.maxFat !== undefined,
    filters.favoritesOnly === true,
    filters.customOnly === true,
  ].filter(Boolean).length;

  return {
    filters,
    activeFilterCount,

    search: filters.search,
    setSearch,

    page,
    setPage,

    view,
    setView,

    isGrid: view === "grid",
    isList: view === "list",

    updateFilters,
    resetFilters,
  };
};
