import { useNavigate } from "react-router-dom";
import { App } from "antd";

import { useAppDispatch } from "@/app/hooks";
import { PATHS } from "@/router/path";

import { setOnboardingCompleted } from "@/features/auth/store/authSlice";

import { useCompleteOnboardingMutation } from "../api/onboarding.api";

import type { OnboardingValues } from "../types/onboarding.types";

export const useCompleteOnboarding = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const { message } = App.useApp();

  const [completeOnboarding, { isLoading, error }] =
    useCompleteOnboardingMutation();

  const handleComplete = async (values: OnboardingValues): Promise<void> => {
    try {
      const response = await completeOnboarding(values).unwrap();

      dispatch(setOnboardingCompleted(response));

      message.success("Your profile is ready!");

      navigate(PATHS.APP.DASHBOARD, {
        replace: true,
      });
    } catch {
      message.error("Unable to complete onboarding. Please try again.");
    }
  };

  return {
    handleComplete,
    isLoading,
    error,
  };
};
