import type { OnboardingValues } from "../types/onboarding.types";

import {
  LOCATION_OPTIONS,
  WORKOUT_DAYS,
  DURATION_OPTIONS,
  WEEKDAY_OPTIONS,
  EQUIPMENT_OPTIONS,
} from "../constants/workout-schedule.constants";

type ScheduleErrors = Partial<
  Record<keyof OnboardingValues["workoutSchedule"], string>
>;

export const validateWorkoutSchedule = (
  values: OnboardingValues,
): ScheduleErrors => {
  const errors: ScheduleErrors = {};

  if (values.workoutExperience.wantsWorkoutPlan === false) {
    return errors;
  }

  const {
    location,
    daysPerWeek,
    duration,
    preferredDays,
    equipment,
  } = values.workoutSchedule;

  if (!LOCATION_OPTIONS.some(({ value }) => value === location)) {
    errors.location = "Please select your workout location.";
  }

  if (daysPerWeek === null || !WORKOUT_DAYS.includes(daysPerWeek)) {
    errors.daysPerWeek = "Please select your workout frequency.";
  }

  if (duration === null || !DURATION_OPTIONS.includes(duration)) {
    errors.duration = "Please select your workout duration.";
  }

  if (
    preferredDays.some(
      (day) => !WEEKDAY_OPTIONS.some(({ value }) => value === day),
    ) ||
    new Set(preferredDays).size !== preferredDays.length
  ) {
    errors.preferredDays = "Please select valid training days.";
  } else if (
    daysPerWeek !== null &&
    preferredDays.length > daysPerWeek
  ) {
    errors.preferredDays = `Select up to ${daysPerWeek} days.`;
  }

  if (
    equipment.some(
      (item) =>
        !EQUIPMENT_OPTIONS.some(({ value }) => value === item),
    ) ||
    (equipment.includes("NONE") && equipment.length > 1)
  ) {
    errors.equipment = "Please select valid equipment.";
  }

  return errors;
};