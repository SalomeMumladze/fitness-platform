import { Button, theme, Typography } from "antd";
import { Plus } from "lucide-react";
import type { PlannerDay, PlannerTask } from "../../types/planner.types";
interface Props {
  days: PlannerDay[];
  tasks: PlannerTask[];
  date: string;
  disabled: boolean;
  onSelect: (date: string) => void;
  onAdd: (date: string) => void;
}
export function PlannerMonthView({
  days,
  tasks,
  date,
  disabled,
  onSelect,
  onAdd,
}: Props) {
  const { token } = theme.useToken();
  return (
    <div className="overflow-x-auto">
      <div className="grid min-w-[560px] grid-cols-7 gap-1">
        {days.slice(0, 7).map((day) => (
          <Typography.Text
            key={day.date}
            type="secondary"
            className="text-center"
          >
            {day.label}
          </Typography.Text>
        ))}
        {days.map((day) => {
          const items = tasks
            .filter((t) => t.scheduledDate === day.date)
            .sort((a, b) => a.sortOrder - b.sortOrder);
          return (
            <div
              key={day.date}
              className="min-h-28 min-w-0 rounded-lg border p-1.5"
              style={{
                borderColor:
                  day.date === date
                    ? token.colorPrimary
                    : token.colorBorderSecondary,
                background: day.isToday
                  ? token.colorPrimaryBg
                  : token.colorBgContainer,
                opacity: day.date.slice(0, 7) === date.slice(0, 7) ? 1 : 0.6,
              }}
            >
              <div className="flex items-center justify-between">
                <Button
                  size="small"
                  type="text"
                  disabled={disabled}
                  onClick={() => onSelect(day.date)}
                >
                  {day.dayNumber}
                </Button>
                <Button
                  size="small"
                  type="text"
                  disabled={disabled}
                  aria-label={`Add workout on ${day.date}`}
                  icon={<Plus size={12} />}
                  onClick={() => onAdd(day.date)}
                />
              </div>
              {items.slice(0, 3).map((t) => (
                <button
                  key={t.id}
                  disabled={disabled}
                  onClick={() => onSelect(day.date)}
                  className="mb-1 block w-full truncate rounded px-1 py-1 text-left text-xs"
                  style={{
                    background:
                      t.status === "COMPLETED"
                        ? token.colorSuccessBg
                        : t.type === "REST_DAY"
                          ? token.colorFillSecondary
                          : token.colorPrimaryBg,
                    color: token.colorText,
                  }}
                  title={t.title}
                >
                  {t.scheduledTime ? `${t.scheduledTime} ` : ""}
                  {t.title}
                </button>
              ))}
              {items.length > 3 && (
                <Button
                  size="small"
                  type="link"
                  disabled={disabled}
                  onClick={() => onSelect(day.date)}
                >
                  +{items.length - 3} more
                </Button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
