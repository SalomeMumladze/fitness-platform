import { useCallback, useState } from "react";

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

  // Filter panel state
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const [draftFilters, setDraftFilters] = useState<FoodFilters>(filters);

  // Applied filters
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

  // Search
  const setSearch = useCallback(
    (search: string) => updateFilters({ search }),
    [updateFilters],
  );

  // Pagination
  const setPage = useCallback(
    (page: number) => {
      updateParams({ page }, { page: 1 });
    },
    [updateParams],
  );

  // View
  const setView = useCallback(
    (view: FoodView) => {
      updateParams({ view }, { view: DEFAULT_FOOD_VIEW });
    },
    [updateParams],
  );

  // Open or close filter panel
  const onFilterOpenChange = (open: boolean) => {
    if (open) {
      setDraftFilters({ ...filters });
    }

    setIsFilterOpen(open);
  };

  // Update temporary filters without changing the URL
  const updateDraftFilters = (values: Partial<FoodFilters>) => {
    setDraftFilters((previous) => ({
      ...previous,
      ...values,
    }));
  };

  // Apply selected filters
  const applyFilters = () => {
    updateFilters({
      ...draftFilters,

      search: filters.search,
      sortBy: filters.sortBy,
      sortOrder: filters.sortOrder,
    });

    setIsFilterOpen(false);
  };

  // Reset panel filters while preserving search and sorting
  const resetPanelFilters = () => {
    const nextFilters: FoodFilters = {
      ...DEFAULT_FOOD_FILTERS,

      search: filters.search,
      sortBy: filters.sortBy,
      sortOrder: filters.sortOrder,
    };

    for (const { min, max } of FOOD_NUTRITION_RANGES) {
      nextFilters[min] = undefined;
      nextFilters[max] = undefined;
    }

    setDraftFilters(nextFilters);
    updateFilters(nextFilters);
    setIsFilterOpen(false);
  };

  // Reset all filters, search and sorting
  const resetFilters = useCallback(() => {
    clearParams([
      ...Object.keys(DEFAULT_FOOD_FILTERS),

      ...FOOD_NUTRITION_RANGES.flatMap(({ min, max }) => [min, max]),

      "page",
    ]);

    setDraftFilters({ ...DEFAULT_FOOD_FILTERS });
    setIsFilterOpen(false);
  }, [clearParams]);

  // Count applied filters
  const activeFilterCount = [
    filters.category !== "ALL",
    filters.source !== "ALL",
    filters.dataType !== "ALL",
    filters.preparation !== "ALL",
    filters.favoritesOnly,
    filters.customOnly,
    filters.verifiedOnly,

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

    filterPanel: {
      open: isFilterOpen,
      draft: draftFilters,
      onOpenChange: onFilterOpenChange,
      onChange: updateDraftFilters,
      onSubmit: applyFilters,
      onReset: resetPanelFilters,
    },
  };
};
