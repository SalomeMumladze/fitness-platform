import { getIn, useFormikContext } from "formik";

import type { OnboardingValues, HealthAnswer } from "../types/onboarding.types";

type HealthValues = OnboardingValues["health"];

export const useHealth = () => {
  const { values, errors, setFieldValue, setValues } =
    useFormikContext<OnboardingValues>();

  const getFieldProps = (field: keyof HealthValues) => {
    const error = getIn(errors, `health.${field}`);

    return {
      validateStatus: error ? ("error" as const) : undefined,
      help: error,
    };
  };

  const updateField = <K extends keyof HealthValues>(
    field: K,
    value: HealthValues[K],
  ) => void setFieldValue(`health.${field}`, value);

  const changeHealthAnswer = (hasLimitations: HealthAnswer) => {
    void setValues((previous) => ({
      ...previous,
      health: {
        ...previous.health,
        hasLimitations,
        limitations:
          hasLimitations === "YES" ? previous.health.limitations : [],
      },
    }));
  };

  return {
    health: values.health,
    getFieldProps,
    updateField,
    changeHealthAnswer,
  };
};
