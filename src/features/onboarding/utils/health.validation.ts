import type { OnboardingValues } from "../types/onboarding.types";

import { HEALTH_ANSWER_OPTIONS } from "../constants/health.constants";

type HealthErrors = Partial<Record<keyof OnboardingValues["health"], string>>;

export const validateHealth = (values: OnboardingValues): HealthErrors => {
  const errors: HealthErrors = {};

  const { hasLimitations, sleepHours, waterIntake } = values.health;

  if (!HEALTH_ANSWER_OPTIONS.some(({ value }) => value === hasLimitations)) {
    errors.hasLimitations = "Please select an answer.";
  }

  if (
    sleepHours !== null &&
    (!Number.isFinite(sleepHours) || sleepHours < 0 || sleepHours > 24)
  ) {
    errors.sleepHours = "Please enter valid sleep hours.";
  }

  if (
    waterIntake !== null &&
    (!Number.isFinite(waterIntake) || waterIntake < 0)
  ) {
    errors.waterIntake = "Please enter a valid water intake.";
  }

  return errors;
};
