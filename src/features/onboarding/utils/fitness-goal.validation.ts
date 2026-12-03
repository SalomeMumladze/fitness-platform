import type { OnboardingValues } from "../types/onboarding.types";

import {
  REQUIRED_TARGET_WEIGHT_GOALS,
  WEIGHT_GOALS,
} from "../constants/fitness-goal.constants";

type FitnessGoalErrors = Partial<
  Record<keyof OnboardingValues["fitnessGoal"], string>
>;

export const validateFitnessGoal = (
  values: OnboardingValues,
): FitnessGoalErrors => {
  const errors: FitnessGoalErrors = {};

  const { goal, targetWeight, targetDate } = values.fitnessGoal;
  const { weight } = values.personalInfo;

  if (!goal) {
    errors.goal = "Please select your fitness goal.";
  }

  if (goal && WEIGHT_GOALS.includes(goal)) {
    const isRequired = REQUIRED_TARGET_WEIGHT_GOALS.includes(goal);

    if (isRequired && targetWeight === null) {
      errors.targetWeight = "Please enter your target weight.";
    } else if (targetWeight !== null) {
      if (!Number.isFinite(targetWeight) || targetWeight <= 0) {
        errors.targetWeight = "Please enter a valid target weight.";
      } else if (weight !== null) {
        if (goal === "LOSE_WEIGHT" && targetWeight >= weight) {
          errors.targetWeight =
            "Target weight must be lower than your current weight.";
        }

        if (goal === "GAIN_WEIGHT" && targetWeight <= weight) {
          errors.targetWeight =
            "Target weight must be higher than your current weight.";
        }
      }
    }
  }

  if (targetDate) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const date = new Date(`${targetDate}T00:00:00`);

    if (Number.isNaN(date.getTime()) || date <= today) {
      errors.targetDate = "Please select a future date.";
    }
  }

  return errors;
};
