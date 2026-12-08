import { INITIAL_CUSTOM_FOOD_VALUES } from "../constants/custom-food.constants";

import type {
  CustomFoodValues,
  CreateCustomFoodPayload,
} from "../types/custom-food.types";

import type { FoodDetails } from "../types/food.types";

// Map food details to form values.
export const getCustomFoodInitialValues = (
  food?: FoodDetails,
): CustomFoodValues => {
  if (!food) return { ...INITIAL_CUSTOM_FOOD_VALUES };

  return {
    name: food.name,
    brand: food.brand ?? "",
    description: food.description ?? "",
    categoryId: food.category.id,
    preparation: food.preparation,
    calories: food.calories,
    protein: food.protein,
    carbohydrates: food.carbohydrates,
    fat: food.fat,
    fiber: food.fiber,
    sugar: food.sugar,
    barcode: food.barcode ?? "",
  };
};

// Convert form values to an API payload.
export const buildCustomFoodPayload = (
  values: CustomFoodValues,
): CreateCustomFoodPayload | null => {
  const { calories, protein, carbohydrates, fat } = values;

  if (
    calories === null ||
    protein === null ||
    carbohydrates === null ||
    fat === null
  ) {
    return null;
  }

  return {
    name: values.name.trim(),
    brand: values.brand.trim(),
    description: values.description.trim(),
    categoryId: values.categoryId,
    preparation: values.preparation,
    calories,
    protein,
    carbohydrates,
    fat,
    fiber: values.fiber ?? undefined,
    sugar: values.sugar ?? undefined,
    barcode: values.barcode.trim(),
  };
};