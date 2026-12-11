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
  FOOD_SOURCES,
  FOOD_DATA_TYPES,
  FOOD_SORT_OPTIONS,
  FOOD_SORT_ORDERS,
  FOOD_VIEW_OPTIONS,
  FOOD_NUTRITION_RANGES,
} from "../constants/food.constants";

import type {
  FoodFilters,
  FoodView,
  FoodNutritionFilters,
} from "../types/food.types";

export const useFoodFilters = () => {
  const { params, updateParams, clearParams } = useUrlSearchParams();

  const nutritionFilters: FoodNutritionFilters = {};

  for (const { min, max } of FOOD_NUTRITION_RANGES) {
    nutritionFilters[min] = getOptionalNumberParam(params, min);
    nutritionFilters[max] = getOptionalNumberParam(params, max);
  }

  const filters: FoodFilters = {
    ...DEFAULT_FOOD_FILTERS,
    ...nutritionFilters,

    search: getStringParam(params, "search"),
    category: getStringParam(params, "category") || "ALL",

    source: getEnumParam(params, "source", FOOD_SOURCES, "ALL"),

    dataType: getEnumParam(params, "dataType", FOOD_DATA_TYPES, "ALL"),

    preparation: getEnumParam(params, "preparation", FOOD_PREPARATIONS, "ALL"),

    sortBy: getEnumParam(params, "sortBy", FOOD_SORT_OPTIONS, "createdAt"),

    sortOrder: getEnumParam(params, "sortOrder", FOOD_SORT_ORDERS, "desc"),

    favoritesOnly: getBooleanParam(params, "favoritesOnly", false),

    customOnly: getBooleanParam(params, "customOnly", false),

    verifiedOnly: getBooleanParam(params, "verifiedOnly", false),
  };

  const page = Math.max(1, Math.min(10000, getNumberParam(params, "page", 1)));

  const view = getEnumParam(
    params,
    "view",
    FOOD_VIEW_OPTIONS,
    DEFAULT_FOOD_VIEW,
  );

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

  const setSearch = useCallback(
    (search: string) => updateFilters({ search }),
    [updateFilters],
  );

  const setPage = useCallback(
    (page: number) => {
      updateParams({ page }, { page: 1 });
    },
    [updateParams],
  );

  const setView = useCallback(
    (view: FoodView) => {
      updateParams({ view }, { view: DEFAULT_FOOD_VIEW });
    },
    [updateParams],
  );

  const resetFilters = useCallback(() => {
    clearParams([...Object.keys(DEFAULT_FOOD_FILTERS), "page"]);
  }, [clearParams]);

  const activeFilterCount = [
    filters.category !== "ALL",
    filters.source !== "ALL",
    filters.dataType !== "ALL",
    filters.preparation !== "ALL",
    filters.favoritesOnly === true,
    filters.customOnly === true,
    filters.verifiedOnly === true,

    ...FOOD_NUTRITION_RANGES.map(
      ({ min, max }) =>
        filters[min] !== undefined || filters[max] !== undefined,
    ),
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
