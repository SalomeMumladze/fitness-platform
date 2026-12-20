import { Button, Tooltip } from "antd";
import { Play } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

import { PATHS } from "@/router/path";

import { useActiveWorkout } from "../../hooks/useActiveWorkout";

export const ResumeWorkoutButton = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const { session, hasActiveWorkout } = useActiveWorkout();

  if (!session || !hasActiveWorkout || pathname === PATHS.APP.WORKOUT_ACTIVE) {
    return null;
  }

  return (
    <Tooltip title={`Continue ${session.name}`}>
      <Button
        color="green"
        variant="filled"
        icon={<Play size={16} />}
        onClick={() => navigate(PATHS.APP.WORKOUT_ACTIVE)}
        aria-label={`Continue ${session.name}`}
        className="shrink-0"
      >
        <span className="hidden sm:inline">Resume workout</span>
      </Button>
    </Tooltip>
  );
};
