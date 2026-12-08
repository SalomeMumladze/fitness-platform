import { useState } from "react";

import { FoodOverview } from "./FoodOverview";
import { FoodAllergens } from "./FoodAllergens";
import { FoodDataSource } from "./FoodDataSource";

import { ServingCalculator } from "../ServingCalculator";
import { NutritionFacts } from "../NutritionFacts";

import type { FoodDetails } from "../../types/food.types";

interface FoodDetailsContentProps {
  food: FoodDetails;
}

export const FoodDetailsContent = ({ food }: FoodDetailsContentProps) => {
  const [grams, setGrams] = useState(100);

  return (
    <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-3">
      <div className="min-w-0 space-y-6 xl:col-span-2">
        <FoodOverview food={food} />

        <NutritionFacts food={food} grams={grams} />
      </div>

      <aside className="min-w-0 space-y-4">
        <ServingCalculator food={food} grams={grams} onChange={setGrams} />

        <FoodAllergens allergens={food.allergens} />

        <FoodDataSource food={food} />
      </aside>
    </div>
  );
};
