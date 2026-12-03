import dayjs from "dayjs";

import type { OnboardingValues } from "../types/onboarding.types";

type PersonalInfoErrors = Partial<
  Record<keyof OnboardingValues["personalInfo"], string>
>;

export const validatePersonalInfo = (
  values: OnboardingValues,
): PersonalInfoErrors => {
  const errors: PersonalInfoErrors = {};

  const {
    dateOfBirth,
    biologicalSex,
    measurementSystem,
    height,
    weight,
    bodyFatPercentage,
  } = values.personalInfo;

  const isMetric = measurementSystem === "METRIC";

  if (!dateOfBirth) {
    errors.dateOfBirth = "Please select your date of birth.";
  } else if (!dayjs(dateOfBirth).isValid()) {
    errors.dateOfBirth = "Please enter a valid date of birth.";
  } else if (dayjs().diff(dayjs(dateOfBirth), "year") < 18) {
    errors.dateOfBirth = "You must be at least 18 years old.";
  }

  if (
    !biologicalSex ||
    !["MALE", "FEMALE", "UNDISCLOSED"].includes(biologicalSex)
  ) {
    errors.biologicalSex = "Please select an option.";
  }

  if (!["METRIC", "IMPERIAL"].includes(measurementSystem)) {
    errors.measurementSystem = "Please select a measurement system.";
  }

  if (height === null) {
    errors.height = "Please enter your height.";
  } else if (!Number.isFinite(height) || height <= 0) {
    errors.height = `Please enter a valid height in ${isMetric ? "cm" : "in"}.`;
  }

  if (weight === null) {
    errors.weight = "Please enter your weight.";
  } else if (!Number.isFinite(weight) || weight <= 0) {
    errors.weight = `Please enter a valid weight in ${isMetric ? "kg" : "lb"}.`;
  }

  if (
    bodyFatPercentage !== null &&
    (!Number.isFinite(bodyFatPercentage) ||
      bodyFatPercentage <= 0 ||
      bodyFatPercentage >= 100)
  ) {
    errors.bodyFatPercentage =
      "Please enter a body fat percentage between 0 and 100.";
  }

  return errors;
};
