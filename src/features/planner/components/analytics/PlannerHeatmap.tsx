import { Card, Tooltip, Typography, theme } from "antd";
import dayjs from "dayjs";
import type { PlannerHeatmapItem } from "../../types/planner-statistics.types";

export function PlannerHeatmap({ items }: { items: PlannerHeatmapItem[] }) {
  const { token } = theme.useToken();
  const sorted = [...items].sort((a, b) => a.date.localeCompare(b.date));
  const offset = sorted.length ? (dayjs(sorted[0].date).day() + 6) % 7 : 0;
  const colors = [
    token.colorFillSecondary,
    token.colorPrimaryBg,
    token.colorPrimaryBorder,
    token.colorPrimaryHover,
    token.colorPrimary,
  ];
  return (
    <Card
      title="Training activity"
      extra={
        <Typography.Text type="secondary">Completed workouts</Typography.Text>
      }
    >
      <div className="overflow-x-auto pb-2">
        <div className="flex gap-2 min-w-max">
          <div
            className="grid grid-rows-7 gap-1 text-xs"
            style={{ color: token.colorTextSecondary }}
          >
            {["Mon", "", "Wed", "", "Fri", "", "Sun"].map((label, i) => (
              <span key={i} className="h-4 leading-4">
                {label}
              </span>
            ))}
          </div>
          <div className="grid grid-flow-col grid-rows-7 gap-1">
            {Array.from({ length: offset }, (_, i) => (
              <span key={`empty-${i}`} />
            ))}
            {sorted.map((item) => (
              <Tooltip
                key={item.date}
                title={`${dayjs(item.date).format("MMM D, YYYY")}: ${item.count} completed`}
              >
                <span
                  tabIndex={0}
                  aria-label={`${item.date}: ${item.count} completed workouts`}
                  className="block h-4 w-4 rounded-sm"
                  style={{
                    background:
                      colors[Math.max(0, Math.min(4, item.level))] ?? colors[0],
                  }}
                />
              </Tooltip>
            ))}
          </div>
        </div>
      </div>
      <div
        className="mt-3 flex items-center justify-end gap-1 text-xs"
        style={{ color: token.colorTextSecondary }}
      >
        Less{" "}
        {colors.map((color, i) => (
          <span
            key={i}
            className="h-3 w-3 rounded-sm"
            style={{ background: color }}
          />
        ))}{" "}
        More
      </div>
    </Card>
  );
}
