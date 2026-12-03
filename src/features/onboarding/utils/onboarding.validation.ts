import dayjs from "dayjs";

import type { FormikErrors } from "formik";

import type {
  OnboardingStepId,
  OnboardingValues,
} from "../types/onboarding.types";

export const validateOnboardingStep = (
  step: OnboardingStepId,
  values: OnboardingValues,
): FormikErrors<OnboardingValues> => {
  const errors: FormikErrors<OnboardingValues> = {};

  switch (step) {
    case "personalInfo": {
      const personalErrors: FormikErrors<OnboardingValues["personalInfo"]> = {};

      const { dateOfBirth, biologicalSex, height, weight, measurementSystem } =
        values.personalInfo;

      const isMetric = measurementSystem === "METRIC";

      if (!dateOfBirth || !dayjs(dateOfBirth).isValid()) {
        personalErrors.dateOfBirth = "Date of birth is required";
      } else if (dayjs().diff(dayjs(dateOfBirth), "year") < 18) {
        personalErrors.dateOfBirth = "You must be at least 18 years old";
      }

      if (!biologicalSex) {
        personalErrors.biologicalSex = "Please select an option";
      }

      if (
        height === null ||
        height < (isMetric ? 100 : 39.37) ||
        height > (isMetric ? 250 : 98.43)
      ) {
        personalErrors.height = "Please enter a valid height";
      }

      if (
        weight === null ||
        weight < (isMetric ? 30 : 66.14) ||
        weight > (isMetric ? 350 : 771.62)
      ) {
        personalErrors.weight = "Please enter a valid weight";
      }

      if (Object.keys(personalErrors).length) {
        errors.personalInfo = personalErrors;
      }

      break;
    }

    case "fitnessGoal": {
      if (!values.fitnessGoal.goal) {
        errors.fitnessGoal = {
          goal: "Please select your fitness goal",
        };
      }

      break;
    }

    case "activity": {
      if (!values.activity.level) {
        errors.activity = {
          level: "Please select your activity level",
        };
      }

      break;
    }

    default:
      break;
  }

  return errors;
};
