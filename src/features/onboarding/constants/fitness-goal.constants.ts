import {
  TrendingDown,
  TrendingUp,
  Scale,
  Dumbbell,
  Repeat2,
  Activity,
  HeartPulse,
} from "lucide-react";

import type { FitnessGoal } from "../types/onboarding.types";
import type { SelectionOption } from "@/components/SelectionCards";

export const FITNESS_GOAL_OPTIONS = [
  {
    value: "LOSE_WEIGHT",
    label: "Lose weight",
    description: "Reduce body weight and body fat",
    icon: TrendingDown,
  },
  {
    value: "GAIN_WEIGHT",
    label: "Gain weight",
    description: "Increase your body weight",
    icon: TrendingUp,
  },
  {
    value: "MAINTAIN_WEIGHT",
    label: "Maintain weight",
    description: "Stay at your current weight",
    icon: Scale,
  },
  {
    value: "BUILD_MUSCLE",
    label: "Build muscle",
    description: "Increase muscle mass and strength",
    icon: Dumbbell,
  },
  {
    value: "BODY_RECOMPOSITION",
    label: "Body recomposition",
    description: "Build muscle while reducing body fat",
    icon: Repeat2,
  },
  {
    value: "IMPROVE_FITNESS",
    label: "Improve fitness",
    description: "Improve endurance and performance",
    icon: Activity,
  },
  {
    value: "HEALTHY_LIFESTYLE",
    label: "Healthy lifestyle",
    description: "Build sustainable healthy habits",
    icon: HeartPulse,
  },
] satisfies SelectionOption<FitnessGoal>[];

export const FOCUS_AREA_OPTIONS = [
  { value: "FULL_BODY", label: "Full body" },
  { value: "ABS", label: "Abs & core" },
  { value: "GLUTES", label: "Glutes" },
  { value: "LEGS", label: "Legs" },
  { value: "ARMS", label: "Arms" },
  { value: "BACK", label: "Back" },
  { value: "CHEST", label: "Chest" },
  { value: "SHOULDERS", label: "Shoulders" },
];

export const WEIGHT_GOALS: FitnessGoal[] = [
  "LOSE_WEIGHT",
  "GAIN_WEIGHT",
  "MAINTAIN_WEIGHT",
  "BUILD_MUSCLE",
  "BODY_RECOMPOSITION",
];

export const REQUIRED_TARGET_WEIGHT_GOALS: FitnessGoal[] = [
  "LOSE_WEIGHT",
  "GAIN_WEIGHT",
];
