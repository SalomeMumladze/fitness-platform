import { getIn, useFormikContext } from "formik";

import type { OnboardingValues } from "../types/onboarding.types";

type NutritionValues = OnboardingValues["nutrition"];

export const useNutrition = () => {
  const { values, errors, setFieldValue, setValues } =
    useFormikContext<OnboardingValues>();

  const getFieldProps = (field: keyof NutritionValues) => {
    const error = getIn(errors, `nutrition.${field}`);

    return {
      validateStatus: error ? ("error" as const) : undefined,
      help: error,
    };
  };

  const updateField = <K extends keyof NutritionValues>(
    field: K,
    value: NutritionValues[K],
  ) => void setFieldValue(`nutrition.${field}`, value);

  const changeNutritionPlan = (wantsNutritionPlan: boolean) => {
    if (wantsNutritionPlan === values.nutrition.wantsNutritionPlan) {
      return;
    }

    void setValues((previous) => ({
      ...previous,
      nutrition: {
        ...previous.nutrition,
        wantsNutritionPlan,
        ...(!wantsNutritionPlan && {
          dietType: null,
          mealsPerDay: null,
        }),
      },
    }));
  };

  return {
    nutrition: values.nutrition,
    getFieldProps,
    updateField,
    changeNutritionPlan,
  };
};
