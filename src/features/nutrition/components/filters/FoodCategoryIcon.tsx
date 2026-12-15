import { Package } from "lucide-react";

import {
  FOOD_CATEGORY_ICONS,
  FOOD_CATEGORY_SLUG_ICONS,
} from "@/features/nutrition/constants/food-icons.constants";

import type { FoodCategory } from "@/features/nutrition/types/food.types";

interface FoodCategoryIconProps {
  category: Pick<FoodCategory, "slug" | "icon">;
  size?: number;
  className?: string;
}

export const FoodCategoryIcon = ({
  category,
  size = 24,
  className,
}: FoodCategoryIconProps) => {
  const Icon =
    FOOD_CATEGORY_ICONS[category.icon ?? ""] ??
    FOOD_CATEGORY_SLUG_ICONS[category.slug] ??
    Package;

  return (
    <Icon
      size={size}
      className={className}
      strokeWidth={1.5}
      aria-hidden="true"
    />
  );
};
