import { InputNumber, Select, TimePicker, Typography } from "antd";
import dayjs from "dayjs";
import type { PlannerSchedulingPayload } from "../../types/planner.types";

export function ScheduleFields({
  value,
  onChange,
  disabled,
}: {
  value: PlannerSchedulingPayload;
  onChange: (value: PlannerSchedulingPayload) => void;
  disabled?: boolean;
}) {
  return (
    <div className="space-y-3">
      <div>
        <Typography.Text strong>Start time</Typography.Text>
        <TimePicker
          className="!w-full"
          format="HH:mm"
          minuteStep={5}
          disabled={disabled}
          value={
            value.scheduledTime
              ? dayjs(`2000-01-01T${value.scheduledTime}`)
              : null
          }
          onChange={(v) =>
            onChange({ ...value, scheduledTime: v?.format("HH:mm") ?? null })
          }
        />
      </div>
      <div>
        <Typography.Text strong>Estimated duration (minutes)</Typography.Text>
        <InputNumber
          className="!w-full"
          min={1}
          max={720}
          precision={0}
          disabled={disabled}
          value={value.estimatedDurationMinutes}
          onChange={(v) => onChange({ ...value, estimatedDurationMinutes: v })}
        />
      </div>
      <div>
        <Typography.Text strong>Reminders</Typography.Text>
        <Select<number[]>
          mode="multiple"
          className="!w-full"
          maxCount={5}
          disabled={disabled || !value.scheduledTime}
          value={value.reminderMinutes}
          options={[
            0,
            5,
            10,
            15,
            30,
            60,
            120,
            1440,
            10080,
            ...(value.reminderMinutes ?? []),
          ]
            .filter((v, i, a) => a.indexOf(v) === i)
            .map((v) => ({
              value: v,
              label: v === 0 ? "At start" : `${v} minutes before`,
            }))}
          onChange={(v) => onChange({ ...value, reminderMinutes: v })}
        />
      </div>
      <Typography.Text type="secondary">
        Timezone: {value.timezone ?? "Planner default"}
      </Typography.Text>
    </div>
  );
}
