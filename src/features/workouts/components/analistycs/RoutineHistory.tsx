import { useState } from "react";

import {
  Alert,
  Button,
  Empty,
  Pagination,
  Skeleton,
  Typography,
  theme,
} from "antd";

import { ChevronRight } from "lucide-react";

import dayjs from "dayjs";

import { useGetSessionHistoryQuery } from "@/features/workouts/api/sessionApi";

import { formatHistoryDuration } from "@/features/workouts/utils/formatHistoryDuration";

import { formatAnalyticsNumber } from "@/components/analytics/analytics.utils";

interface RoutineHistoryProps {
  routineId: string;
  onView?: (sessionId: string) => void;
}

const PAGE_SIZE = 10;

export const RoutineHistory = ({ routineId, onView }: RoutineHistoryProps) => {
  const { token } = theme.useToken();

  const [page, setPage] = useState(1);

  const { currentData, isLoading, isFetching, isError, refetch } =
    useGetSessionHistoryQuery(
      {
        routineId,
        page,
        limit: PAGE_SIZE,
      },
      {
        skip: !routineId,
        refetchOnMountOrArgChange: true,
      },
    );

  if (isError) {
    return (
      <Alert
        type="error"
        showIcon
        title="Failed to load routine history"
        action={
          <Button size="small" onClick={refetch}>
            Retry
          </Button>
        }
      />
    );
  }

  if (isLoading || (isFetching && !currentData)) {
    return <Skeleton active paragraph={{ rows: 5 }} />;
  }

  const workouts = currentData?.items ?? [];
  const total = currentData?.meta.total ?? 0;

  if (!workouts.length) {
    return (
      <div className="py-10">
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description="No workouts found for this routine"
        />
      </div>
    );
  }

  return (
    <div className="min-w-0 space-y-4">
      <div className="flex items-center justify-between gap-3">
        <Typography.Title level={5} className="!m-0">
          Workout history
        </Typography.Title>

        <Typography.Text type="secondary">
          {total} {total === 1 ? "workout" : "workouts"}
        </Typography.Text>
      </div>

      <div
        className="divide-y overflow-hidden rounded-xl border"
        style={{
          borderColor: token.colorBorderSecondary,
          backgroundColor: token.colorBgContainer,
          borderTopColor: token.colorBorderSecondary,
        }}
      >
        {workouts.map((workout) => {
          const date = dayjs(workout.completedAt ?? workout.startedAt);

          return (
            <button
              key={workout.id}
              type="button"
              disabled={!onView}
              onClick={() => onView?.(workout.id)}
              className="flex w-full min-w-0 items-center gap-3 p-4 text-left transition-colors enabled:cursor-pointer sm:gap-4"
              style={{
                borderColor: token.colorBorderSecondary,
                color: token.colorText,
              }}
            >
              <div className="w-10 shrink-0 text-center">
                <Typography.Text
                  type="secondary"
                  className="block !text-xs uppercase"
                >
                  {date.format("MMM")}
                </Typography.Text>

                <span className="text-xl font-semibold tabular-nums">
                  {date.format("DD")}
                </span>
              </div>

              <div className="min-w-0 flex-1 space-y-1">
                <Typography.Text strong className="block break-words">
                  {workout.name}
                </Typography.Text>

                <div
                  className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs"
                  style={{
                    color: token.colorTextSecondary,
                  }}
                >
                  <span>{formatHistoryDuration(workout.durationSeconds)}</span>

                  <span>·</span>

                  <span>{workout.completedSetCount} sets</span>

                  {workout.totalVolume > 0 && (
                    <>
                      <span>·</span>

                      <span>
                        {formatAnalyticsNumber(workout.totalVolume)} kg
                      </span>
                    </>
                  )}
                </div>
              </div>

              {onView && (
                <ChevronRight
                  size={17}
                  className="shrink-0"
                  style={{
                    color: token.colorTextTertiary,
                  }}
                />
              )}
            </button>
          );
        })}
      </div>

      {total > PAGE_SIZE && (
        <div className="flex justify-end">
          <Pagination
            current={page}
            pageSize={PAGE_SIZE}
            total={total}
            showSizeChanger={false}
            onChange={setPage}
          />
        </div>
      )}
    </div>
  );
};
