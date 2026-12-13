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
  source: "ALL",
  dataType: "ALL",
  preparation: "ALL",

  minCalories: undefined,
  maxCalories: undefined,
  minProtein: undefined,
  maxProtein: undefined,
  minCarbohydrates: undefined,
  maxCarbohydrates: undefined,
  minFat: undefined,
  maxFat: undefined,
  minFiber: undefined,
  maxFiber: undefined,
  minSugar: undefined,
  maxSugar: undefined,

  favoritesOnly: false,
  customOnly: false,
  verifiedOnly: false,

  sortBy: "createdAt",
  sortOrder: "desc",
};

export const DEFAULT_FOOD_VIEW: FoodView = "grid";

export const DEFAULT_FOOD_SEARCH_PARAMS: FoodSearchParams = {
  ...DEFAULT_FOOD_FILTERS,
  page: 1,
  view: DEFAULT_FOOD_VIEW,
};

export const FOOD_DATA_TYPES = [
  "ALL",
  "FOUNDATION",
  "SR_LEGACY",
  "SURVEY",
  "BRANDED",
  "CUSTOM",
  "OTHER",
] as const;

export const FOOD_SOURCES = [
  "ALL",
  "USDA",
  "OPEN_FOOD_FACTS",
  "GEORGIAN",
  "CUSTOM",
  "VERIFIED_RECIPE",
  "LOCAL_REFERENCE",
] as const;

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
  "UNKNOWN",
] as const;

export const FOOD_SORT_OPTIONS = [
  "createdAt",
  "calories",
  "protein",
  "carbohydrates",
  "fat",
  "fiber",
  "sugar",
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
    className:
      "bg-blue-50 text-blue-600 dark:bg-blue-950/50 dark:text-blue-300",
  },
  {
    key: "carbohydrates",
    label: "Carbs",
    className:
      "bg-amber-50 text-amber-600 dark:bg-amber-950/50 dark:text-amber-300",
  },
  {
    key: "fat",
    label: "Fat",
    className:
      "bg-green-50 text-green-600 dark:bg-green-950/50 dark:text-green-300",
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

export const FOOD_SOURCE_OPTIONS = [
  { label: "All sources", value: "ALL" },
  { label: "USDA", value: "USDA" },
  { label: "Georgian cuisine", value: "GEORGIAN" },
  { label: "Local foods", value: "LOCAL_REFERENCE" },
  { label: "Custom foods", value: "CUSTOM" },
];

export const FOOD_DATA_TYPE_OPTIONS = [
  { label: "All food types", value: "ALL" },
  { label: "Foundation foods", value: "FOUNDATION" },
  { label: "Generic foods", value: "SR_LEGACY" },
  { label: "Survey foods", value: "SURVEY" },
  { label: "Branded products", value: "BRANDED" },
  { label: "Custom foods", value: "CUSTOM" },
  { label: "Other", value: "OTHER" },
];

export const FOOD_NUTRITION_RANGES = [
  {
    label: "Calories",
    unit: "kcal",
    min: "minCalories",
    max: "maxCalories",
  },
  {
    label: "Protein",
    unit: "g",
    min: "minProtein",
    max: "maxProtein",
  },
  {
    label: "Carbohydrates",
    unit: "g",
    min: "minCarbohydrates",
    max: "maxCarbohydrates",
  },
  {
    label: "Fat",
    unit: "g",
    min: "minFat",
    max: "maxFat",
  },
  {
    label: "Fiber",
    unit: "g",
    min: "minFiber",
    max: "maxFiber",
  },
  {
    label: "Sugar",
    unit: "g",
    min: "minSugar",
    max: "maxSugar",
  },
] as const;

export const FOOD_SORT_SELECT_OPTIONS = [
  { label: "Recently added", value: "createdAt" },
  { label: "Calories", value: "calories" },
  { label: "Protein", value: "protein" },
  { label: "Carbohydrates", value: "carbohydrates" },
  { label: "Fat", value: "fat" },
  { label: "Fiber", value: "fiber" },
  { label: "Sugar", value: "sugar" },
];

export const FOOD_SOURCE_LABELS = {
  USDA: "USDA",
  OPEN_FOOD_FACTS: "Open Food Facts",
  GEORGIAN: "Georgian recipe",
  CUSTOM: "Custom food",
  VERIFIED_RECIPE: "Verified recipe",
  LOCAL_REFERENCE: "Local reference",
} as const;
