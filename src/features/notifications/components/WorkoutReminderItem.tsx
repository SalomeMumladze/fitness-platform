import { Badge, Button, Typography, theme } from "antd";

import { CalendarDays, Check, Clock, Dumbbell } from "lucide-react";

import dayjs from "dayjs";

import type { useWorkoutReminders } from "../hooks/useWorkoutReminders";

type WorkoutReminder = ReturnType<
  typeof useWorkoutReminders
>["reminders"][number];

interface WorkoutReminderItemProps {
  reminder: WorkoutReminder;
  disabled?: boolean;
  onRead: (id: string) => void;
}

export const WorkoutReminderItem = ({
  reminder,
  disabled,
  onRead,
}: WorkoutReminderItemProps) => {
  const { token } = theme.useToken();

  const isUnread = !reminder.readAt;

  return (
    <div
      className="flex items-start gap-3 rounded-xl border p-3"
      style={{
        backgroundColor: isUnread
          ? token.colorPrimaryBg
          : token.colorBgContainer,

        borderColor: isUnread
          ? token.colorPrimaryBorder
          : token.colorBorderSecondary,
      }}
    >
      <div
        className="
          flex size-10 shrink-0
          items-center justify-center rounded-xl
        "
        style={{
          backgroundColor: token.colorPrimaryBg,
          color: token.colorPrimary,
        }}
      >
        <Dumbbell size={20} />
      </div>

      <div className="min-w-0 flex-1 space-y-1">
        <div className="flex items-center justify-between gap-2">
          <Typography.Text strong>{reminder.task.title}</Typography.Text>

          {isUnread && <Badge color={token.colorPrimary} />}
        </div>

        <Typography.Text type="secondary" className="block !text-xs">
          {reminder.minutesBefore === 0
            ? "It's time for your workout"
            : `${reminder.minutesBefore} minutes before workout`}
        </Typography.Text>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <div className="flex items-center gap-1">
            <CalendarDays size={13} />

            <Typography.Text type="secondary" className="!text-xs">
              {dayjs(reminder.task.scheduledDate).format("MMM D")}
            </Typography.Text>
          </div>

          {reminder.task.scheduledTime && (
            <div className="flex items-center gap-1">
              <Clock size={13} />

              <Typography.Text type="secondary" className="!text-xs">
                {reminder.task.scheduledTime}
              </Typography.Text>
            </div>
          )}
        </div>

        {isUnread && (
          <Button
            type="link"
            size="small"
            className="!px-0"
            icon={<Check size={14} />}
            disabled={disabled}
            onClick={() => onRead(reminder.id)}
          >
            Mark as read
          </Button>
        )}
      </div>
    </div>
  );
};
