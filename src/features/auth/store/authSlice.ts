import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

import type { AuthState, User } from "@/features/auth/types/auth.types";

import type { OnboardingStatusResponse } from "@/features/onboarding/types/onboarding.types";

const initialState: AuthState = {
  user: null,
  accessToken: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,

  reducers: {
    setCredentials: (
      state,
      action: PayloadAction<{
        user: User;
        accessToken: string;
      }>,
    ) => {
      state.user = action.payload.user;
      state.accessToken = action.payload.accessToken;
    },

    clearCredentials: (state) => {
      state.user = null;
      state.accessToken = null;
    },

    setOnboardingCompleted: (
      state,
      action: PayloadAction<OnboardingStatusResponse>,
    ) => {
      if (!state.user) return;

      state.user.onboardingCompleted = action.payload.onboardingCompleted;

      state.user.onboardingCompletedAt = action.payload.onboardingCompletedAt;
    },
  },
});

export const { setCredentials, clearCredentials, setOnboardingCompleted } =
  authSlice.actions;

export default authSlice.reducer;
