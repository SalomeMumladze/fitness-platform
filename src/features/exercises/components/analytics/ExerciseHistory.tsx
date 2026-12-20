import { useState } from "react";

import {
  Alert,
  Button,
  Card,
  Empty,
  Pagination,
  Skeleton,
  Tag,
  Typography,
  theme,
} from "antd";

import dayjs from "dayjs";

import { useGetExerciseHistoryQuery } from "@/features/exercises//api/exerciseAnalyticsApi";

import { TRACKING_TYPE_LABELS } from "@/features/exercises//constants/exercise-analytics.constants";

import { formatAnalyticsNumber } from "@/components/analytics/analytics.utils";

import { formatHistoryDuration } from "@/features/workouts/utils/formatHistoryDuration";

import type { ExerciseHistorySet } from "@/features/exercises//types/exercise-analytics.types";

import type { ExerciseTrackingType } from "@/features/exercises//constants/exercise-tracking.constants";

interface ExerciseHistoryProps {
  exerciseId: string;
}

interface SetField {
  label: string;
  value: string;
}

const PAGE_SIZE = 10;

const getSetFields = (
  set: ExerciseHistorySet,
  trackingType: ExerciseTrackingType,
): SetField[] => {
  const fields: SetField[] = [];

  if (set.weight !== null) {
    fields.push({
      label: trackingType === "ASSISTED_WEIGHT_REPS" ? "Assistance" : "Weight",

      value: `${formatAnalyticsNumber(set.weight)} kg`,
    });
  }

  if (set.reps !== null) {
    fields.push({
      label: "Reps",
      value: formatAnalyticsNumber(set.reps),
    });
  }

  if (set.durationSeconds !== null) {
    fields.push({
      label: "Duration",
      value: formatHistoryDuration(set.durationSeconds),
    });
  }

  if (set.distanceMeters !== null) {
    fields.push({
      label: "Distance",
      value: `${formatAnalyticsNumber(set.distanceMeters)} m`,
    });
  }

  if (
    (trackingType === "WEIGHT_REPS" ||
      trackingType === "WEIGHTED_BODYWEIGHT") &&
    set.weight !== null &&
    set.reps !== null
  ) {
    fields.push({
      label: "Volume",
      value: `${formatAnalyticsNumber(set.weight * set.reps)} kg`,
    });
  }

  return fields;
};

export const ExerciseHistory = ({ exerciseId }: ExerciseHistoryProps) => {
  const { token } = theme.useToken();

  const [page, setPage] = useState(1);

  const { currentData, isLoading, isFetching, isError, refetch } =
    useGetExerciseHistoryQuery(
      {
        exerciseId,
        page,
        limit: PAGE_SIZE,
      },
      {
        skip: !exerciseId,
        refetchOnMountOrArgChange: true,
      },
    );

  if (isError) {
    return (
      <Alert
        type="error"
        showIcon
        title="Failed to load exercise history"
        action={
          <Button size="small" onClick={refetch}>
            Retry
          </Button>
        }
      />
    );
  }

  if (isLoading || (isFetching && !currentData)) {
    return <Skeleton active paragraph={{ rows: 6 }} />;
  }

  const items = currentData?.items ?? [];
  const total = currentData?.meta.total ?? 0;

  if (!items.length) {
    return (
      <div className="py-10">
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description="No completed sets found"
        />
      </div>
    );
  }

  return (
    <div className="min-w-0 space-y-4">
      <div className="flex items-center justify-between gap-3">
        <Typography.Title level={5} className="!m-0">
          Exercise history
        </Typography.Title>

        <Typography.Text type="secondary">
          {total} {total === 1 ? "entry" : "entries"}
        </Typography.Text>
      </div>

      {items.map((item) => (
        <Card
          key={item.id}
          className="min-w-0 !rounded-xl"
          styles={{ body: { padding: 16 } }}
        >
          <div className="space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0 space-y-1">
                <Typography.Text strong className="block break-words">
                  {item.session.name}
                </Typography.Text>

                <Typography.Text type="secondary" className="block !text-xs">
                  {dayjs(
                    item.session.completedAt ?? item.session.startedAt,
                  ).format("MMM D, YYYY · HH:mm")}
                </Typography.Text>
              </div>

              <Tag className="!m-0 whitespace-normal">
                {TRACKING_TYPE_LABELS[item.trackingType]}
              </Tag>
            </div>

            <div className="space-y-2">
              {item.sets.map((set) => {
                const fields = getSetFields(set, item.trackingType);

                return (
                  <div
                    key={set.id}
                    className="flex min-w-0 items-start gap-3 rounded-lg p-3"
                    style={{
                      backgroundColor: token.colorFillAlter,
                    }}
                  >
                    <div className="w-9 shrink-0">
                      <Typography.Text
                        type="secondary"
                        className="block !text-xs"
                      >
                        Set
                      </Typography.Text>

                      <Typography.Text strong>
                        {set.sortOrder + 1}
                      </Typography.Text>

                      {set.type !== "NORMAL" && (
                        <Typography.Text
                          type="secondary"
                          className="block break-words !text-xs"
                        >
                          {set.type}
                        </Typography.Text>
                      )}
                    </div>

                    <div className="grid min-w-0 flex-1 grid-cols-2 gap-3 sm:grid-cols-3">
                      {fields.map((field) => (
                        <div key={field.label} className="min-w-0">
                          <Typography.Text
                            type="secondary"
                            className="block !text-xs"
                          >
                            {field.label}
                          </Typography.Text>

                          <Typography.Text
                            strong
                            className="break-words tabular-nums"
                          >
                            {field.value}
                          </Typography.Text>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            {item.notes && (
              <Typography.Paragraph
                type="secondary"
                className="!m-0 whitespace-pre-wrap"
              >
                {item.notes}
              </Typography.Paragraph>
            )}

            {item.totalVolume !== null && (
              <div
                className="flex items-center justify-between gap-3 border-t pt-3"
                style={{
                  borderColor: token.colorBorderSecondary,
                }}
              >
                <Typography.Text type="secondary">Total volume</Typography.Text>

                <Typography.Text strong>
                  {formatAnalyticsNumber(item.totalVolume)} kg
                </Typography.Text>
              </div>
            )}
          </div>
        </Card>
      ))}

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
