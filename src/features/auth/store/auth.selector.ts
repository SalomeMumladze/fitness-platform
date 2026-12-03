import type { RootState } from "@/app/store";

export const selectOnboardingCompleted = (state: RootState): boolean =>
  state.auth.user?.onboardingCompleted === true;
