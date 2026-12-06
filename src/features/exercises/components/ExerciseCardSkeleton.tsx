import { Skeleton } from "antd";

import type { ExerciseView } from "../types/exercise.types";

interface ExerciseCardSkeletonProps {
  view: ExerciseView;
}

export const ExerciseCardSkeleton = ({ view }: ExerciseCardSkeletonProps) => {
  const isGrid = view === "grid";

  return (
    <div
      aria-hidden="true"
      className={`
        flex w-full overflow-hidden rounded-xl
        border border-gray-200 bg-white
        ${isGrid ? "h-full flex-col" : "items-center gap-4 p-3"}
      `}
    >
      {/* Thumbnail placeholder */}
      <div
        className={`
          shrink-0 overflow-hidden
          ${isGrid ? "aspect-video w-full" : "h-20 w-20 rounded-lg"}
        `}
      >
        <Skeleton.Image
          active
          style={{
            width: "100%",
            height: "100%",
          }}
          className="!h-full !w-full"
        />
      </div>

      {/* Exercise information placeholder */}
      <div
        className={`
          min-w-0 flex-1
          ${isGrid ? "w-full p-4" : ""}
        `}
      >
        <Skeleton
          active
          title={{ width: "80%" }}
          paragraph={{
            rows: 2,
            width: ["60%", "40%"],
          }}
        />
      </div>
    </div>
  );
};
