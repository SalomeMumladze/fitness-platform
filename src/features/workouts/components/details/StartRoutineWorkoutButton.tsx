import { App, Button } from "antd";
import { Play } from "lucide-react";

import { useNavigate } from "react-router-dom";

import { PATHS } from "@/router/path";
import { useSessionMutations } from "../../hooks/useSessionMutations";

interface StartRoutineWorkoutButtonProps {
  routineId: string;
  disabled?: boolean;
  block?: boolean;
}

export const StartRoutineWorkoutButton = ({
  routineId,
  disabled,
  block,
}: StartRoutineWorkoutButtonProps) => {
  const navigate = useNavigate();
  const { modal, message } = App.useApp();

  const { start, isStarting } = useSessionMutations();

  const handleStart = async () => {
    try {
      await start({ routineId });

      navigate(PATHS.APP.WORKOUT_ACTIVE);
    } catch (error) {
      const isConflict =
        typeof error === "object" &&
        error !== null &&
        "status" in error &&
        error.status === 409;

      if (isConflict) {
        modal.confirm({
          title: "Workout already in progress",
          content:
            "You already have an active workout. Would you like to resume it?",
          okText: "Resume workout",
          cancelText: "Cancel",
          onOk: () => navigate(PATHS.APP.WORKOUT_ACTIVE),
        });

        return;
      }

      message.error("Unable to start workout");
    }
  };

  return (
    <Button
      type="primary"
      size="large"
      block={block}
      icon={<Play size={18} />}
      loading={isStarting}
      disabled={disabled}
      onClick={handleStart}
    >
      Start workout
    </Button>
  );
};
