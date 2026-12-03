import { Utensils, HeartPulse } from "lucide-react";

import { SummarySection } from "./SummarySection";
import { SummaryItem } from "./SummaryItem";

import {
  formatEnum,
  formatMeasurement,
} from "@/features/onboarding/utils/summary.utils";

import type { OnboardingValues } from "@/features/onboarding/types/onboarding.types";

interface LifestyleSummaryProps {
  values: OnboardingValues;
}

const formatDetails = (values: string[]) =>
  values.length ? values.join(", ") : null;

export const LifestyleSummary = ({ values }: LifestyleSummaryProps) => {
  const { nutrition, health } = values;

  return (
    <>
      <SummarySection title="Nutrition preferences" icon={Utensils}>
        <SummaryItem
          label="Personalized nutrition plan"
          value={nutrition.wantsNutritionPlan}
        />

        {nutrition.wantsNutritionPlan === true && (
          <>
            <SummaryItem
              label="Diet type"
              value={formatEnum(nutrition.dietType)}
            />

            <SummaryItem label="Meals per day" value={nutrition.mealsPerDay} />
          </>
        )}

        <SummaryItem
          label="Food allergies"
          value={formatDetails(nutrition.allergies)}
        />

        <SummaryItem
          label="Food intolerances"
          value={formatDetails(nutrition.intolerances)}
        />

        <SummaryItem
          label="Disliked foods"
          value={formatDetails(nutrition.dislikedFoods)}
        />
      </SummarySection>

      <SummarySection title="Health & lifestyle" icon={HeartPulse}>
        <SummaryItem
          label="Health limitations"
          value={
            health.hasLimitations === "UNDISCLOSED"
              ? "Prefer not to say"
              : formatEnum(health.hasLimitations)
          }
        />

        {health.hasLimitations === "YES" && (
          <SummaryItem
            label="Health conditions"
            value={formatDetails(health.limitations)}
          />
        )}

        <SummaryItem
          label="Average sleep"
          value={formatMeasurement(health.sleepHours, "hrs")}
        />

        <SummaryItem
          label="Daily water intake"
          value={formatMeasurement(health.waterIntake, "L")}
        />
      </SummarySection>
    </>
  );
};
