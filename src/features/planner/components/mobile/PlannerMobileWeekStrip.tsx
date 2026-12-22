import { Button, Typography, theme } from "antd";

import { ChevronLeft, ChevronRight } from "lucide-react";

import dayjs from "dayjs";

import type { PlannerDay, PlannerTask } from "../../types/planner.types";

interface PlannerMobileWeekStripProps {
  days: PlannerDay[];
  tasks: PlannerTask[];
  selectedDate: string;
  disabled?: boolean;

  onSelect: (date: string) => void;
  onPrevious: () => void;
  onNext: () => void;
  onToday: () => void;
}

export const PlannerMobileWeekStrip = ({
  days,
  tasks,
  selectedDate,
  disabled,
  onSelect,
  onPrevious,
  onNext,
  onToday,
}: PlannerMobileWeekStripProps) => {
  const { token } = theme.useToken();

  const firstDay = dayjs(days[0]?.date);
  const lastDay = dayjs(days[days.length - 1]?.date);

  const weekLabel =
    firstDay.year() !== lastDay.year()
      ? `${firstDay.format("MMM D, YYYY")} – ${lastDay.format("MMM D, YYYY")}`
      : `${firstDay.format("MMM D")} – ${lastDay.format("MMM D, YYYY")}`;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-1">
          <Button
            type="text"
            size="small"
            disabled={disabled}
            icon={<ChevronLeft size={19} />}
            aria-label="Previous week"
            onClick={onPrevious}
          />

          <Typography.Text strong className="!text-sm">
            {weekLabel}
          </Typography.Text>

          <Button
            type="text"
            size="small"
            disabled={disabled}
            icon={<ChevronRight size={19} />}
            aria-label="Next week"
            onClick={onNext}
          />
        </div>

        <Button size="small" disabled={disabled} onClick={onToday}>
          Today
        </Button>
      </div>

      <div className="grid grid-cols-7 gap-1.5">
        {days.map((day) => {
          const isSelected = selectedDate === day.date;

          const dayTasks = tasks.filter(
            (task) => task.scheduledDate === day.date,
          );

          const hasWorkouts = dayTasks.length > 0;

          const isCompleted =
            hasWorkouts &&
            dayTasks.every((task) => task.status === "COMPLETED");

          return (
            <button
              key={day.date}
              type="button"
              disabled={disabled}
              aria-pressed={isSelected}
              aria-label={dayjs(day.date).format("dddd, MMMM D, YYYY")}
              onClick={() => onSelect(day.date)}
              className="
                flex min-w-0 flex-col items-center
                gap-2 rounded-xl border px-1 py-3
                transition-colors
                disabled:cursor-not-allowed
                disabled:opacity-60
              "
              style={{
                backgroundColor: isSelected
                  ? token.colorPrimary
                  : day.isToday
                    ? token.colorPrimaryBg
                    : token.colorBgContainer,

                borderColor:
                  isSelected || day.isToday
                    ? token.colorPrimary
                    : token.colorBorderSecondary,

                color: isSelected ? token.colorTextLightSolid : token.colorText,
              }}
            >
              <span
                className="text-xs"
                style={{
                  color: isSelected
                    ? token.colorTextLightSolid
                    : token.colorTextSecondary,
                }}
              >
                {day.label.slice(0, 3)}
              </span>

              <span className="text-lg font-semibold leading-none">
                {day.dayNumber}
              </span>

              <span
                className="size-1.5 rounded-full"
                style={{
                  backgroundColor: !hasWorkouts
                    ? "transparent"
                    : isSelected
                      ? token.colorTextLightSolid
                      : isCompleted
                        ? token.colorSuccess
                        : token.colorPrimary,
                }}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
};
