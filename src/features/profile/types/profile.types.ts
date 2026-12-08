import type {
  BiologicalSex,
  MeasurementSystem,
  FitnessGoal,
  ActivityLevel,
  FitnessExperience,
  WorkoutLocation,
  DietType,
  HealthAnswer,
} from "@/features/onboarding/types/onboarding.types";

import type { NutritionTargets } from "@/features/onboarding/types/utrition.types";

export interface AccountInfo {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  avatarUrl: string | null;
  createdAt: string;
  emailVerifiedAt: string | null;
}

export interface PersonalInfo {
  dateOfBirth: string;
  biologicalSex: BiologicalSex;
  measurementSystem: MeasurementSystem;
  heightCm: number;
  weightKg: number;
  bodyFatPercentage: number | null;
}

export interface FitnessGoalInfo {
  goal: FitnessGoal;
  targetWeightKg: number | null;
  targetDate: string | null;
}

export interface ActivityInfo {
  activityLevel: ActivityLevel;
  dailySteps: number | null;
  currentWorkoutsPerWeek: number | null;
}

export interface WorkoutPreferences {
  wantsWorkoutPlan: boolean;
  experience: FitnessExperience | null;
  location: WorkoutLocation | null;
  daysPerWeek: number | null;
  durationMinutes: number | null;
  preferredDays: string[];
  preferredTypes: string[];
  equipment: string[];
}

export interface NutritionPreferences {
  wantsNutritionPlan: boolean;
  dietType: DietType | null;
  mealsPerDay: number | null;
  allergies: string[];
  intolerances: string[];
  dislikedFoods: string[];
}

export interface HealthInfo {
  hasLimitations: HealthAnswer;
  limitations: string[];
  sleepHours: number | null;
  waterIntakeLiters: number | null;
}

export interface UserProfile
  extends PersonalInfo, FitnessGoalInfo, ActivityInfo {
  id: string;
  userId: string;
  user: AccountInfo;
  focusAreas: string[];
  workoutPreferences: WorkoutPreferences;
  nutritionPreferences: NutritionPreferences;
  healthProfile: HealthInfo;
}

export type BMICategory =
  | "UNDERWEIGHT"
  | "HEALTHY_WEIGHT"
  | "OVERWEIGHT"
  | "OBESITY";

export interface ProfileMetrics {
  bmi: number | null;
  bmiCategory: BMICategory | null;
  heightCm: number;
  weightKg: number;
  targetWeightKg: number | null;
  bodyFatPercentage: number | null;
  nutritionTargets: NutritionTargets | null;
}

export type UpdateAccountInfo = Partial<
  Pick<AccountInfo, "firstName" | "lastName">
>;
