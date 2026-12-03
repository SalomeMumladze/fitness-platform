import { Form } from "antd";

import { SelectionCards } from "@/components/SelectionCards";
import { NumberSelection } from "@/components/NumberSelection";

import { useNutrition } from "@/features/onboarding/hooks/useNutrition";

import {
  DIET_OPTIONS,
  MEALS_PER_DAY_OPTIONS,
} from "@/features/onboarding/constants/nutrition.constants";

export const DietPreferences = () => {
  const { nutrition, getFieldProps, updateField } = useNutrition();

  return (
    <section className="mb-2">
      <div className="mb-5 border-b border-border-light pb-3">
        <h3 className="text-base font-semibold text-dark-text">
          Dietary preferences
        </h3>

        <p className="mt-1 text-xs text-light">
          Choose what best fits your eating habits.
        </p>
      </div>

      <Form.Item
        label="Preferred diet type"
        required
        {...getFieldProps("dietType")}
      >
        <SelectionCards
          name="nutrition.dietType"
          label="Preferred diet type"
          options={DIET_OPTIONS}
          value={nutrition.dietType}
          onChange={(value) => updateField("dietType", value)}
          required
        />
      </Form.Item>

      <Form.Item
        label="Meals per day"
        required
        extra="How many meals do you prefer to eat each day?"
        {...getFieldProps("mealsPerDay")}
      >
        <NumberSelection
          name="nutrition.mealsPerDay"
          label="Meals per day"
          options={MEALS_PER_DAY_OPTIONS}
          value={nutrition.mealsPerDay}
          onChange={(value) => updateField("mealsPerDay", value)}
        />
      </Form.Item>
    </section>
  );
};
