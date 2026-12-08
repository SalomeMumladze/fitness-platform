import { Card, Tag } from "antd";

import { BadgeCheck } from "lucide-react";

import { CustomFoodImage } from "../custom/CustomFoodImage";

import type { FoodDetails } from "../../types/food.types";

interface FoodOverviewProps {
  food: FoodDetails;
}

export const FoodOverview = ({ food }: FoodOverviewProps) => {
  return (
    <Card>
      <div className="flex flex-col gap-5">
      
        <CustomFoodImage
          foodId={food.id}
          imageUrl={food.imageUrl}
          name={food.name}
          isCustom={food.isCustom}
        />

        <div className="flex flex-wrap items-center gap-2">
          <Tag>{food.category.name}</Tag>

          <Tag>{food.preparation.replaceAll("_", " ")}</Tag>

          {food.isCustom && <Tag color="blue">Custom</Tag>}

          {food.isVerified && (
            <Tag color="success">
              <span className="inline-flex items-center gap-1">
                <BadgeCheck size={14} />
                Verified
              </span>
            </Tag>
          )}
        </div>

        {food.brand && (
          <div>
            <p className="text-sm text-gray-500">Brand</p>

            <p className="font-medium">{food.brand}</p>
          </div>
        )}

        {food.description && (
          <div>
            <h3 className="mb-2 font-semibold">Description</h3>

            <p className="leading-relaxed text-gray-600">{food.description}</p>
          </div>
        )}
      </div>
    </Card>
  );
};
