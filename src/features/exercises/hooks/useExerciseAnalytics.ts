import { useMemo, useState } from "react";

import {
  useGetExerciseStatisticsQuery,
  useGetExerciseProgressQuery,
} from "../api/exerciseAnalyticsApi";

import {
  EXERCISE_CHART_METRICS,
  TRACKING_TYPE_LABELS,
} from "../constants/exercise-analytics.constants";

import {
  formatAnalyticsNumber,
  getAnalyticsDateRange,
} from "@/components/analytics/analytics.utils";

import type {
  AnalyticsChartPoint,
  AnalyticsMetric,
  AnalyticsPeriod,
} from "@/components/analytics/analytics.types";

import type { ExerciseTrackingType } from "../types/exercise.types";

import { formatHistoryDuration } from "@/features/workouts/utils/formatHistoryDuration";

export const useExerciseAnalytics = (exerciseId: string) => {
  const [period, setPeriod] = useState<AnalyticsPeriod>("3M");

  const [metric, setMetric] = useState("");

  const [trackingType, setTrackingType] = useState<ExerciseTrackingType>();

  const statisticsQuery = useGetExerciseStatisticsQuery(
    { exerciseId },
    {
      skip: !exerciseId,
      refetchOnMountOrArgChange: true,
    },
  );

  const statisticsResponse = statisticsQuery.currentData;

  const trackingTypes = useMemo(
    () =>
      (statisticsResponse?.items ?? []).map(({ trackingType }) => ({
        value: trackingType,
        label: TRACKING_TYPE_LABELS[trackingType],
      })),
    [statisticsResponse],
  );

  const selectedTrackingType = trackingTypes.some(
    ({ value }) => value === trackingType,
  )
    ? trackingType
    : trackingTypes[0]?.value;

  const statistics = statisticsResponse?.items.find(
    (item) => item.trackingType === selectedTrackingType,
  );

  const dateRange = useMemo(
    () => getAnalyticsDateRange(period),
    [period, exerciseId],
  );

  const progressQuery = useGetExerciseProgressQuery(
    {
      exerciseId,
      trackingType: selectedTrackingType,
      ...dateRange,
    },
    {
      skip: !exerciseId || !selectedTrackingType,
      refetchOnMountOrArgChange: true,
    },
  );

  const chartMetrics = selectedTrackingType
    ? EXERCISE_CHART_METRICS[selectedTrackingType]
    : [];

  const selectedMetric = chartMetrics.some(({ key }) => key === metric)
    ? metric
    : (chartMetrics[0]?.key ?? "");

  const points = useMemo<AnalyticsChartPoint[]>(() => {
    if (!selectedTrackingType) return [];

    const metrics = EXERCISE_CHART_METRICS[selectedTrackingType];

    const group = progressQuery.currentData?.items.find(
      (item) => item.trackingType === selectedTrackingType,
    );

    return (group?.points ?? []).map((point) => ({
      id: point.sessionId,
      date: point.date,

      values: Object.fromEntries(
        metrics.map(({ key, multiplier = 1 }) => [
          key,
          point[key] === null ? null : point[key] * multiplier,
        ]),
      ),
    }));
  }, [progressQuery.currentData, selectedTrackingType]);

  const summary = useMemo<AnalyticsMetric[]>(() => {
    if (!statistics) return [];

    const result: AnalyticsMetric[] = [
      {
        label: "Workouts",
        value: formatAnalyticsNumber(statistics.totalWorkouts),
      },
      {
        label: "Completed sets",
        value: formatAnalyticsNumber(statistics.totalSets),
      },
    ];

    if (statistics.totalReps !== null) {
      result.push({
        label: "Total reps",
        value: formatAnalyticsNumber(statistics.totalReps),
      });
    }

    if (statistics.totalVolume !== null) {
      result.push({
        label: "Total volume",
        value: formatAnalyticsNumber(statistics.totalVolume),
        unit: "kg",
      });
    }

    if (statistics.totalDurationSeconds !== null) {
      result.push({
        label: "Total duration",
        value: formatHistoryDuration(statistics.totalDurationSeconds),
      });
    }

    if (statistics.totalDistanceMeters !== null) {
      result.push({
        label: "Total distance",
        value: formatAnalyticsNumber(statistics.totalDistanceMeters / 1000),
        unit: "km",
      });
    }

    const { personalRecords } = statistics;

    if (personalRecords.maxWeight !== null) {
      result.push({
        label:
          selectedTrackingType === "WEIGHTED_BODYWEIGHT"
            ? "Best added weight"
            : "Best weight",

        value: formatAnalyticsNumber(personalRecords.maxWeight.value),
        unit: "kg",
      });
    }

    if (personalRecords.maxEstimatedOneRepMax !== null) {
      result.push({
        label: "Estimated 1RM",
        value: formatAnalyticsNumber(
          personalRecords.maxEstimatedOneRepMax.value,
        ),
        unit: "kg",
      });
    }

    if (personalRecords.minAssistanceWeight !== null) {
      result.push({
        label: "Lowest assistance",
        value: formatAnalyticsNumber(personalRecords.minAssistanceWeight.value),
        unit: "kg",
      });
    }

    return result;
  }, [statistics, selectedTrackingType]);

  const handleTrackingTypeChange = (value: ExerciseTrackingType) => {
    setTrackingType(value);
    setMetric("");
  };

  return {
    statistics,
    summary,
    points,

    trackingTypes,
    trackingType: selectedTrackingType,
    setTrackingType: handleTrackingTypeChange,

    chartMetrics,
    metric: selectedMetric,
    setMetric,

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
