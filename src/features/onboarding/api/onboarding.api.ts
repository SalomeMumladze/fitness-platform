import { api } from "@/services/api";

import type {
  OnboardingValues,
  OnboardingStatusResponse,
  CompleteOnboardingResponse,
} from "../types/onboarding.types";

import type {
  OnboardingDraft,
  SaveOnboardingDraft,
} from "../types/onboarding-draft.types";

import type { NutritionPreview } from "../types/utrition.types";

export const onboardingApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getOnboardingDraft: builder.query<OnboardingDraft | null, void>({
      query: () => "/onboarding/draft",
      keepUnusedDataFor: 0,
    }),

    saveOnboardingDraft: builder.mutation<OnboardingDraft, SaveOnboardingDraft>(
      {
        query: (body) => ({
          url: "/onboarding/draft",
          method: "PATCH",
          body,
        }),
      },
    ),

    previewOnboarding: builder.query<NutritionPreview, OnboardingValues>({
      query: (body) => ({
        url: "/onboarding/preview",
        method: "POST",
        body,
      }),
      keepUnusedDataFor: 0,
    }),

    completeOnboarding: builder.mutation<
      CompleteOnboardingResponse,
      OnboardingValues
    >({
      query: (body) => ({
        url: "/onboarding/complete",
        method: "POST",
        body,
      }),
    }),

    getOnboardingStatus: builder.query<OnboardingStatusResponse, void>({
      query: () => "/onboarding/status",
    }),
  }),
});

export const {
  useGetOnboardingDraftQuery,
  useSaveOnboardingDraftMutation,
  usePreviewOnboardingQuery,
  useCompleteOnboardingMutation,
  useGetOnboardingStatusQuery,
} = onboardingApi;
