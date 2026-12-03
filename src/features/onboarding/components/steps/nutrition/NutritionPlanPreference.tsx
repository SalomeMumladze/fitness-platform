import { Form } from "antd";

import { SelectionCards } from "@/components/SelectionCards";
import { useNutrition } from "@/features/onboarding/hooks/useNutrition";
import { NUTRITION_PLAN_OPTIONS } from "@/features/onboarding/constants/nutrition.constants";

export const NutritionPlanPreference = () => {
  const { nutrition, getFieldProps, changeNutritionPlan } = useNutrition();

  const selectedValue =
    nutrition.wantsNutritionPlan === null
      ? null
      : nutrition.wantsNutritionPlan
        ? "YES"
        : "NO";

  return (
    <Form.Item
      label="Would you like a personalized nutrition plan?"
      required
      {...getFieldProps("wantsNutritionPlan")}
    >
      <SelectionCards
        name="nutrition.wantsNutritionPlan"
        label="Nutrition plan preference"
        options={NUTRITION_PLAN_OPTIONS}
        value={selectedValue}
        onChange={(value) => changeNutritionPlan(value === "YES")}
        required
      />
    </Form.Item>
  );
};
