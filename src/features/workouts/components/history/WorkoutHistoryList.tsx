import { Empty, Typography } from "antd";
import dayjs from "dayjs";

import { WorkoutHistoryCard } from "./WorkoutHistoryCard";

import type { SessionHistoryItem } from "@/features/workouts/types/session.types";

interface WorkoutHistoryListProps {
  workouts: SessionHistoryItem[];
  onView: (id: string) => void;
}

export const WorkoutHistoryList = ({
  workouts,
  onView,
}: WorkoutHistoryListProps) => {
  if (!workouts.length) {
    return (
      <div className="py-16">
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description="No workouts found"
        />
      </div>
    );
  }

  const groups = new Map<string, SessionHistoryItem[]>();

  workouts.forEach((workout) => {
    const month = dayjs(workout.completedAt ?? workout.startedAt).format(
      "YYYY-MM",
    );

    const items = groups.get(month) ?? [];

    items.push(workout);

    groups.set(month, items);
  });

  return (
    <div className="min-w-0 space-y-6">
      {Array.from(groups.entries()).map(([month, items]) => (
        <section key={month} className="min-w-0 space-y-3">
          <Typography.Title level={5} className="!m-0">
            {dayjs(`${month}-01`).format("MMMM YYYY")}
          </Typography.Title>

          <div className="grid min-w-0 sm:grid-cols-2 gap-4 xl:grid-cols-4">
            {items.map((workout) => (
              <WorkoutHistoryCard
                key={workout.id}
                workout={workout}
                onView={onView}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
};
