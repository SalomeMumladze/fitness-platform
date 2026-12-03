import { useState } from "react";
import { useFormik } from "formik";

import {
  ONBOARDING_INITIAL_VALUES,
  ONBOARDING_STEPS,
} from "../constants/onboarding.constants";

import { validateOnboardingStep } from "../utils/onboarding.validation";

import type { OnboardingValues } from "../types/onboarding.types";

interface UseOnboardingOptions {
  onComplete: (values: OnboardingValues) => Promise<void> | void;
}

export const useOnboarding = ({ onComplete }: UseOnboardingOptions) => {
  const [currentStep, setCurrentStep] = useState(0);

  const step = ONBOARDING_STEPS[currentStep];
  console.log(step);
  const totalSteps = ONBOARDING_STEPS.length;

  const isFirstStep = currentStep === 0;
  const isLastStep = currentStep === totalSteps - 1;

  const progress = Math.round(((currentStep + 1) / totalSteps) * 100);

  const formik = useFormik<OnboardingValues>({
    initialValues: ONBOARDING_INITIAL_VALUES,

    validateOnChange: false,
    validateOnBlur: false,

    validate: (values) => validateOnboardingStep(step.id, values),

    onSubmit: async (values, helpers) => {
      if (isLastStep) {
        await onComplete(values);
        return;
      }

      setCurrentStep((previous) => previous + 1);

      helpers.setTouched({}, false);
      helpers.setErrors({});
    },
  });

  const handleBack = () => {
    if (isFirstStep || formik.isSubmitting) return;

    setCurrentStep((previous) => previous - 1);

    formik.setTouched({}, false);
    formik.setErrors({});
  };

  return {
    formik,
    step,
    currentStep,
    totalSteps,
    progress,
    isFirstStep,
    isLastStep,
    handleBack,
  };
};
