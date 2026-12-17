import type { FormikErrors } from "formik";

import type { CustomExerciseValues } from "../types/custom-exercise.types";

export const validateCustomExercise = (
  values: CustomExerciseValues,
): FormikErrors<CustomExerciseValues> => {
  const errors: FormikErrors<CustomExerciseValues> = {};

  if (!values.name.trim()) {
    errors.name = "Exercise name is required.";
  } else if (values.name.length > 150) {
    errors.name = "Maximum 150 characters.";
  }

  if (values.description.length > 5000) {
    errors.description = "Maximum 5000 characters.";
  }

  if (!values.categoryId) {
    errors.categoryId = "Select a category.";
  }

  if (!values.difficulty) {
    errors.difficulty = "Select a difficulty.";
  }

  if (!values.locations.length) {
    errors.locations = "Select at least one location.";
  }

  if (!values.primaryMuscleIds.length) {
    errors.primaryMuscleIds = "Select at least one primary muscle.";
  }

  if (
    values.secondaryMuscleIds.some((id) => values.primaryMuscleIds.includes(id))
  ) {
    errors.secondaryMuscleIds = "Primary and secondary muscles cannot overlap.";
  }

  return errors;
};
