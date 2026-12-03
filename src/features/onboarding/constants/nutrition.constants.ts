import {
  Utensils,
  Salad,
  Leaf,
  Fish,
  Apple,
  Beef,
  CircleEllipsis,
  ClipboardList,
  CalendarClock,
} from "lucide-react";

import type { DietType } from "../types/onboarding.types";
import type { SelectionOption } from "@/components/SelectionCards";

export const NUTRITION_PLAN_OPTIONS = [
  {
    value: "YES",
    label: "Yes, create my plan",
    description: "Get personalized meal recommendations",
    icon: ClipboardList,
  },
  {
    value: "NO",
    label: "Not right now",
    description: "Continue without a nutrition plan",
    icon: CalendarClock,
  },
] satisfies SelectionOption<"YES" | "NO">[];

export const DIET_OPTIONS = [
  {
    value: "BALANCED",
    label: "Balanced",
    icon: Utensils,
  },
  {
    value: "VEGETARIAN",
    label: "Vegetarian",
    icon: Salad,
  },
  {
    value: "VEGAN",
    label: "Vegan",
    icon: Leaf,
  },
  {
    value: "PESCATARIAN",
    label: "Pescatarian",
    icon: Fish,
  },
  {
    value: "MEDITERRANEAN",
    label: "Mediterranean",
    icon: Apple,
  },
  {
    value: "KETO",
    label: "Keto",
    icon: Beef,
  },
  {
    value: "OTHER",
    label: "Other",
    icon: CircleEllipsis,
  },
] satisfies SelectionOption<DietType>[];

export const MEALS_PER_DAY_OPTIONS = [2, 3, 4, 5, 6];

export const ALLERGY_OPTIONS = [
  "Milk",
  "Eggs",
  "Peanuts",
  "Tree nuts",
  "Wheat",
  "Soy",
  "Fish",
  "Shellfish",
  "Sesame",
].map((value) => ({ value, label: value }));

export const INTOLERANCE_OPTIONS = [
  "Lactose",
  "Gluten",
  "Fructose",
  "Histamine",
].map((value) => ({ value, label: value }));
