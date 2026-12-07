export const PATHS = {
  ROOT: "/",

  AUTH: {
    LOGIN: "/login",
    REGISTER: "/register",
    FORGOT_PASSWORD: "/forgot-password",
    RESET_PASSWORD: "/reset-password",
    OAUTH_CALLBACK: "/auth/callback",
  },

  APP: {
    DASHBOARD: "/dashboard",
    SETTINGS: "/settings",
    PROFILE: "/profile",
    ONBOARDING: "/onboarding",
    EXERCISES: "/exercises",
    EXERCISE_DETAILS: "/exercises/:id",
  },

  GUEST: {
    ABOUT: "/about",
    TERMS: "/terms",
    PRIVACY: "/privacy",
  },

  ERRORS: {
    NOT_FOUND: "/404",
    FORBIDDEN: "/403",
  },
} as const;
