import { useState } from "react";
import { App, Button, Checkbox, DatePicker, Drawer, Space } from "antd";
import dayjs from "dayjs";
import { useExportPlannerCalendarMutation } from "../../api/plannerExtrasApi";
import type { PlannerExportOptions } from "../../types/planner-advanced.types";
export function PlannerExport({ range }: { range: PlannerExportOptions }) {
  const [open, setOpen] = useState(false);
  const [options, setOptions] = useState<PlannerExportOptions>({
    ...range,
    includeCompleted: true,
    includeSkipped: false,
    includeRestDays: true,
    includeReminders: true,
  });
  const [download, q] = useExportPlannerCalendarMutation();
  const { message } = App.useApp();
  return (
    <>
      <Button
        onClick={() => {
          setOptions((v) => ({ ...v, ...range }));
          setOpen(true);
        }}
      >
        Export
      </Button>
      <Drawer
        title="Export calendar (.ics)"
        open={open}
        onClose={() => setOpen(false)}
      >
        <Space direction="vertical" className="!w-full">
          <DatePicker.RangePicker
            allowClear={false}
            value={[dayjs(options.from), dayjs(options.to).subtract(1, "day")]}
            onChange={(v) => {
              if (v?.[0] && v[1])
                setOptions((o) => ({
                  ...o,
                  from: v[0]!.format("YYYY-MM-DD"),
                  to: v[1]!.add(1, "day").format("YYYY-MM-DD"),
                }));
            }}
          />
          {(
            [
              "includeCompleted",
              "includeSkipped",
              "includeRestDays",
              "includeReminders",
            ] as const
          ).map((key, i) => (
            <Checkbox
              key={key}
              checked={options[key]}
              onChange={(e) =>
                setOptions((o) => ({ ...o, [key]: e.target.checked }))
              }
            >
              {
                [
                  "Completed workouts",
                  "Skipped workouts",
                  "Rest days",
                  "Reminders",
                ][i]
              }
            </Checkbox>
          ))}
          <Button
            type="primary"
            loading={q.isLoading}
            disabled={dayjs(options.to).diff(dayjs(options.from), "day") > 366}
            onClick={async () => {
              try {
                await download(options).unwrap();
                message.success("Calendar exported");
              } catch {
                message.error("Export failed");
              }
            }}
          >
            Download calendar
          </Button>
        </Space>
      </Drawer>
    </>
  );
}
