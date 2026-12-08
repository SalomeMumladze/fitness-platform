import { Card, Tag, Typography } from "antd";

import {
  PictureOutlined,
  FireOutlined,
  CheckCircleFilled,
} from "@ant-design/icons";

import { MACRONUTRIENTS } from "../constants/food.constants";

import { formatNutrient } from "../utils/nutrition.utils";
import { FavoriteFoodButton } from "./FavoriteFoodButton";
import type { Food, FoodView } from "../types/food.types";

interface FoodCardProps {
  food: Food;
  view: FoodView;
  onClick: () => void;
}

export const FoodCard = ({ food, view, onClick }: FoodCardProps) => {
  const isList = view === "list";

  return (
    <div className="relative h-full">
      <div className="absolute right-3 top-3 z-10  grid items-center ">
        <div className="grid gap-2">
          <div className=" rounded-full bg-white shadow-sm w-fit ml-auto">
            <FavoriteFoodButton foodId={food.id} />
          </div>
          {food.isCustom && <Tag color="blue">Custom</Tag>}
        </div>
      </div>
      <button
        type="button"
        className="block h-full w-full cursor-pointer text-left"
        onClick={onClick}
      >
        <Card hoverable className="h-full overflow-hidden">
          <div
            className={
              isList ? "flex items-center gap-4" : "flex flex-col gap-4"
            }
          >
            <div
              className={`flex shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gray-50 ${
                isList ? "h-24 w-24" : "h-44 w-full"
              }`}
            >
              {food.imageUrl ? (
                <img
                  src={food.imageUrl}
                  alt={food.name}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              ) : (
                <PictureOutlined className="text-4xl text-gray-300" />
              )}
            </div>

            <div className="min-w-0 flex-1 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <Tag className="m-0!">{food.category.name}</Tag>

                {food.isVerified && (
                  <CheckCircleFilled className="text-green-600" />
                )}
              </div>

              <div>
                <Typography.Title
                  level={5}
                  ellipsis={{ rows: 2 }}
                  className="m-0!"
                >
                  {food.name}
                </Typography.Title>

                <Typography.Text type="secondary">
                  {food.brand ?? food.preparation.toLowerCase()}
                </Typography.Text>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <FireOutlined className="text-orange-500" />

                <span className="font-semibold">
                  {formatNutrient(food.calories, "kcal")}
                </span>

                <span className="text-xs text-gray-500">/ 100 g</span>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {MACRONUTRIENTS.map(({ key, label, className }) => (
                  <div
                    key={key}
                    className={`rounded-lg p-2 text-center ${className}`}
                  >
                    <div className="text-xs">{label}</div>

                    <div className="font-semibold">
                      {formatNutrient(food[key], "g")}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Card>
      </button>
    </div>
  );
};
