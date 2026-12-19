import { Button, Typography } from "antd";
import { ArrowLeft, Pencil } from "lucide-react";

import { RoutineActions } from "../routines/RoutineActions";

import type { WorkoutRoutine } from "@/features/workouts/types/routine.types";

interface RoutineDetailsHeaderProps {
  routine: WorkoutRoutine;
  onBack: () => void;
  onEdit: () => void;
  onDeleted: () => void;
}

export const RoutineDetailsHeader = ({
  routine,
  onBack,
  onEdit,
  onDeleted,
}: RoutineDetailsHeaderProps) => {
  return (
    <header className="flex flex-col gap-4">
      <div>
        <Button
          type="text"
          icon={<ArrowLeft size={18} />}
          onClick={onBack}
          className="!-ml-2"
        >
          My Routines
        </Button>
      </div>

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <Typography.Title level={2} className="!mb-1 break-words">
            {routine.name}
          </Typography.Title>

          <Typography.Text type="secondary">
            View your planned exercises and workout targets.
          </Typography.Text>
        </div>

        <div className="flex items-center gap-2">
          <Button type="primary" icon={<Pencil size={16} />} onClick={onEdit}>
            Edit routine
          </Button>

          <RoutineActions routine={routine} onDeleted={onDeleted} />
        </div>
      </div>

      {routine.description && (
        <Typography.Paragraph className="!mb-0 whitespace-pre-wrap">
          {routine.description}
        </Typography.Paragraph>
      )}
    </header>
  );
};
