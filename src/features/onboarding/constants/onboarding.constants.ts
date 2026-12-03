import type {
  OnboardingStep,
  OnboardingValues,
} from "../types/onboarding.types";

export const ONBOARDING_STEPS: OnboardingStep[] = [
  {
    id: "personalInfo",
    title: "Personal information",
    description: "Tell us about yourself",
  },
  {
    id: "fitnessGoal",
    title: "Fitness goals",
    description: "Define your goals",
  },
  {
    id: "activity",
    title: "Activity level",
    description: "Your daily physical activity",
  },
  {
    id: "workoutExperience",
    title: "Workout experience",
    description: "Tell us about your experience",
  },
  {
    id: "workoutSchedule",
    title: "Workout schedule",
    description: "Plan your workouts",
  },
  {
    id: "nutrition",
    title: "Nutrition preferences",
    description: "Personalize your nutrition",
  },
  {
    id: "health",
    title: "Health & lifestyle",
    description: "Your health and daily habits",
  },
  {
    id: "summary",
    title: "Summary",
    description: "Review your information",
  },
];

export const ONBOARDING_INITIAL_VALUES: OnboardingValues = {
  personalInfo: {
    dateOfBirth: null,
    biologicalSex: null,
    measurementSystem: "METRIC",
    height: null,
    weight: null,
    bodyFatPercentage: null,
  },

  fitnessGoal: {
    goal: null,
    targetWeight: null,
    targetDate: null,
    focusAreas: [],
  },

  activity: {
    level: null,
    dailySteps: null,
    currentWorkoutsPerWeek: null,
  },

  workoutExperience: {
    wantsWorkoutPlan: null,
    experience: null,
    preferredTypes: [],
  },

  workoutSchedule: {
    location: null,
    daysPerWeek: null,
    duration: null,
    preferredDays: [],
    equipment: [],
  },

  nutrition: {
    wantsNutritionPlan: null,
    dietType: null,
    mealsPerDay: null,
    allergies: [],
    intolerances: [],
    dislikedFoods: [],
  },

  health: {
    hasLimitations: null,
    limitations: [],
    sleepHours: null,
    waterIntake: null,
  },
};
