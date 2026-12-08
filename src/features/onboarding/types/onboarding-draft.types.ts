import type { OnboardingValues } from "./onboarding.types";

export interface SaveOnboardingDraft {
  currentStep: number;
  data: OnboardingValues;
}

export interface OnboardingDraft extends SaveOnboardingDraft {
  version: number;
  updatedAt: string;
}
