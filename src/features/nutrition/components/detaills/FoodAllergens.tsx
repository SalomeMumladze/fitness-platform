import { Card, Tag, Typography } from "antd";

import type { FoodAllergen, AllergenPresence } from "../../types/food.types";

interface FoodAllergensProps {
  allergens: FoodAllergen[];
}

const ALLERGEN_COLORS: Record<AllergenPresence, string> = {
  CONTAINS: "error",
  MAY_CONTAIN: "warning",
  FREE_FROM: "success",
  UNKNOWN: "default",
};

export const FoodAllergens = ({ allergens }: FoodAllergensProps) => (
  <Card title="Allergen information">
    {allergens.length ? (
      <div className="flex flex-wrap gap-2">
        {allergens.map((allergen) => (
          <Tag key={allergen.code} color={ALLERGEN_COLORS[allergen.presence]}>
            {allergen.name} — {allergen.presence.replaceAll("_", " ")}
          </Tag>
        ))}
      </div>
    ) : (
      <Typography.Text type="secondary">
        Allergen information unavailable.
      </Typography.Text>
    )}

    <p className="mb-0 mt-3 text-xs text-gray-500">
      Always check the original product label for allergens.
    </p>
  </Card>
);
