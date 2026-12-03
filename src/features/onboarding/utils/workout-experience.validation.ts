import type { OnboardingValues } from "../types/onboarding.types";

import {
  EXPERIENCE_OPTIONS,
  WORKOUT_TYPE_OPTIONS,
} from "../constants/workout-experience.constants";

type WorkoutExperienceErrors = Partial<
  Record<keyof OnboardingValues["workoutExperience"], string>
>;

export const validateWorkoutExperience = (
  values: OnboardingValues,
): WorkoutExperienceErrors => {
  const errors: WorkoutExperienceErrors = {};

  const { wantsWorkoutPlan, experience, preferredTypes } =
    values.workoutExperience;

  if (typeof wantsWorkoutPlan !== "boolean") {
    errors.wantsWorkoutPlan = "Please select whether you want a workout plan.";

    return errors;
  }

  if (!wantsWorkoutPlan) {
    return errors;
  }

  if (
    !experience ||
    !EXPERIENCE_OPTIONS.some((option) => option.value === experience)
  ) {
    errors.experience = "Please select your workout experience.";
  }

  const hasInvalidType = preferredTypes.some(
    (type) => !WORKOUT_TYPE_OPTIONS.some((option) => option.value === type),
  );

  if (hasInvalidType) {
    errors.preferredTypes = "Please select valid workout types.";
  } else if (
    preferredTypes.includes("NO_PREFERENCE") &&
    preferredTypes.length > 1
  ) {
    errors.preferredTypes =
      "No preference cannot be combined with other options.";
  }

  return errors;
};
