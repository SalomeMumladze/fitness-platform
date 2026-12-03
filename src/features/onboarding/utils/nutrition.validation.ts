import type { OnboardingValues } from "../types/onboarding.types";

import {
  DIET_OPTIONS,
  MEALS_PER_DAY_OPTIONS,
} from "../constants/nutrition.constants";

type NutritionErrors = Partial<
  Record<keyof OnboardingValues["nutrition"], string>
>;

export const validateNutrition = (
  values: OnboardingValues,
): NutritionErrors => {
  const errors: NutritionErrors = {};

  const { wantsNutritionPlan, dietType, mealsPerDay } = values.nutrition;

  if (typeof wantsNutritionPlan !== "boolean") {
    errors.wantsNutritionPlan =
      "Please select whether you want a nutrition plan.";

    return errors;
  }

  if (!wantsNutritionPlan) return errors;

  if (!DIET_OPTIONS.some(({ value }) => value === dietType)) {
    errors.dietType = "Please select your preferred diet.";
  }

  if (mealsPerDay === null || !MEALS_PER_DAY_OPTIONS.includes(mealsPerDay)) {
    errors.mealsPerDay = "Please select your meals per day.";
  }

  return errors;
};
