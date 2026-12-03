import { getIn, useFormikContext } from "formik";

import type {
  MeasurementSystem,
  OnboardingValues,
} from "../types/onboarding.types";

import {
  convertMeasurement,
  getMeasurementFactors,
} from "../utils/measurement.utils";

type PersonalInfo = OnboardingValues["personalInfo"];

export const usePersonalInfo = () => {
  const { values, errors, setFieldValue, setValues } =
    useFormikContext<OnboardingValues>();

  const { personalInfo } = values;

  const isMetric = personalInfo.measurementSystem === "METRIC";

  const getFieldProps = (field: keyof PersonalInfo) => {
    const error = getIn(errors, `personalInfo.${field}`);

    return {
      validateStatus: error ? ("error" as const) : undefined,
      help: error,
    };
  };

  const updateField = <K extends keyof PersonalInfo>(
    field: K,
    value: PersonalInfo[K],
  ) => void setFieldValue(`personalInfo.${field}`, value);

  const changeMeasurementSystem = (measurementSystem: MeasurementSystem) => {
    if (measurementSystem === personalInfo.measurementSystem) {
      return;
    }

    const factors = getMeasurementFactors(measurementSystem);

    void setValues((previous) => ({
      ...previous,

      personalInfo: {
        ...previous.personalInfo,
        measurementSystem,
        height: convertMeasurement(
          previous.personalInfo.height,
          factors.height,
        ),
        weight: convertMeasurement(
          previous.personalInfo.weight,
          factors.weight,
        ),
      },

      fitnessGoal: {
        ...previous.fitnessGoal,
        targetWeight: convertMeasurement(
          previous.fitnessGoal.targetWeight,
          factors.weight,
        ),
      },
    }));
  };

  return {
    personalInfo,
    isMetric,
    getFieldProps,
    updateField,
    changeMeasurementSystem,
  };
};
