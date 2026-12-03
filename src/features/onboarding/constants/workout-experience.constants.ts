import {
  ClipboardList,
  CalendarClock,
  Sprout,
  ChartNoAxesColumnIncreasing,
  Trophy,
} from "lucide-react";

import type { FitnessExperience } from "../types/onboarding.types";
import type { SelectionOption } from "@/components/SelectionCards";

export const WORKOUT_PLAN_OPTIONS = [
  {
    value: "YES",
    label: "Yes, create my plan",
    description: "Get personalized workout recommendations",
    icon: ClipboardList,
  },
  {
    value: "NO",
    label: "Not right now",
    description: "Continue without a workout plan",
    icon: CalendarClock,
  },
] satisfies SelectionOption<"YES" | "NO">[];

export const EXPERIENCE_OPTIONS = [
  {
    value: "BEGINNER",
    label: "Beginner",
    description: "I'm new to exercise or returning after a long break.",
    icon: Sprout,
  },
  {
    value: "INTERMEDIATE",
    label: "Intermediate",
    description: "I exercise regularly and know the basic techniques.",
    icon: ChartNoAxesColumnIncreasing,
  },
  {
    value: "ADVANCED",
    label: "Advanced",
    description: "I have extensive experience with structured training.",
    icon: Trophy,
  },
] satisfies SelectionOption<FitnessExperience>[];

export const WORKOUT_TYPE_OPTIONS = [
  { value: "STRENGTH", label: "Strength training" },
  { value: "CARDIO", label: "Cardio" },
  { value: "HIIT", label: "HIIT" },
  { value: "YOGA", label: "Yoga" },
  { value: "PILATES", label: "Pilates" },
  { value: "BODYWEIGHT", label: "Bodyweight" },
  { value: "RUNNING", label: "Running" },
  { value: "CYCLING", label: "Cycling" },
  { value: "SWIMMING", label: "Swimming" },
  { value: "STRETCHING", label: "Stretching" },
  { value: "FUNCTIONAL", label: "Functional training" },
  { value: "NO_PREFERENCE", label: "No preference" },
];
