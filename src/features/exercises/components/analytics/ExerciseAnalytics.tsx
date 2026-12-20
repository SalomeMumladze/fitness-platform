import { lazy, Suspense } from "react";

import { Alert, Button, Select, Skeleton, Typography } from "antd";

import dayjs from "dayjs";

import { AnalyticsSummary } from "@/components/analytics/AnalyticsSummary";

import { AnalyticsSkeleton } from "@/components/analytics/AnalyticsSkeleton";

import { AnalyticsEmptyState } from "@/components/analytics/AnalyticsEmptyState";

import { useExerciseAnalytics } from "@/features/exercises//hooks/useExerciseAnalytics";

import { ExercisePersonalRecords } from "./ExercisePersonalRecords";

import type { ExerciseTrackingType } from "@/features/exercises//constants/exercise-tracking.constants";

const ProgressChart = lazy(() =>
  import("@/components/analytics/ProgressChart").then((module) => ({
    default: module.ProgressChart,
  })),
);

interface ExerciseAnalyticsProps {
  exerciseId: string;
}

export const ExerciseAnalytics = ({ exerciseId }: ExerciseAnalyticsProps) => {
  const {
    statistics,
    summary,
    points,

    trackingTypes,
    trackingType,
    setTrackingType,

    chartMetrics,
    metric,
    setMetric,

    period,
    setPeriod,

    isLoading,
    isProgressLoading,

    isStatisticsError,
    isProgressError,

    refetchStatistics,
    refetchProgress,
  } = useExerciseAnalytics(exerciseId);

  if (isLoading) {
    return <AnalyticsSkeleton />;
  }

  if (isStatisticsError) {
    return (
      <Alert
        type="error"
        showIcon
        title="Failed to load exercise statistics"
        action={
          <Button size="small" onClick={refetchStatistics}>
            Retry
          </Button>
        }
      />
    );
  }

  if (!statistics || !trackingType) {
    return (
      <AnalyticsEmptyState
        title="No exercise statistics yet"
        description="Complete sets of this exercise in a workout to start tracking your progress."
      />
    );
  }

  return (
    <div className="min-w-0 space-y-4">
      {trackingTypes.length > 1 && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Typography.Text type="secondary">Tracking type</Typography.Text>

          <Select<ExerciseTrackingType>
            value={trackingType}
            options={trackingTypes}
            onChange={setTrackingType}
            className="!w-full sm:!w-56"
          />
        </div>
      )}

      <AnalyticsSummary metrics={summary} />

      {isProgressError ? (
        <Alert
          type="error"
          showIcon
          title="Failed to load exercise progress"
          action={
            <Button size="small" onClick={refetchProgress}>
              Retry
            </Button>
          }
        />
      ) : (
        <Suspense fallback={<Skeleton.Button active block className="!h-80" />}>
          <ProgressChart
            title="Exercise progress"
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

      <ExercisePersonalRecords
        records={statistics.personalRecords}
        trackingType={trackingType}
      />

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
