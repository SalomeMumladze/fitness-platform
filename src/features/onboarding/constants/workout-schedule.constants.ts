import { House, Dumbbell, Trees, Waves } from "lucide-react";

import type { WorkoutLocation } from "../types/onboarding.types";
import type { SelectionOption } from "@/components/SelectionCards";

export const LOCATION_OPTIONS = [
  {
    value: "HOME",
    label: "Home",
    icon: House,
  },
  {
    value: "GYM",
    label: "Gym",
    icon: Dumbbell,
  },
  {
    value: "OUTDOORS",
    label: "Outdoors",
    icon: Trees,
  },
  {
    value: "POOL",
    label: "pool",
    icon: Waves,
  },
] satisfies SelectionOption<WorkoutLocation>[];

export const WORKOUT_DAYS = [1, 2, 3, 4, 5, 6, 7];

export const DURATION_OPTIONS = [15, 30, 45, 60, 90];

export const WEEKDAY_OPTIONS = [
  { value: "MONDAY", label: "Mon" },
  { value: "TUESDAY", label: "Tue" },
  { value: "WEDNESDAY", label: "Wed" },
  { value: "THURSDAY", label: "Thu" },
  { value: "FRIDAY", label: "Fri" },
  { value: "SATURDAY", label: "Sat" },
  { value: "SUNDAY", label: "Sun" },
];

export const EQUIPMENT_OPTIONS = [
  { value: "NONE", label: "No equipment" },
  { value: "DUMBBELLS", label: "Dumbbells" },
  { value: "BARBELL", label: "Barbell" },
  { value: "RESISTANCE_BANDS", label: "Resistance bands" },
  { value: "KETTLEBELLS", label: "Kettlebells" },
  { value: "YOGA_MAT", label: "Yoga mat" },
  { value: "PULL_UP_BAR", label: "Pull-up bar" },
  { value: "BENCH", label: "Workout bench" },
  { value: "MACHINES", label: "Gym machines" },
  { value: "CARDIO_MACHINES", label: "Cardio machines" },
];
