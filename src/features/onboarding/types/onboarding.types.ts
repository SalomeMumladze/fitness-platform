export type BiologicalSex = "MALE" | "FEMALE" | "UNDISCLOSED";

export type MeasurementSystem = "METRIC" | "IMPERIAL";

export type FitnessGoal =
  | "LOSE_WEIGHT"
  | "GAIN_WEIGHT"
  | "MAINTAIN_WEIGHT"
  | "BUILD_MUSCLE"
  | "BODY_RECOMPOSITION"
  | "IMPROVE_FITNESS"
  | "HEALTHY_LIFESTYLE";

export type ActivityLevel =
  | "SEDENTARY"
  | "LIGHTLY_ACTIVE"
  | "MODERATELY_ACTIVE"
  | "VERY_ACTIVE"
  | "EXTRA_ACTIVE";

export type FitnessExperience = "BEGINNER" | "INTERMEDIATE" | "ADVANCED";

export type WorkoutLocation = "HOME" | "GYM" | "OUTDOORS" | "POOL";

export type DietType =
  | "BALANCED"
  | "VEGETARIAN"
  | "VEGAN"
  | "PESCATARIAN"
  | "MEDITERRANEAN"
  | "KETO"
  | "OTHER";

export type HealthAnswer = "YES" | "NO" | "UNDISCLOSED";

export interface OnboardingValues {
  personalInfo: {
    dateOfBirth: string | null;
    biologicalSex: BiologicalSex | null;
    measurementSystem: MeasurementSystem;
    height: number | null;
    weight: number | null;
    bodyFatPercentage: number | null;
  };

  fitnessGoal: {
    goal: FitnessGoal | null;
    targetWeight: number | null;
    targetDate: string | null;
    focusAreas: string[];
  };

  activity: {
    level: ActivityLevel | null;
    dailySteps: number | null;
    currentWorkoutsPerWeek: number | null;
  };

  workoutExperience: {
    wantsWorkoutPlan: boolean | null;
    experience: FitnessExperience | null;
    preferredTypes: string[];
  };

  workoutSchedule: {
    location: WorkoutLocation | null;
    daysPerWeek: number | null;
    duration: number | null;
    preferredDays: string[];
    equipment: string[];
  };

  nutrition: {
    wantsNutritionPlan: boolean | null;
    dietType: DietType | null;
    mealsPerDay: number | null;
    allergies: string[];
    intolerances: string[];
    dislikedFoods: string[];
  };

  health: {
    hasLimitations: HealthAnswer | null;
    limitations: string[];
    sleepHours: number | null;
    waterIntake: number | null;
  };
}

export type OnboardingStepId =
  | "personalInfo"
  | "fitnessGoal"
  | "activity"
  | "workoutExperience"
  | "workoutSchedule"
  | "nutrition"
  | "health"
  | "summary";

export interface OnboardingStep {
  id: OnboardingStepId;
  title: string;
  description: string;
}

export interface OnboardingStatusResponse {
  onboardingCompleted: boolean;
  onboardingCompletedAt: string | null;
}

export interface CompleteOnboardingResponse {
  onboardingCompleted: true;
  onboardingCompletedAt: string;
}
