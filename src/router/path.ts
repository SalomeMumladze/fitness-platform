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
    NUTRITION: "/nutrition",
    FOOD_LIBRARY: "/nutrition/foods",
    FOOD_DETAILS: "/nutrition/foods/:id",
    FOOD_DIARY: "/nutrition/diary",
    MEAL_PLANS: "/nutrition/meal-plans",
    RECIPES: "/nutrition/recipes",
    WATER_TRACKER: "/nutrition/water",
    SHOPPING_LIST: "/nutrition/shopping-list",
    ROUTINES: "/workouts/routines",
    ROUTINE_CREATE: "/workouts/routines/create",
    ROUTINE_DETAILS: "/workouts/routines/:id",
    ROUTINE_EDIT: "/workouts/routines/:id/edit",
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
