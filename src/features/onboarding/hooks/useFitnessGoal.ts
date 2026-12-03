import { getIn, useFormikContext } from "formik";

import {
  WEIGHT_GOALS,
  REQUIRED_TARGET_WEIGHT_GOALS,
} from "../constants/fitness-goal.constants";

import type { FitnessGoal, OnboardingValues } from "../types/onboarding.types";

type FitnessGoalValues = OnboardingValues["fitnessGoal"];

export const useFitnessGoal = () => {
  const { values, errors, setFieldValue, setValues } =
    useFormikContext<OnboardingValues>();

  const { fitnessGoal, personalInfo } = values;
  const { goal } = fitnessGoal;

  const isMetric = personalInfo.measurementSystem === "METRIC";

  const showTargetWeight = goal !== null && WEIGHT_GOALS.includes(goal);

  const isTargetWeightRequired =
    goal !== null && REQUIRED_TARGET_WEIGHT_GOALS.includes(goal);

  const getFieldProps = (field: keyof FitnessGoalValues) => {
    const error = getIn(errors, `fitnessGoal.${field}`);

    return {
      validateStatus: error ? ("error" as const) : undefined,
      help: error,
    };
  };

  const updateField = <K extends keyof FitnessGoalValues>(
    field: K,
    value: FitnessGoalValues[K],
  ) => void setFieldValue(`fitnessGoal.${field}`, value);

  const changeGoal = (goal: FitnessGoal) => {
    if (goal === fitnessGoal.goal) return;

    void setValues((previous) => ({
      ...previous,
      fitnessGoal: {
        ...previous.fitnessGoal,
        goal,
        targetWeight:
          goal === "MAINTAIN_WEIGHT" ? previous.personalInfo.weight : null,
      },
    }));
  };

  return {
    fitnessGoal,
    personalInfo,
    isMetric,
    showTargetWeight,
    isTargetWeightRequired,
    getFieldProps,
    updateField,
    changeGoal,
  };
};
