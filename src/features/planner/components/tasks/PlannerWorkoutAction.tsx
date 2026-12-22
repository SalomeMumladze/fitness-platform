import { Button, Tooltip } from "antd";

import { Play, ArrowRight, RotateCcw, ClipboardList } from "lucide-react";

import type { PlannerTask } from "../../types/planner.types";

import type { PlannerWorkoutActionsController } from "../../hooks/usePlannerWorkoutActions";

import {
  canStartPlannerTask,
  canResumePlannerTask,
  canViewPlannerWorkout,
} from "../../utils/planner-permissions.utils";

interface PlannerWorkoutActionProps {
  task: PlannerTask;

  actions: PlannerWorkoutActionsController;

  disabled?: boolean;

  onRestore: (id: string) => void;
}

export const PlannerWorkoutAction = ({
  task,
  actions,
  disabled,
  onRestore,
}: PlannerWorkoutActionProps) => {
  const isStarting = actions.startingTaskId === task.id;

  const isDisabled = Boolean(disabled) || actions.isStarting;

  if (task.type === "REST_DAY") return null;

  switch (task.status) {
    case "PENDING": {
      const available = canStartPlannerTask(task);

      return (
        <Tooltip
          title={!available ? "Workout routine is unavailable" : undefined}
        >
          <span className="block">
            <Button
              block
              type="primary"
              size="small"
              icon={<Play size={14} />}
              loading={isStarting}
              disabled={isDisabled || !available}
              onClick={() => {
                void actions.startWorkout(task);
              }}
            >
              Start workout
            </Button>
          </span>
        </Tooltip>
      );
    }

    case "IN_PROGRESS":
      return (
        <Button
          block
          type="primary"
          size="small"
          icon={<ArrowRight size={14} />}
          disabled={isDisabled || !canResumePlannerTask(task)}
          onClick={() => actions.resumeWorkout(task)}
        >
          Resume workout
        </Button>
      );

    case "COMPLETED":
      return (
        <Button
          block
          size="small"
          icon={<ClipboardList size={14} />}
          disabled={isDisabled || !canViewPlannerWorkout(task)}
          onClick={() => actions.viewWorkout(task)}
        >
          View workout
        </Button>
      );

    case "SKIPPED":
      return (
        <Button
          block
          size="small"
          icon={<RotateCcw size={14} />}
          disabled={isDisabled}
          onClick={() => onRestore(task.id)}
        >
          Restore workout
        </Button>
      );
  }
};
