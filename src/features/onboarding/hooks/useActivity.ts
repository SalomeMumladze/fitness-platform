import { getIn, useFormikContext } from "formik";

import type { OnboardingValues } from "../types/onboarding.types";

type ActivityValues = OnboardingValues["activity"];

export const useActivity = () => {
  const { values, errors, setFieldValue } =
    useFormikContext<OnboardingValues>();

  const getFieldProps = (field: keyof ActivityValues) => {
    const error = getIn(errors, `activity.${field}`);

    return {
      validateStatus: error ? ("error" as const) : undefined,
      help: error,
    };
  };

  const updateField = <K extends keyof ActivityValues>(
    field: K,
    value: ActivityValues[K],
  ) => void setFieldValue(`activity.${field}`, value);

  return {
    activity: values.activity,
    getFieldProps,
    updateField,
  };
};
