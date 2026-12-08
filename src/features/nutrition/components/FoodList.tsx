import { Empty } from "antd";

import { FoodCard } from "./FoodCard";

import type { Food, FoodView } from "../types/food.types";

interface FoodListProps {
  foods: Food[];
  view: FoodView;
  onFoodClick: (id: string) => void;
}

export const FoodList = ({ foods, view, onFoodClick }: FoodListProps) => {
  if (!foods.length) {
    return (
      <div className="py-12">
        <Empty description="No foods found." />
      </div>
    );
  }

  return (
    <div
      className={
        view === "grid"
          ? "grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4"
          : "flex flex-col gap-3"
      }
    >
      {foods.map((food) => (
        <FoodCard
          key={food.id}
          food={food}
          view={view}
          onClick={() => onFoodClick(food.id)}
        />
      ))}
    </div>
  );
};
