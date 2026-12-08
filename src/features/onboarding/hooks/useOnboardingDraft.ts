import {
  useGetOnboardingDraftQuery,
  useSaveOnboardingDraftMutation,
} from "../api/onboarding.api";

import type { OnboardingValues } from "../types/onboarding.types";

export const useOnboardingDraft = () => {
  const {
    data: draft,
    isLoading,
    isError,
    refetch,
  } = useGetOnboardingDraftQuery(undefined, {
    refetchOnMountOrArgChange: true,
  });

  const [saveDraft, { isLoading: isSaving }] = useSaveOnboardingDraftMutation();

  const saveProgress = (currentStep: number, values: OnboardingValues) =>
    saveDraft({
      currentStep,
      data: values,
    }).unwrap();

  return {
    draft,
    isLoading,
    isSaving,
    isError,
    refetch,
    saveProgress,
  };
};
