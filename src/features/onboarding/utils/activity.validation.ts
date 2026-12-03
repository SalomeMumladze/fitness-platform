import type { OnboardingValues } from "../types/onboarding.types";

type ActivityErrors = Partial<
  Record<keyof OnboardingValues["activity"], string>
>;

export const validateActivity = (values: OnboardingValues): ActivityErrors => {
  const errors: ActivityErrors = {};

  const { level, dailySteps, currentWorkoutsPerWeek } = values.activity;

  if (!level) {
    errors.level = "Please select your activity level.";
  }

  if (
    dailySteps !== null &&
    (!Number.isInteger(dailySteps) || dailySteps < 0)
  ) {
    errors.dailySteps = "Please enter a valid number of steps.";
  }

  if (currentWorkoutsPerWeek === null) {
    errors.currentWorkoutsPerWeek = "Please select your workout frequency.";
  } else if (
    !Number.isInteger(currentWorkoutsPerWeek) ||
    currentWorkoutsPerWeek < 0 ||
    currentWorkoutsPerWeek > 7
  ) {
    errors.currentWorkoutsPerWeek = "Please select a valid workout frequency.";
  }

  return errors;
};
