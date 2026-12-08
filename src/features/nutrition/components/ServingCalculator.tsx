import { Card, InputNumber, Select } from "antd";

import { FireOutlined } from "@ant-design/icons";

import { MACRONUTRIENTS } from "../constants/food.constants";

import { calculateNutrient, formatNutrient } from "../utils/nutrition.utils";

import type { FoodDetails } from "../types/food.types";

interface ServingCalculatorProps {
  food: FoodDetails;
  grams: number;
  onChange: (grams: number) => void;
}

export const ServingCalculator = ({
  food,
  grams,
  onChange,
}: ServingCalculatorProps) => {
  const selectedServing = food.servings.find(
    (serving) => serving.grams === grams,
  );

  const calories = calculateNutrient(food.calories, grams);

  const servingOptions = [
    ...food.servings.map((serving) => ({
      label: `${serving.name} (${serving.grams} g)`,
      value: serving.id,
    })),
    {
      label: "Custom serving",
      value: "CUSTOM",
    },
  ];

  // Update grams when a predefined serving is selected.
  const handleServingChange = (id: string) => {
    const serving = food.servings.find((item) => item.id === id);

    if (serving) {
      onChange(serving.grams);
    }
  };

  return (
    <Card title="Serving calculator">
      <div className="space-y-5">
        {/* Serving selection */}
        <div className="space-y-2">
          <label className="block text-sm font-medium">Serving size</label>

          <Select
            className="w-full"
            options={servingOptions}
            value={selectedServing?.id ?? "CUSTOM"}
            onChange={handleServingChange}
          />
        </div>

        {/* Custom serving weight */}
        <div className="space-y-2">
          <label className="block text-sm font-medium">Amount</label>

          <InputNumber
            className="w-full!"
            min={1}
            max={10000}
            step={1}
            suffix="g"
            value={grams}
            onChange={(value) => {
              if (value !== null && value >= 1 && value <= 10000) {
                onChange(value);
              }
            }}
          />
        </div>

        {/* Total calories */}
        <div className="rounded-xl bg-orange-50 p-5 text-center">
          <FireOutlined className="text-2xl text-orange-500" />

          <p className="mb-1 mt-2 text-sm text-orange-600">Total calories</p>

          <div className="text-3xl font-bold text-orange-600">
            {formatNutrient(calories)}
          </div>

          <span className="text-sm text-orange-500">kcal</span>
        </div>

        {/* Macronutrient summary */}
        <div className="grid grid-cols-3 gap-2">
          {MACRONUTRIENTS.map(({ key, label, className }) => (
            <div
              key={key}
              className={`rounded-xl p-3 text-center ${className}`}
            >
              <div className="text-xs font-medium">{label}</div>

              <div className="mt-1 text-lg font-bold">
                {formatNutrient(calculateNutrient(food[key], grams), "g")}
              </div>
            </div>
          ))}
        </div>

        <p className="mb-0 text-center text-xs text-gray-500">
          Nutritional values for {grams} g.
        </p>
      </div>
    </Card>
  );
};
