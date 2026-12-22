import { useState } from "react";
import {
  App,
  Button,
  Checkbox,
  DatePicker,
  Drawer,
  InputNumber,
  Select,
  Space,
  Typography,
} from "antd";
import dayjs from "dayjs";
import type {
  PlannerRoutineItem,
  PlannerWeekday,
  PlannerSchedulingPayload,
} from "../../types/planner.types";
import type {
  PlannerBulkPayload,
  PlannerSettings,
} from "../../types/planner-advanced.types";
import type { WorkoutPlannerController } from "../../hooks/useWorkoutPlanner";
import { usePlannerSelection } from "../../hooks/usePlannerSelection";
import {
  useGetPlannerRecurrencesQuery,
  useCreatePlannerRecurrenceMutation,
  useUpdatePlannerRecurrenceMutation,
} from "../../api/plannerRecurrence.api";
import { ScheduleFields } from "./ScheduleFields";
import {
  canMovePlannerTask,
  canDuplicatePlannerTask,
  canSkipPlannerTask,
  canRestorePlannerTask,
  canRemovePlannerTask,
} from "../../utils/planner-permissions.utils";

export function PlannerManagement({
  controller,
  date,
  routines,
  settings,
  disabled,
}: {
  controller: WorkoutPlannerController;
  date: string;
  routines: PlannerRoutineItem[];
  settings?: PlannerSettings;
  disabled: boolean;
}) {
  const { message, modal } = App.useApp();
  const [panel, setPanel] = useState<"copy" | "bulk" | "recurring" | null>(
    null,
  );
  const [target, setTarget] = useState(dayjs(date).add(1, "week"));
  const [includeSkipped, setIncludeSkipped] = useState(false);
  const [action, setAction] = useState<PlannerBulkPayload["action"]>("MOVE");
  const eligible = controller.tasks.filter((task) =>
    ({
      MOVE: canMovePlannerTask,
      DUPLICATE: canDuplicatePlannerTask,
      SKIP: canSkipPlannerTask,
      RESTORE: canRestorePlannerTask,
      DELETE: canRemovePlannerTask,
    })[action](task),
  );
  const selection = usePlannerSelection(eligible, `${date}:${action}`);
  const [routineId, setRoutineId] = useState<string>();
  const [weekdays, setWeekdays] = useState<PlannerWeekday[]>([1]);
  const [interval, setInterval] = useState(1);
  const [start, setStart] = useState(dayjs(date));
  const [end, setEnd] = useState<dayjs.Dayjs | null>(null);
  const [schedule, setSchedule] = useState<PlannerSchedulingPayload>({});
  const recurrence = useGetPlannerRecurrencesQuery(undefined, {
    skip: panel !== "recurring",
  });
  const [create, { isLoading: creating }] =
    useCreatePlannerRecurrenceMutation();
  const [update, { isLoading: updating }] =
    useUpdatePlannerRecurrenceMutation();
  const busy = disabled || creating || updating;
  const fmt = (d: dayjs.Dayjs) => d.format("YYYY-MM-DD");
  const scheduling = {
    timezone: settings?.timezone ?? "UTC",
    estimatedDurationMinutes: settings?.defaultWorkoutDuration ?? 60,
    reminderMinutes: settings?.defaultReminderMinutes ?? [30],
    ...schedule,
  };
  const runBulk = async () => {
    if (
      await controller.executeBulk({
        action,
        taskIds: selection.selectedIds,
        ...(["MOVE", "DUPLICATE"].includes(action)
          ? { targetDate: fmt(target) }
          : {}),
      })
    ) {
      selection.clear();
      setPanel(null);
    }
  };
  return (
    <>
      <Space wrap>
        <Button
          disabled={disabled}
          onClick={() => {
            setTarget(dayjs(date).add(1, "week"));
            setPanel("copy");
          }}
        >
          Copy week
        </Button>
        <Button disabled={disabled} onClick={() => setPanel("bulk")}>
          Bulk actions
        </Button>
        <Button
          disabled={disabled}
          onClick={() => {
            setStart(dayjs(date));
            setPanel("recurring");
          }}
        >
          Recurring workouts
        </Button>
      </Space>
      <Drawer
        title={
          panel === "copy"
            ? "Copy week"
            : panel === "bulk"
              ? "Bulk actions"
              : "Recurring workouts"
        }
        open={panel !== null}
        onClose={() => {
          if (!busy) setPanel(null);
        }}
        closable={!busy}
        keyboard={!busy}
        maskClosable={!busy}
        size="large"
      >
        {panel === "copy" && (
          <div className="space-y-4">
            <Typography.Text>
              Source week: {fmt(dayjs(date).startOf("isoWeek"))}
            </Typography.Text>
            <div>
              <Typography.Text strong>Target week</Typography.Text>
              <DatePicker
                className="!w-full"
                value={target}
                allowClear={false}
                onChange={(v) => {
                  if (v) setTarget(v);
                }}
              />
            </div>
            <Checkbox
              checked={includeSkipped}
              onChange={(e) => setIncludeSkipped(e.target.checked)}
            >
              Include skipped workouts
            </Checkbox>
            <Button
              block
              type="primary"
              loading={controller.isMutating}
              disabled={busy}
              onClick={() =>
                void (async () => {
                  if (
                    await controller.copyWeek({
                      sourceWeekStart: fmt(dayjs(date).startOf("isoWeek")),
                      targetWeekStart: fmt(target.startOf("isoWeek")),
                      includeSkipped,
                    })
                  )
                    setPanel(null);
                })()
              }
            >
              Copy week
            </Button>
          </div>
        )}
        {panel === "bulk" && (
          <div className="space-y-3">
            <Select<PlannerBulkPayload["action"]>
              className="!w-full"
              value={action}
              onChange={setAction}
              options={["MOVE", "DUPLICATE", "SKIP", "RESTORE", "DELETE"].map(
                (v) => ({ value: v, label: v }),
              )}
            />
            {["MOVE", "DUPLICATE"].includes(action) && (
              <DatePicker
                className="!w-full"
                value={target}
                allowClear={false}
                onChange={(v) => {
                  if (v) setTarget(v);
                }}
              />
            )}
            <Space>
              <Button onClick={selection.selectAll}>Select up to 100</Button>
              <Button onClick={selection.clear}>Clear</Button>
            </Space>
            <Typography.Text>
              {selection.selectedIds.length} selected
            </Typography.Text>
            {eligible.map((task) => (
              <div key={task.id}>
                <Checkbox
                  checked={selection.isSelected(task.id)}
                  onChange={() => selection.toggle(task.id)}
                >
                  {task.scheduledDate} · {task.title}
                </Checkbox>
              </div>
            ))}
            <Button
              block
              type="primary"
              danger={action === "DELETE"}
              disabled={busy || !selection.selectedIds.length}
              onClick={() => {
                modal.confirm({
                  title: `${action} ${selection.selectedIds.length} tasks?`,
                  onOk: runBulk,
                });
              }}
            >
              Apply action
            </Button>
          </div>
        )}
        {panel === "recurring" && (
          <div className="space-y-4">
            <Typography.Title level={5}>Create recurrence</Typography.Title>
            <Select
              className="!w-full"
              placeholder="Choose routine"
              showSearch
              optionFilterProp="label"
              value={routineId}
              onChange={setRoutineId}
              options={routines.map((r) => ({ value: r.id, label: r.name }))}
            />
            <Checkbox.Group
              value={weekdays}
              onChange={(v) => setWeekdays(v as PlannerWeekday[])}
              options={["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(
                (label, i) => ({ label, value: i + 1 }),
              )}
            />
            <div>
              Repeat every{" "}
              <InputNumber
                min={1}
                max={12}
                precision={0}
                value={interval}
                onChange={(v) => setInterval(v ?? 1)}
              />{" "}
              weeks
            </div>
            <div>
              Start date
              <DatePicker
                className="!w-full"
                value={start}
                allowClear={false}
                onChange={(v) => {
                  if (v) setStart(v);
                }}
              />
            </div>
            <div>
              End date (optional)
              <DatePicker className="!w-full" value={end} onChange={setEnd} />
            </div>
            <ScheduleFields
              value={scheduling}
              onChange={setSchedule}
              disabled={busy}
            />
            <Button
              block
              type="primary"
              loading={creating}
              disabled={
                busy ||
                !routineId ||
                !weekdays.length ||
                Boolean(end?.isBefore(start, "day"))
              }
              onClick={() =>
                void (async () => {
                  if (!routineId) return;
                  try {
                    await create({
                      routineId,
                      weekdays,
                      interval,
                      startDate: fmt(start),
                      endDate: end ? fmt(end) : null,
                      ...scheduling,
                    }).unwrap();
                    message.success("Recurrence created");
                    setRoutineId(undefined);
                  } catch {
                    message.error("Failed to create recurrence");
                  }
                })()
              }
            >
              Create recurrence
            </Button>
            <Typography.Title level={5}>Existing recurrences</Typography.Title>
            {recurrence.isError && (
              <Button onClick={() => recurrence.refetch()}>
                Retry loading
              </Button>
            )}
            {recurrence.isLoading && (
              <Typography.Text>Loading...</Typography.Text>
            )}
            {recurrence.data?.items.map((r) => (
              <div key={r.id} className="rounded-lg border border-gray-200 p-3">
                <Typography.Text strong>{r.title}</Typography.Text>
                <div>
                  {r.startDate} · Every {r.interval} week(s) ·{" "}
                  {r.isActive ? "Active" : "Paused"}
                </div>
                <Button
                  disabled={busy}
                  onClick={() =>
                    void (async () => {
                      try {
                        await update({
                          id: r.id,
                          data: { isActive: !r.isActive },
                        }).unwrap();
                        message.success("Recurrence updated");
                      } catch {
                        message.error("Failed to update recurrence");
                      }
                    })()
                  }
                >
                  {r.isActive ? "Pause" : "Resume"}
                </Button>
              </div>
            ))}
          </div>
        )}
      </Drawer>
    </>
  );
}
