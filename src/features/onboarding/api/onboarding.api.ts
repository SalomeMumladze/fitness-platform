import { api } from "@/services/api";

import type {
  OnboardingValues,
  OnboardingStatusResponse,
  CompleteOnboardingResponse,
} from "../types/onboarding.types";

export const onboardingApi = api.injectEndpoints({
  endpoints: (builder) => ({
    completeOnboarding: builder.mutation<CompleteOnboardingResponse,OnboardingValues>({
      query: (body) => ({
        url: "/onboarding/complete",
        method: "POST",
        body,
      }),
    }),

    getOnboardingStatus: builder.query<OnboardingStatusResponse, void>({
      query: () => ({
        url: "/onboarding/status",
        method: "GET",
      }),
    }),
  }),
});

export const { useCompleteOnboardingMutation, useGetOnboardingStatusQuery } =
  onboardingApi;
