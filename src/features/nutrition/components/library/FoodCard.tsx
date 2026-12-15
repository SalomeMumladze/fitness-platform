import { Card, Tag, Tooltip, Typography } from "antd";
import { BadgeCheck, Flame } from "lucide-react";

import {
  FOOD_SOURCE_LABELS,
  MACRONUTRIENTS,
} from "@/features/nutrition/constants/food.constants";

import { formatNutrient } from "@/features/nutrition/utils/nutrition.utils";

import { FavoriteFoodButton } from "../FavoriteFoodButton";
import { FoodThumbnail } from "../FoodThumbnail";

import type { Food, FoodView } from "@/features/nutrition/types/food.types";

interface FoodCardProps {
  food: Food;
  view: FoodView;
  onClick: () => void;
}

export const FoodCard = ({ food, view, onClick }: FoodCardProps) => {
  const isList = view === "list";

  const sourceLabel = FOOD_SOURCE_LABELS[food.source];

  const isEstimated =
    food.source === "GEORGIAN" || food.source === "LOCAL_REFERENCE";

  return (
    <Card
      hoverable
      className="relative h-full"
      styles={{
        body: {
          padding: 16,
          height: "100%",
        },
      }}
    >
      <button
        type="button"
        aria-label={`View ${food.name}`}
        onClick={onClick}
        className="absolute inset-0 z-10 cursor-pointer rounded-xl focus-visible:outline-2 focus-visible:outline-blue-500"
      />

      <div
        className={
          isList
            ? "flex flex-col gap-4 sm:flex-row sm:items-center"
            : "flex h-full flex-col gap-3"
        }
      >
        <div className={isList ? "shrink-0" : "relative w-full"}>
          <FoodThumbnail
            food={food}
            className={isList ? "h-20 w-20" : "h-36 w-full"}
            iconSize={isList ? 32 : 56}
          />

          {!isList && (
            <div
              className="
        absolute right-2 top-2 z-20
        rounded-full bg-black/10
        backdrop-blur-md
        dark:bg-black/30
      "
            >
              <FavoriteFoodButton foodId={food.id} />
            </div>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <div className="mb-1 flex flex-wrap items-center gap-1">
            <Typography.Text type="secondary" className="text-xs">
              {food.category.name}
            </Typography.Text>

            {food.isVerified && (
              <Tooltip title="Verified food">
                <BadgeCheck
                  size={16}
                  className="text-green-600"
                  aria-label="Verified food"
                />
              </Tooltip>
            )}

            {food.isCustom && (
              <Tag color="blue" className="m-0!">
                Custom
              </Tag>
            )}
          </div>

          <Typography.Title
            level={5}
            ellipsis={{ rows: 2 }}
            className="m-0! leading-snug!"
          >
            {food.name}
          </Typography.Title>

          <Typography.Text type="secondary" ellipsis className="block! text-xs">
            {food.brand || sourceLabel}
          </Typography.Text>

          {isEstimated && (
            <Typography.Text type="secondary" className="text-xs">
              Estimated nutrition
            </Typography.Text>
          )}
        </div>

        <div
          className={
            isList ? "shrink-0 sm:w-28" : "mt-auto flex items-center gap-2"
          }
        >
          <div className="flex items-center gap-1.5">
            <Flame
              size={18}
              className="shrink-0 text-orange-500"
              aria-hidden="true"
            />

            <Typography.Text strong className="text-base">
              {formatNutrient(food.calories, "kcal")}
            </Typography.Text>
          </div>

          <Typography.Text type="secondary" className="text-xs">
            / 100 g
          </Typography.Text>
        </div>

        <div
          className={`grid grid-cols-3 gap-1.5 ${
            isList ? "sm:w-52 lg:w-64" : ""
          }`}
        >
          {MACRONUTRIENTS.map(({ key, label, className }) => (
            <div
              key={key}
              className={`rounded-lg px-2 py-2 text-center ${className}`}
            >
              <div className="text-xs">{label}</div>

              <div className="mt-0.5 text-sm font-semibold tabular-nums">
                {formatNutrient(food[key], "g")}
              </div>
            </div>
          ))}
        </div>

        {isList && (
          <div className="relative z-20 self-end sm:self-center">
            <FavoriteFoodButton foodId={food.id} />
          </div>
        )}
      </div>
    </Card>
  );
};
