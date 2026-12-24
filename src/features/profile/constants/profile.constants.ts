export const createOptions = <T extends string>(values: readonly T[]) =>
  values.map((value) => ({
    value,
    label: value
      .toLowerCase()
      .replaceAll("_", " ")
      .replace(/\b\w/g, (letter) => letter.toUpperCase()),
  }));

export const BIOLOGICAL_SEX_OPTIONS = createOptions([
  "MALE",
  "FEMALE",
  "UNDISCLOSED",
]);

export const MEASUREMENT_SYSTEM_OPTIONS = createOptions(["METRIC", "IMPERIAL"]);

export const FITNESS_GOAL_OPTIONS = createOptions([
  "LOSE_WEIGHT",
  "GAIN_WEIGHT",
  "MAINTAIN_WEIGHT",
  "BUILD_MUSCLE",
  "BODY_RECOMPOSITION",
  "IMPROVE_FITNESS",
  "HEALTHY_LIFESTYLE",
]);

export const ACTIVITY_LEVEL_OPTIONS = createOptions([
  "SEDENTARY",
  "LIGHTLY_ACTIVE",
  "MODERATELY_ACTIVE",
  "VERY_ACTIVE",
  "EXTRA_ACTIVE",
]);

export const EXPERIENCE_OPTIONS = createOptions([
  "BEGINNER",
  "INTERMEDIATE",
  "ADVANCED",
]);

export const WORKOUT_LOCATION_OPTIONS = createOptions([
  "HOME",
  "GYM",
  "OUTDOORS",
  "POOL",
]);

export const DIET_TYPE_OPTIONS = createOptions([
  "BALANCED",
  "VEGETARIAN",
  "VEGAN",
  "PESCATARIAN",
  "MEDITERRANEAN",
  "KETO",
  "OTHER",
]);

export const HEALTH_ANSWER_OPTIONS = createOptions([
  "YES",
  "NO",
  "UNDISCLOSED",
]);

export const WEEKDAY_OPTIONS = createOptions([
  "MONDAY",
  "TUESDAY",
  "WEDNESDAY",
  "THURSDAY",
  "FRIDAY",
  "SATURDAY",
  "SUNDAY",
]);
