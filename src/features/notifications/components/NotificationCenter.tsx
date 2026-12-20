import { Empty, Skeleton, Typography, theme } from "antd";

import { ActiveWorkoutNotification } from "./ActiveWorkoutNotification";

import type { WorkoutSession } from "@/features/workouts/types/session.types";

interface NotificationCenterProps {
  activeWorkout: WorkoutSession | null;
  isLoading?: boolean;
  onContinueWorkout: () => void;
}

export const NotificationCenter = ({
  activeWorkout,
  isLoading,
  onContinueWorkout,
}: NotificationCenterProps) => {
  const { token } = theme.useToken();

  return (
    <div className="w-[340px] max-w-[calc(100vw-48px)]">
      <div
        className="flex items-center justify-between gap-2 border-b pb-3"
        style={{
          borderColor: token.colorBorderSecondary,
        }}
      >
        <Typography.Title level={5} className="!m-0">
          Notifications
        </Typography.Title>

        {activeWorkout && (
          <Typography.Text type="secondary" className="!text-xs">
            1 active
          </Typography.Text>
        )}
      </div>

      <div className="max-h-[60dvh] space-y-3 overflow-y-auto pt-3">
        {isLoading ? (
          <Skeleton active paragraph={{ rows: 3 }} />
        ) : activeWorkout ? (
          <ActiveWorkoutNotification
            session={activeWorkout}
            onContinue={onContinueWorkout}
          />
        ) : (
          <Empty
            image={Empty.PRESENTED_IMAGE_SIMPLE}
            description="You're all caught up"
            className="!my-8"
          />
        )}
      </div>
    </div>
  );
};