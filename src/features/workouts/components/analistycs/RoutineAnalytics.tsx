import { lazy, Suspense } from "react";

import { Alert, Button, Skeleton, Typography } from "antd";

import dayjs from "dayjs";

import { AnalyticsSummary } from "@/components/analytics/AnalyticsSummary";

import { AnalyticsSkeleton } from "@/components/analytics/AnalyticsSkeleton";

import { AnalyticsEmptyState } from "@/components/analytics/AnalyticsEmptyState";

import { useRoutineAnalytics } from "@/features/workouts/hooks/useRoutineAnalytics";

const ProgressChart = lazy(() =>
  import("@/components/analytics/ProgressChart").then((module) => ({
    default: module.ProgressChart,
  })),
);

interface RoutineAnalyticsProps {
  routineId: string;
}

export const RoutineAnalytics = ({ routineId }: RoutineAnalyticsProps) => {
  const {
    statistics,
    summary,
    points,

    metric,
    setMetric,
    chartMetrics,

    period,
    setPeriod,

    isLoading,
    isProgressLoading,

    isStatisticsError,
    isProgressError,

    refetchStatistics,
    refetchProgress,
  } = useRoutineAnalytics(routineId);

  if (isLoading) {
    return <AnalyticsSkeleton />;
  }

  if (isStatisticsError) {
    return (
      <Alert
        type="error"
        showIcon
        title="Failed to load routine statistics"
        action={
          <Button size="small" onClick={refetchStatistics}>
            Retry
          </Button>
        }
      />
    );
  }

  if (!statistics?.totalWorkouts) {
    return (
      <AnalyticsEmptyState
        title="No workout history yet"
        description="Finish your first workout using this routine to see your statistics and progress."
      />
    );
  }

  return (
    <div className="min-w-0 space-y-4">
      <AnalyticsSummary metrics={summary} />

      {isProgressError ? (
        <Alert
          type="error"
          showIcon
          title="Failed to load progress"
          action={
            <Button size="small" onClick={refetchProgress}>
              Retry
            </Button>
          }
        />
      ) : (
        <Suspense fallback={<Skeleton.Button active block className="!h-80" />}>
          <ProgressChart
            title="Routine progress"
            points={points}
            metrics={chartMetrics}
            metric={metric}
            period={period}
            loading={isProgressLoading}
            onMetricChange={setMetric}
            onPeriodChange={setPeriod}
          />
        </Suspense>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 px-1">
        <Typography.Text type="secondary">Last performed</Typography.Text>

        <Typography.Text strong>
          {statistics.lastPerformedAt
            ? dayjs(statistics.lastPerformedAt).format("MMM D, YYYY")
            : "—"}
        </Typography.Text>
      </div>
    </div>
  );
};
