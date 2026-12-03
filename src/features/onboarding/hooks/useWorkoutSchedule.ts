import { getIn, useFormikContext } from "formik";

import type {
  OnboardingValues,
  WorkoutLocation,
} from "../types/onboarding.types";

type ScheduleValues = OnboardingValues["workoutSchedule"];

export const useWorkoutSchedule = () => {
  const { values, errors, setFieldValue, setValues } =
    useFormikContext<OnboardingValues>();

  const getFieldProps = (field: keyof ScheduleValues) => {
    const error = getIn(errors, `workoutSchedule.${field}`);

    return {
      validateStatus: error ? ("error" as const) : undefined,
      help: error,
    };
  };

  const updateField = <K extends keyof ScheduleValues>(
    field: K,
    value: ScheduleValues[K],
  ) => void setFieldValue(`workoutSchedule.${field}`, value);

  const changeLocation = (location: WorkoutLocation) => {
    if (location === values.workoutSchedule.location) return;

    void setValues((previous) => ({
      ...previous,
      workoutSchedule: {
        ...previous.workoutSchedule,
        location,
        equipment: [],
      },
    }));
  };

  const changeDaysPerWeek = (daysPerWeek: number) => {
    void setValues((previous) => ({
      ...previous,
      workoutSchedule: {
        ...previous.workoutSchedule,
        daysPerWeek,
        preferredDays: previous.workoutSchedule.preferredDays.slice(
          0,
          daysPerWeek,
        ),
      },
    }));
  };

  return {
    schedule: values.workoutSchedule,
    wantsWorkoutPlan: values.workoutExperience.wantsWorkoutPlan,
    getFieldProps,
    updateField,
    changeLocation,
    changeDaysPerWeek,
  };
};
