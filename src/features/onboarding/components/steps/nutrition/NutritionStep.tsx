import { Form } from "antd";
import { Utensils, Lightbulb } from "lucide-react";

import { StepHeader } from "@/components/StepHeader";
import { InfoPanel } from "@/components/InfoPanel";

import { NutritionPlanPreference } from "./NutritionPlanPreference";
import { DietPreferences } from "./DietPreferences";
import { FoodRestrictions } from "./FoodRestrictions";

import { useNutrition } from "@/features/onboarding/hooks/useNutrition";

export const NutritionStep = () => {
  const { nutrition } = useNutrition();

  return (
    <div className="mx-auto w-full max-w-2xl">
      <StepHeader
        icon={Utensils}
        title="Let's personalize your nutrition"
        description="Tell us about your dietary preferences and eating habits."
      />

      <Form layout="vertical" component={false}>
        <NutritionPlanPreference />

        {nutrition.wantsNutritionPlan === true && <DietPreferences />}

        {nutrition.wantsNutritionPlan !== null && <FoodRestrictions />}

        <InfoPanel
          icon={Lightbulb}
          title="Nutrition that fits your lifestyle"
          description="Your preferences help us personalize meal recommendations. Always verify ingredients and allergen information before eating."
        />
      </Form>
    </div>
  );
};
