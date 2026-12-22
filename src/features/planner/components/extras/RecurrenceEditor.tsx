import { useState } from "react";
import {
  App,
  Button,
  Card,
  Checkbox,
  DatePicker,
  Drawer,
  Input,
  InputNumber,
  Space,
  Skeleton,
  Alert,
  Empty,
} from "antd";
import dayjs from "dayjs";
import {
  useGetPlannerRecurrencesQuery,
  useUpdatePlannerRecurrenceMutation,
} from "../../api/plannerRecurrence.api";
import type {
  PlannerRecurrence,
  UpdatePlannerRecurrencePayload,
} from "../../types/planner-recurrence.types";
import type { PlannerWeekday } from "../../types/planner.types";
import { ScheduleFields } from "../scheduling/ScheduleFields";
function Editor({
  item,
  onClose,
}: {
  item: PlannerRecurrence;
  onClose: () => void;
}) {
  const [data, setData] = useState<UpdatePlannerRecurrencePayload>({
    description: item.description,
    weekdays: item.weekdays,
    interval: item.interval,
    endDate: item.endDate,
    scheduledTime: item.scheduledTime,
    timezone: item.timezone ?? undefined,
    estimatedDurationMinutes: item.estimatedDurationMinutes,
    reminderMinutes: item.reminderMinutes,
  });
  const [update, q] = useUpdatePlannerRecurrenceMutation();
  const { message } = App.useApp();
  return (
    <Drawer
      title={`Edit ${item.title}`}
      open
      onClose={onClose}
      closable={!q.isLoading}
      keyboard={!q.isLoading}
      maskClosable={!q.isLoading}
    >
      <Space direction="vertical" className="!w-full">
        <Checkbox.Group
          options={["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(
            (label, i) => ({ label, value: i + 1 }),
          )}
          value={data.weekdays}
          onChange={(v) =>
            setData((d) => ({ ...d, weekdays: v as PlannerWeekday[] }))
          }
        />
        <div>
          Repeat every{" "}
          <InputNumber
            min={1}
            max={12}
            precision={0}
            value={data.interval}
            onChange={(v) => setData((d) => ({ ...d, interval: v ?? 1 }))}
          />{" "}
          weeks
        </div>
        <div>
          End date{" "}
          <DatePicker
            value={data.endDate ? dayjs(data.endDate) : null}
            disabledDate={(d) => d.isBefore(dayjs(item.startDate), "day")}
            onChange={(v) =>
              setData((d) => ({
                ...d,
                endDate: v?.format("YYYY-MM-DD") ?? null,
              }))
            }
          />
        </div>
        <Input.TextArea
          maxLength={2000}
          value={data.description ?? ""}
          onChange={(e) =>
            setData((d) => ({ ...d, description: e.target.value }))
          }
        />
        <ScheduleFields
          value={data}
          onChange={(v) => setData((d) => ({ ...d, ...v }))}
          disabled={q.isLoading}
        />
        <Button
          type="primary"
          loading={q.isLoading}
          disabled={!data.weekdays?.length}
          onClick={async () => {
            try {
              await update({ id: item.id, data }).unwrap();
              message.success("Recurrence updated");
              onClose();
            } catch {
              message.error("Could not update recurrence");
            }
          }}
        >
          Save changes
        </Button>
      </Space>
    </Drawer>
  );
}
export function RecurrenceEditor() {
  const q = useGetPlannerRecurrencesQuery();
  const [selected, setSelected] = useState<PlannerRecurrence | null>(null);
  return (
    <Card title="Recurring workouts">
      {q.isError ? (
        <Alert
          type="error"
          title="Could not load recurrences"
          action={<Button onClick={() => q.refetch()}>Retry</Button>}
        />
      ) : !q.data ? (
        <Skeleton active />
      ) : !q.data.items.length ? (
        <Empty description="Create a recurrence from Calendar" />
      ) : (
        q.data.items.map((r) => (
          <div
            key={r.id}
            className="flex justify-between items-center gap-2 py-3"
          >
            <div>
              {r.title}
              <div>
                {r.isActive ? "Active" : "Paused"} · Every {r.interval} week(s)
              </div>
            </div>
            <Button onClick={() => setSelected(r)}>Edit</Button>
          </div>
        ))
      )}
      {selected && (
        <Editor
          key={selected.id}
          item={selected}
          onClose={() => setSelected(null)}
        />
      )}
    </Card>
  );
}
