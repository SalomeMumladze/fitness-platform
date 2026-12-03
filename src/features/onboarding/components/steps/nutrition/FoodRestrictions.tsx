import { Form, Select } from "antd";

import { useNutrition } from "@/features/onboarding/hooks/useNutrition";

import {
  ALLERGY_OPTIONS,
  INTOLERANCE_OPTIONS,
} from "@/features/onboarding/constants/nutrition.constants";

export const FoodRestrictions = () => {
  const { nutrition, getFieldProps, updateField } = useNutrition();

  return (
    <section className="mb-2">
      <div className="mb-5 border-b border-border-light pb-3">
        <h3 className="text-base font-semibold text-dark-text">
          Food restrictions
        </h3>

        <p className="mt-1 text-xs text-light">
          Tell us which ingredients you need or prefer to avoid.
        </p>
      </div>

      <Form.Item
        label="Food allergies (Optional)"
        extra="Select or enter any known food allergies."
        {...getFieldProps("allergies")}
      >
        <Select
          mode="tags"
          size="large"
          className="w-full"
          placeholder="Select or enter allergies"
          options={ALLERGY_OPTIONS}
          value={nutrition.allergies}
          onChange={(value) => updateField("allergies", value)}
          tokenSeparators={[","]}
          allowClear
        />
      </Form.Item>

      <Form.Item
        label="Food intolerances (Optional)"
        {...getFieldProps("intolerances")}
      >
        <Select
          mode="tags"
          size="large"
          className="w-full"
          placeholder="Select or enter intolerances"
          options={INTOLERANCE_OPTIONS}
          value={nutrition.intolerances}
          onChange={(value) => updateField("intolerances", value)}
          tokenSeparators={[","]}
          allowClear
        />
      </Form.Item>

      <Form.Item
        label="Disliked foods (Optional)"
        extra="Enter foods you would prefer not to include."
        {...getFieldProps("dislikedFoods")}
      >
        <Select
          mode="tags"
          size="large"
          className="w-full"
          placeholder="Enter foods and press Enter"
          value={nutrition.dislikedFoods}
          onChange={(value) => updateField("dislikedFoods", value)}
          tokenSeparators={[","]}
          open={false}
          allowClear
        />
      </Form.Item>
    </section>
  );
};
