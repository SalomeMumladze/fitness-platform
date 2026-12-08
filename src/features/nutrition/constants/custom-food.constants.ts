import type { CustomFoodValues } from "../types/custom-food.types";

export const INITIAL_CUSTOM_FOOD_VALUES: CustomFoodValues = {
  name: "",
  brand: "",
  description: "",
  categoryId: "",
  preparation: "RAW",
  calories: null,
  protein: null,
  carbohydrates: null,
  fat: null,
  fiber: null,
  sugar: null,
  barcode: "",
};

export const CUSTOM_FOOD_NUTRITION_FIELDS = [
  { name: "calories", label: "Calories", unit: "kcal", max: 1000 },
  { name: "protein", label: "Protein", unit: "g", max: 100 },
  { name: "carbohydrates", label: "Carbohydrates", unit: "g", max: 100 },
  { name: "fat", label: "Fat", unit: "g", max: 100 },
  { name: "fiber", label: "Fiber", unit: "g", max: 100 },
  { name: "sugar", label: "Sugar", unit: "g", max: 100 },
] as const;
