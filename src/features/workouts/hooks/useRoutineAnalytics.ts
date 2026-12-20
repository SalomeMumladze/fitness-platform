import { useMemo, useState } from "react";

import {
  useGetRoutineProgressQuery,
  useGetRoutineStatisticsQuery,
} from "../api/routineAnalyticsApi";

import {
  formatAnalyticsNumber,
  getAnalyticsDateRange,
} from "@/components/analytics/analytics.utils";

import type {
  AnalyticsChartMetric,
  AnalyticsChartPoint,
  AnalyticsMetric,
  AnalyticsPeriod,
} from "@/components/analytics/analytics.types";

import { formatHistoryDuration } from "../utils/formatHistoryDuration";

const ROUTINE_CHART_METRICS: AnalyticsChartMetric[] = [
  {
    key: "volume",
    label: "Volume",
    unit: "kg",
  },
  {
    key: "duration",
    label: "Workout duration",
    unit: "min",
  },
  {
    key: "sets",
    label: "Completed sets",
  },
  {
    key: "reps",
    label: "Total reps",
    unit: "reps",
  },
  {
    key: "distance",
    label: "Distance",
    unit: "km",
  },
  {
    key: "exerciseDuration",
    label: "Exercise duration",
    unit: "min",
  },
];

export const useRoutineAnalytics = (routineId: string) => {
  const [period, setPeriod] = useState<AnalyticsPeriod>("3M");

  const [metric, setMetric] = useState("volume");

  const dateRange = useMemo(
    () => getAnalyticsDateRange(period),
    [period, routineId],
  );

  const statisticsQuery = useGetRoutineStatisticsQuery(routineId, {
    skip: !routineId,
    refetchOnMountOrArgChange: true,
  });

  const progressQuery = useGetRoutineProgressQuery(
    {
      routineId,
      ...dateRange,
    },
    {
      skip: !routineId,
      refetchOnMountOrArgChange: true,
    },
  );

  const statistics = statisticsQuery.currentData;

  const summary = useMemo<AnalyticsMetric[]>(() => {
    if (!statistics) return [];

    return [
      {
        label: "Workouts",
        value: formatAnalyticsNumber(statistics.totalWorkouts),
      },
      {
        label: "Average duration",
        value: formatHistoryDuration(statistics.averageDurationSeconds),
      },
      {
        label: "Best volume",
        value: formatAnalyticsNumber(statistics.bestVolume),
        unit: statistics.bestVolume === null ? undefined : "kg",
      },
      {
        label: "Completed sets",
        value: formatAnalyticsNumber(statistics.completedSetCount),
      },
      {
        label: "Total volume",
        value: formatAnalyticsNumber(statistics.totalVolume),
        unit: "kg",
      },
      {
        label: "Training time",
        value: formatHistoryDuration(statistics.totalDurationSeconds),
      },
    ];
  }, [statistics]);

  const points = useMemo<AnalyticsChartPoint[]>(() => {
    return (progressQuery.currentData?.points ?? []).map((point) => {
      const hasCompletedSets = point.completedSetCount > 0;

      return {
        id: point.sessionId,
        date: point.completedAt,

        values: {
          volume:
            hasCompletedSets && point.totalVolume > 0
              ? point.totalVolume
              : null,

          duration:
            point.durationSeconds === null ? null : point.durationSeconds / 60,

          sets: hasCompletedSets ? point.completedSetCount : null,

          reps: point.totalReps > 0 ? point.totalReps : null,

          distance:
            point.totalDistanceMeters > 0
              ? point.totalDistanceMeters / 1000
              : null,

          exerciseDuration:
            point.totalExerciseDurationSeconds > 0
              ? point.totalExerciseDurationSeconds / 60
              : null,
        },
      };
    });
  }, [progressQuery.currentData]);

  const chartMetrics = useMemo(() => {
    if (!statistics) return ROUTINE_CHART_METRICS;

    return ROUTINE_CHART_METRICS.filter(({ key }) => {
      switch (key) {
        case "volume":
          return statistics.bestVolume !== null;

        case "reps":
          return statistics.totalReps > 0;

        case "distance":
          return statistics.totalDistanceMeters > 0;

        case "exerciseDuration":
          return statistics.totalExerciseDurationSeconds > 0;

        case "sets":
          return statistics.completedSetCount > 0;

        default:
          return true;
      }
    });
  }, [statistics]);

  const selectedMetric = chartMetrics.some(({ key }) => key === metric)
    ? metric
    : (chartMetrics[0]?.key ?? "duration");

  return {
    statistics,
    summary,
    points,

    metric: selectedMetric,
    setMetric,

    chartMetrics,

    period,
    setPeriod,

    isLoading: statisticsQuery.isLoading,

    isProgressLoading: progressQuery.isLoading || progressQuery.isFetching,

    isStatisticsError: statisticsQuery.isError,
    isProgressError: progressQuery.isError,

    refetchStatistics: statisticsQuery.refetch,
    refetchProgress: progressQuery.refetch,
  };
};
