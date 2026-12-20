import { Card, Typography, theme } from "antd";

import { Trophy, Award } from "lucide-react";

import dayjs from "dayjs";

import { PERSONAL_RECORD_CONFIG } from "@/features/exercises//constants/exercise-analytics.constants";

import type { ExercisePersonalRecords as ExercisePersonalRecordsData } from "../../types/exercise-analytics.types";
import type { ExerciseTrackingType } from "@/features/exercises//constants/exercise-tracking.constants";

import { formatAnalyticsNumber } from "@/components/analytics/analytics.utils";

interface ExercisePersonalRecordsProps {
  records: ExercisePersonalRecordsData;
  trackingType: ExerciseTrackingType;
}

export const ExercisePersonalRecords = ({
  records,
  trackingType,
}: ExercisePersonalRecordsProps) => {
  const { token } = theme.useToken();

  const keys = Object.keys(
    PERSONAL_RECORD_CONFIG,
  ) as (keyof ExercisePersonalRecordsData)[];

  const items = keys.flatMap((key) => {
    const record = records[key];

    if (!record) return [];

    const config = PERSONAL_RECORD_CONFIG[key];

    return [
      {
        key,

        label:
          key === "maxWeight" && trackingType === "WEIGHTED_BODYWEIGHT"
            ? "Heaviest added weight"
            : config.label,

        value: formatAnalyticsNumber(record.value * (config.multiplier ?? 1)),

        unit: config.unit,
        achievedAt: record.achievedAt,
      },
    ];
  });

  if (!items.length) return null;

  return (
    <Card className="!rounded-xl">
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Trophy size={19} style={{ color: token.colorWarning }} />

          <Typography.Title level={5} className="!m-0">
            Personal records
          </Typography.Title>
        </div>

        <div className="space-y-1">
          {items.map((item, index) => (
            <div
              key={item.key}
              className="flex min-w-0 items-center gap-3 py-3"
              style={{
                borderBottom:
                  index < items.length - 1
                    ? `1px solid ${token.colorBorderSecondary}`
                    : undefined,
              }}
            >
              <div
                className="flex size-10 shrink-0 items-center justify-center rounded-lg"
                style={{
                  backgroundColor: token.colorWarningBg,
                  color: token.colorWarning,
                }}
              >
                <Award size={20} />
              </div>

              <div className="min-w-0 flex-1">
                <Typography.Text strong className="block">
                  {item.label}
                </Typography.Text>

                <Typography.Text type="secondary" className="!text-xs">
                  {dayjs(item.achievedAt).format("MMM D, YYYY")}
                </Typography.Text>
              </div>

              <Typography.Text strong className="shrink-0 tabular-nums">
                {item.value} {item.unit}
              </Typography.Text>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
};
