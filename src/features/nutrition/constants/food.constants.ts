import type {
  FoodFilters,
  FoodSearchParams,
  FoodView,
  FoodPreparation,
  FoodNutrition,
  NutrientUnit,
} from "../types/food.types";

export const DEFAULT_FOOD_FILTERS: FoodFilters = {
  search: "",
  category: "ALL",
  preparation: "ALL",

  maxCalories: undefined,
  minProtein: undefined,
  maxCarbohydrates: undefined,
  maxFat: undefined,
  customOnly: false,

  sortBy: "createdAt",
  sortOrder: "desc",
};

export const DEFAULT_FOOD_VIEW: FoodView = "grid";

export const DEFAULT_FOOD_SEARCH_PARAMS: FoodSearchParams = {
  ...DEFAULT_FOOD_FILTERS,
  page: 1,
  view: DEFAULT_FOOD_VIEW,
};

export const FOOD_PREPARATIONS = [
  "ALL",
  "RAW",
  "BOILED",
  "STEAMED",
  "GRILLED",
  "BAKED",
  "FRIED",
  "DRIED",
  "PROCESSED",
  "OTHER",
] as const;

export const FOOD_SORT_OPTIONS = [
  "createdAt",
  "calories",
  "protein",
  "carbohydrates",
  "fat",
] as const;

export const FOOD_SORT_ORDERS = ["asc", "desc"] as const;

export const FOOD_VIEW_OPTIONS = ["grid", "list"] as const;

export const FOOD_PAGE_SIZE = 30;

export const FOOD_SEARCH_DELAY = 400;

export const PREPARATION_OPTIONS: {
  label: string;
  value: FoodPreparation | "ALL";
}[] = FOOD_PREPARATIONS.map((value) => ({
  value,
  label:
    value === "ALL"
      ? "All preparations"
      : value.charAt(0) + value.slice(1).toLowerCase(),
}));

export const MACRONUTRIENTS = [
  {
    key: "protein",
    label: "Protein",
    className: "bg-blue-50 text-blue-600",
  },
  {
    key: "carbohydrates",
    label: "Carbs",
    className: "bg-amber-50 text-amber-600",
  },
  {
    key: "fat",
    label: "Fat",
    className: "bg-green-50 text-green-600",
  },
] as const;

export const NUTRITION_FIELDS: {
  key: keyof FoodNutrition;
  label: string;
  unit: string;
}[] = [
  { key: "calories", label: "Energy", unit: "kcal" },
  { key: "protein", label: "Protein", unit: "g" },
  { key: "carbohydrates", label: "Carbohydrates", unit: "g" },
  { key: "fat", label: "Total fat", unit: "g" },
  { key: "fiber", label: "Fiber", unit: "g" },
  { key: "sugar", label: "Sugar", unit: "g" },
];

export const NUTRIENT_UNITS: Record<NutrientUnit, string> = {
  KCAL: "kcal",
  KJ: "kJ",
  G: "g",
  MG: "mg",
  MCG: "µg",
};
