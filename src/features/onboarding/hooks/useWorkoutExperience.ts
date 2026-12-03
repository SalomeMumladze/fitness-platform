import { getIn, useFormikContext } from "formik";

import type { OnboardingValues } from "../types/onboarding.types";

type WorkoutExperienceValues = OnboardingValues["workoutExperience"];

export const useWorkoutExperience = () => {
  const { values, errors, setFieldValue, setValues } =
    useFormikContext<OnboardingValues>();

  const { workoutExperience } = values;

  const getFieldProps = (field: keyof WorkoutExperienceValues) => {
    const error = getIn(errors, `workoutExperience.${field}`);

    return {
      validateStatus: error ? ("error" as const) : undefined,
      help: error,
    };
  };

  const updateField = <K extends keyof WorkoutExperienceValues>(
    field: K,
    value: WorkoutExperienceValues[K],
  ) => void setFieldValue(`workoutExperience.${field}`, value);

  const changeWorkoutPlan = (wantsWorkoutPlan: boolean) => {
    if (wantsWorkoutPlan === workoutExperience.wantsWorkoutPlan) {
      return;
    }

    void setValues((previous) => ({
      ...previous,

      workoutExperience: {
        ...previous.workoutExperience,
        wantsWorkoutPlan,
        ...(!wantsWorkoutPlan && {
          experience: null,
          preferredTypes: [],
        }),
      },

      workoutSchedule: wantsWorkoutPlan
        ? previous.workoutSchedule
        : {
            location: null,
            daysPerWeek: null,
            duration: null,
            preferredDays: [],
            equipment: [],
          },
    }));
  };

  return {
    workoutExperience,
    getFieldProps,
    updateField,
    changeWorkoutPlan,
  };
};
