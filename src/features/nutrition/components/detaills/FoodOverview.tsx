import { Tag, Typography } from "antd";
import { BadgeCheck, Flame } from "lucide-react";

import { FoodThumbnail } from "../FoodThumbnail";
import { FavoriteFoodButton } from "../FavoriteFoodButton";
import { CustomFoodImage } from "../custom/CustomFoodImage";
import { CustomFoodActions } from "../custom/customFoodActions";

import { FOOD_SOURCE_LABELS } from "../../constants/food.constants";
import { formatNutrient } from "../../utils/nutrition.utils";

import type { FoodDetails } from "../../types/food.types";

interface FoodOverviewProps {
  food: FoodDetails;
  onDeleted: () => void;
}

export const FoodOverview = ({ food, onDeleted }: FoodOverviewProps) => {
  const isEstimated =
    food.source === "GEORGIAN" || food.source === "LOCAL_REFERENCE";

  return (
    <div className="grid items-center gap-6 md:grid-cols-[300px_minmax(0,1fr)] lg:grid-cols-[360px_minmax(0,1fr)]">
      <div className="relative">
        {food.isCustom ? (
          <CustomFoodImage
            foodId={food.id}
            imageUrl={food.imageUrl}
            name={food.name}
            isCustom={food.isCustom}
          />
        ) : (
          <FoodThumbnail
            food={food}
            className="h-64 w-full md:h-72"
            iconSize={96}
          />
        )}

        <div className="absolute right-3 top-3 z-20 rounded-full bg-white/80 shadow-sm backdrop-blur-md dark:bg-black/30">
          <FavoriteFoodButton foodId={food.id} />
        </div>
      </div>

      <div className="flex min-w-0 flex-col gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <Tag className="m-0!">{food.category.name}</Tag>

          {food.preparation !== "UNKNOWN" && (
            <Tag className="m-0! capitalize">
              {food.preparation.toLowerCase().replaceAll("_", " ")}
            </Tag>
          )}

          {food.isCustom && (
            <Tag color="blue" className="m-0!">
              Custom
            </Tag>
          )}

          {food.isVerified && (
            <Tag color="success" className="m-0!">
              <span className="inline-flex items-center gap-1">
                <BadgeCheck size={14} />
                Verified
              </span>
            </Tag>
          )}

          {isEstimated && (
            <Tag color="gold" className="m-0!">
              Estimated nutrition
            </Tag>
          )}
        </div>

        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <Typography.Title level={2} className="m-0! wrap-break-word">
              {food.name}
            </Typography.Title>

            <Typography.Text type="secondary">
              {food.brand || FOOD_SOURCE_LABELS[food.source]}
            </Typography.Text>
          </div>

          {food.isCustom && (
            <CustomFoodActions food={food} onDeleted={onDeleted} />
          )}
        </div>

        {food.description && (
          <Typography.Paragraph type="secondary" className="m-0!">
            {food.description}
          </Typography.Paragraph>
        )}

        <div className="flex items-center gap-3">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-orange-50 text-orange-500 dark:bg-orange-950/40">
            <Flame size={28} />
          </div>

          <div>
            <Typography.Title level={3} className="m-0!">
              {formatNutrient(food.calories, "kcal")}
            </Typography.Title>

            <Typography.Text type="secondary">Per 100 g</Typography.Text>
          </div>
        </div>
      </div>
    </div>
  );
};
