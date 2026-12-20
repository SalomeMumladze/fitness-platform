import { Alert, Button, Empty, Skeleton, Typography, theme } from "antd";

import { ChevronRight, ClipboardList } from "lucide-react";

import { useGetExerciseRoutinesQuery } from "@/features/exercises/api/exerciseAnalyticsApi";

interface ExerciseUsedInRoutinesProps {
  exerciseId: string;
  onViewRoutine?: (routineId: string) => void;
}

export const ExerciseUsedInRoutines = ({
  exerciseId,
  onViewRoutine,
}: ExerciseUsedInRoutinesProps) => {
  const { token } = theme.useToken();

  const { currentData, isLoading, isFetching, isError, refetch } =
    useGetExerciseRoutinesQuery(exerciseId, {
      skip: !exerciseId,
      refetchOnMountOrArgChange: true,
    });

  if (isError) {
    return (
      <Alert
        type="error"
        showIcon
        title="Failed to load routines"
        action={
          <Button size="small" onClick={refetch}>
            Retry
          </Button>
        }
      />
    );
  }

  if (isLoading || (isFetching && !currentData)) {
    return <Skeleton active paragraph={{ rows: 4 }} />;
  }

  const routines = currentData?.items ?? [];

  if (!routines.length) {
    return (
      <div className="py-10">
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description="This exercise is not used in any routine"
        />
      </div>
    );
  }

  return (
    <div className="min-w-0 space-y-4">
      <Typography.Text type="secondary">
        Used in {routines.length}{" "}
        {routines.length === 1 ? "routine" : "routines"}
      </Typography.Text>

      <div className="space-y-2">
        {routines.map((routine) => (
          <button
            key={routine.id}
            type="button"
            disabled={!onViewRoutine}
            onClick={() => onViewRoutine?.(routine.id)}
            className="flex w-full min-w-0 items-center gap-3 rounded-xl border p-4 text-left transition-colors enabled:cursor-pointer"
            style={{
              borderColor: token.colorBorderSecondary,
              backgroundColor: token.colorBgContainer,
              color: token.colorText,
            }}
          >
            <div
              className="flex size-11 shrink-0 items-center justify-center rounded-lg"
              style={{
                backgroundColor: token.colorFillAlter,
                color: token.colorTextSecondary,
              }}
            >
              <ClipboardList size={21} />
            </div>

            <div className="min-w-0 flex-1 space-y-1">
              <Typography.Text strong className="block break-words">
                {routine.name}
              </Typography.Text>

              <Typography.Text type="secondary" className="block !text-xs">
                {routine.setCount} planned sets
                {routine.occurrenceCount > 1 &&
                  ` · ${routine.occurrenceCount} occurrences`}
              </Typography.Text>
            </div>

            {onViewRoutine && (
              <ChevronRight
                size={18}
                className="shrink-0"
                style={{
                  color: token.colorTextTertiary,
                }}
              />
            )}
          </button>
        ))}
      </div>
    </div>
  );
};
