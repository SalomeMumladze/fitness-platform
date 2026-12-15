import { useState } from "react";
import { theme } from "antd";

import { FoodCategoryIcon } from "./filters/FoodCategoryIcon";

import {
  FOOD_CATEGORY_COLORS,
  DEFAULT_FOOD_CATEGORY_COLOR,
} from "../constants/food-colors.constants";

import type { Food } from "../types/food.types";

interface FoodThumbnailProps {
  food: Food;
  className?: string;
  iconSize?: number;
}

export const FoodThumbnail = ({
  food,
  className = "",
  iconSize = 48,
}: FoodThumbnailProps) => {
  const { token } = theme.useToken();

  const [failedUrl, setFailedUrl] = useState<string | null>(null);

  const showImage = Boolean(food.imageUrl) && food.imageUrl !== failedUrl;

  const gradient =
    FOOD_CATEGORY_COLORS[food.category.slug] ?? DEFAULT_FOOD_CATEGORY_COLOR;

  return (
    <div
      className={`
        group/thumbnail relative flex shrink-0
        items-center justify-center overflow-hidden
        rounded-xl ${className}
      `}
      style={{
        backgroundColor: token.colorFillQuaternary,
        color: token.colorText,
      }}
    >
      {showImage && food.imageUrl ? (
        <img
          src={food.imageUrl}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover"
          onError={() => setFailedUrl(food.imageUrl)}
        />
      ) : (
        <>
          {/* Category gradient */}
          <div
            className={`
              absolute inset-0
              bg-linear-to-br ${gradient}
            `}
          />

          {/* Soft glow */}
          <div
            className="
              absolute left-1/2 top-1/3
              h-24 w-24 -translate-x-1/2
              -translate-y-1/2 rounded-full
              bg-white/20 blur-2xl
            "
          />

          {/* Decorative waves */}
          <div
            className="
              absolute -bottom-12 -left-[10%]
              h-24 w-[120%] rotate-6
              rounded-[50%] bg-black/5
              dark:bg-black/20
            "
          />

          <div
            className="
              absolute -bottom-16 -right-[10%]
              h-28 w-[120%] -rotate-6
              rounded-[50%] bg-black/5
              dark:bg-black/20
            "
          />

          {/* Category icon */}
          <div
            className="
              relative z-10
              drop-shadow-lg
              transition-transform duration-300
              motion-safe:group-hover/thumbnail:scale-110
            "
          >
            <FoodCategoryIcon category={food.category} size={iconSize} />
          </div>
        </>
      )}
    </div>
  );
};
