import type { FormikErrors } from "formik";

import type {
  OnboardingStepId,
  OnboardingValues,
} from "../types/onboarding.types";

import { validatePersonalInfo } from "./personal-info.validation";
import { validateFitnessGoal } from "./fitness-goal.validation";
import { validateActivity } from "./activity.validation";
import { validateWorkoutExperience } from "./workout-experience.validation";
import { validateWorkoutSchedule } from "./workout-schedule.validation";
import { validateNutrition } from "./nutrition.validation";
import { validateHealth } from "./health.validation";

const STEP_VALIDATORS = {
  personalInfo: validatePersonalInfo,
  fitnessGoal: validateFitnessGoal,
  activity: validateActivity,
  workoutExperience: validateWorkoutExperience,
  workoutSchedule: validateWorkoutSchedule,
  nutrition: validateNutrition,
  health: validateHealth,
} satisfies Record<
  Exclude<OnboardingStepId, "summary">,
  (values: OnboardingValues) => object
>;

export const validateOnboarding = (
  values: OnboardingValues,
): FormikErrors<OnboardingValues> => {
  const errors = Object.entries(STEP_VALIDATORS)
    .map(([step, validate]) => [step, validate(values)] as const)
    .filter(([, errors]) => Object.keys(errors).length > 0);

  return Object.fromEntries(errors);
};

export const validateOnboardingStep = (
  step: OnboardingStepId,
  values: OnboardingValues,
): FormikErrors<OnboardingValues> => {
  if (step === "summary") {
    return validateOnboarding(values);
  }

  const errors = STEP_VALIDATORS[step](values);

  return Object.keys(errors).length ? { [step]: errors } : {};
};
