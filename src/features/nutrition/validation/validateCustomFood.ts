import type { FormikErrors } from "formik";

import { CUSTOM_FOOD_NUTRITION_FIELDS } from "../constants/custom-food.constants";

import type { CustomFoodValues } from "../types/custom-food.types";

export const validateCustomFood = (
  values: CustomFoodValues,
): FormikErrors<CustomFoodValues> => {
  const errors: FormikErrors<CustomFoodValues> = {};

  if (!values.name.trim()) {
    errors.name = "Food name is required.";
  }

  if (!values.categoryId) {
    errors.categoryId = "Select a category.";
  }

  for (const { name, max } of CUSTOM_FOOD_NUTRITION_FIELDS) {
    const value = values[name];
    const optional = name === "fiber" || name === "sugar";

    if (value === null) {
      if (!optional) {
        errors[name] = "This field is required.";
      }

      continue;
    }

    if (!Number.isFinite(value) || value < 0 || value > max) {
      errors[name] = `Enter a value between 0 and ${max}.`;
    }
  }

  return errors;
};
