import { ScheduleFields } from "../scheduling/ScheduleFields";
import type { PlannerSchedulingPayload } from "../../types/planner.types";
import { useState } from "react";

import { Alert, DatePicker, Input, Modal, Typography } from "antd";

import { CalendarDays, Copy, Dumbbell, Pencil } from "lucide-react";

import dayjs from "dayjs";

import type {
  PlannerTaskAction,
  PlannerTaskActionState,
} from "../../types/planner.types";

import type { WorkoutPlannerController } from "../../hooks/useWorkoutPlanner";

import { PLANNER_DATE_FORMAT } from "../../constants/planner.constants";

interface PlannerTaskActionModalProps {
  state: PlannerTaskActionState;

  controller: WorkoutPlannerController;

  onClose: () => void;
}

const ACTION_CONFIG = {
  edit: {
    title: "Edit workout",
    button: "Save changes",
    icon: Pencil,
  },

  move: {
    title: "Move workout",
    button: "Move workout",
    icon: CalendarDays,
  },

  duplicate: {
    title: "Duplicate workout",
    button: "Duplicate workout",
    icon: Copy,
  },
} satisfies Record<
  PlannerTaskAction,
  {
    title: string;
    button: string;
    icon: typeof Pencil;
  }
>;

export const PlannerTaskActionModal = ({
  state,
  controller,
  onClose,
}: PlannerTaskActionModalProps) => {
  const { action, task } = state;

  const config = ACTION_CONFIG[action];

  const ActionIcon = config.icon;

  const [schedule, setSchedule] = useState<PlannerSchedulingPayload>({
    scheduledTime: task.scheduledTime,
    estimatedDurationMinutes: task.estimatedDurationMinutes,
    reminderMinutes: task.reminderMinutes,
  });
  const [description, setDescription] = useState(task.description ?? "");

  const [date, setDate] = useState(
    action === "duplicate"
      ? dayjs(task.scheduledDate).add(1, "day")
      : dayjs(task.scheduledDate),
  );

  const formattedDate = date.format(PLANNER_DATE_FORMAT);

  const isUnchanged =
    action === "edit"
      ? false
      : action === "move" && formattedDate === task.scheduledDate;

  const handleSubmit = async () => {
    let success = false;

    switch (action) {
      case "edit":
        success = await controller.updateTaskDetails(task.id, {
          description: description.trim() || null,
          ...(task.type === "WORKOUT" ? schedule : {}),
        });

        break;

      case "move":
        success = await controller.movePlannerTask(task, formattedDate);

        break;

      case "duplicate":
        success = await controller.duplicatePlannerTask(task, formattedDate);

        break;
    }

    if (success) {
      onClose();
    }
  };

  return (
    <Modal
      open
      centered
      width={460}
      title={
        <div className="flex items-center gap-2">
          <ActionIcon size={19} />

          {config.title}
        </div>
      }
      okText={config.button}
      cancelText="Cancel"
      confirmLoading={controller.isMutating}
      closable={!controller.isMutating}
      keyboard={!controller.isMutating}
      maskClosable={false}
      cancelButtonProps={{
        disabled: controller.isMutating,
      }}
      okButtonProps={{
        disabled: controller.isBusy || isUnchanged || !date.isValid(),
      }}
      onCancel={onClose}
      onOk={handleSubmit}
    >
      <div className="space-y-5 py-3">
        <div className="flex items-center gap-3">
          <Dumbbell size={22} />

          <div className="min-w-0">
            <Typography.Text strong className="block">
              {task.routine?.name ?? task.title}
            </Typography.Text>

            <Typography.Text type="secondary" className="!text-xs">
              {dayjs(task.scheduledDate).format("dddd, MMMM D, YYYY")}
            </Typography.Text>
          </div>
        </div>

        {action === "edit" ? (
          <div className="space-y-2">
            <Typography.Text strong>Description</Typography.Text>

            {task.type === "WORKOUT" && (
              <ScheduleFields
                value={schedule}
                onChange={setSchedule}
                disabled={controller.isBusy}
              />
            )}
            <Input.TextArea
              value={description}
              maxLength={2000}
              showCount
              autoSize={{
                minRows: 4,
                maxRows: 8,
              }}
              disabled={controller.isBusy}
              placeholder="Add workout notes..."
              aria-label="Workout description"
              onChange={(event) => setDescription(event.target.value)}
            />
          </div>
        ) : (
          <div className="space-y-2">
            <Typography.Text strong>Target date</Typography.Text>

            <DatePicker
              value={date}
              allowClear={false}
              format="dddd, MMMM D, YYYY"
              className="w-full"
              disabled={controller.isBusy}
              aria-label="Target workout date"
              onChange={(value) => {
                if (value) {
                  setDate(value);
                }
              }}
            />
          </div>
        )}

        {action === "move" && task.isRecurring && (
          <Alert
            type="info"
            showIcon
            title="Recurring workout"
            description="Only this occurrence will be moved. Other scheduled workouts will remain unchanged."
          />
        )}

        {action === "duplicate" && (
          <Alert
            type="info"
            showIcon
            title="Independent workout"
            description="A new scheduled workout will be created without copying the original workout history or recurrence."
          />
        )}
      </div>
    </Modal>
  );
};
