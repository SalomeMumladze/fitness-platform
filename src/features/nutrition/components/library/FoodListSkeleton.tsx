import { Card, Skeleton } from "antd";

import type { FoodView } from "@/features/nutrition/types/food.types";

interface FoodListSkeletonProps {
  view: FoodView;
  count?: number;
}

export const FoodListSkeleton = ({
  view,
  count = 12,
}: FoodListSkeletonProps) => {
  const isGrid = view === "grid";

  return (
    <div
      className={
        isGrid
          ? "grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4 2xl:grid-cols-5"
          : "flex flex-col gap-3"
      }
    >
      {Array.from({ length: count }, (_, index) => (
        <Card key={index}>
          <div className={isGrid ? "space-y-4" : "flex items-center gap-4"}>
            <div
              className={`shrink-0 animate-pulse rounded-xl bg-gray-100 ${
                isGrid ? "h-44 w-full" : "h-24 w-24"
              }`}
            />

            <div className="min-w-0 flex-1">
              <Skeleton active paragraph={{ rows: isGrid ? 3 : 2 }} />
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
};
