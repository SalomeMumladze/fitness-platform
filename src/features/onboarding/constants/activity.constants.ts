import { Armchair, Footprints, Bike, Dumbbell, Flame } from "lucide-react";

import type { ActivityLevel } from "../types/onboarding.types";
import type { SelectionOption } from "@/components/SelectionCards";

export const ACTIVITY_OPTIONS = [
  {
    value: "SEDENTARY",
    label: "Sedentary",
    description: "Mostly sitting, desk job, little physical activity.",
    icon: Armchair,
  },
  {
    value: "LIGHTLY_ACTIVE",
    label: "Lightly active",
    description: "Light walking and occasional physical activity.",
    icon: Footprints,
  },
  {
    value: "MODERATELY_ACTIVE",
    label: "Moderately active",
    description: "Regular movement and moderate exercise.",
    icon: Bike,
  },
  {
    value: "VERY_ACTIVE",
    label: "Very active",
    description: "Physically active lifestyle or frequent exercise.",
    icon: Dumbbell,
  },
  {
    value: "EXTRA_ACTIVE",
    label: "Extra active",
    description: "Intense daily activity or physically demanding work.",
    icon: Flame,
  },
] satisfies SelectionOption<ActivityLevel>[];

export const WORKOUT_FREQUENCY_OPTIONS = Array.from(
  { length: 8 },
  (_, index) => index,
);
