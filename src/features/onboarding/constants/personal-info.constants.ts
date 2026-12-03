import { Mars, Venus, UserRound, Ruler } from "lucide-react";

import type {
  BiologicalSex,
  MeasurementSystem,
} from "../types/onboarding.types";

import type { SelectionOption } from "@/components/SelectionCards";

export const MEASUREMENT_OPTIONS = [
  {
    value: "METRIC",
    label: "Metric",
    description: "Kilograms, centimeters",
    icon: Ruler,
  },
  {
    value: "IMPERIAL",
    label: "Imperial",
    description: "Pounds, inches",
    icon: Ruler,
  },
] satisfies SelectionOption<MeasurementSystem>[];

export const SEX_OPTIONS = [
  {
    value: "FEMALE",
    label: "Female",
    icon: Venus,
  },
  {
    value: "MALE",
    label: "Male",
    icon: Mars,
  },
  {
    value: "UNDISCLOSED",
    label: "Prefer not to say",
    icon: UserRound,
  },
] satisfies SelectionOption<BiologicalSex>[];
