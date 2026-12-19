import { Button, Card, Tag, Typography, theme } from "antd";

import {
  ArrowRight,
  Dumbbell,
  Layers,
  Weight,
  ClipboardList,
} from "lucide-react";

import { RoutineActions } from "./RoutineActions";

import { calculateWorkoutVolume } from "../../utils/calculateWorkoutVolume";

import type { WorkoutRoutine } from "../../types/routine.types";

interface RoutineCardProps {
  routine: WorkoutRoutine;
  onOpen: (id: string) => void;
}

export function RoutineCard({ routine, onOpen }: RoutineCardProps) {
  const { token } = theme.useToken();

  const volume = calculateWorkoutVolume(routine.exercises);

  const visibleExercises = routine.exercises.slice(0, 4);

  const remainingExercises = routine.exercises.length - visibleExercises.length;

  const hasUnavailableExercises = routine.exercises.some(
    ({ exercise }) => !exercise.isAvailable,
  );

  return (
    <Card
      hoverable
      className="h-full"
      styles={{
        body: {
          display: "flex",
          flexDirection: "column",
          height: "100%",
          padding: 20,
          gap: 16,
        },
      }}
    >
      <div className="flex items-start justify-between">
        <div
          className="flex size-12 items-center justify-center rounded-xl"
          style={{
            background: token.colorPrimaryBg,
            color: token.colorPrimary,
          }}
        >
          <ClipboardList size={24} />
        </div>

        <RoutineActions routine={routine} />
      </div>

      <div className="min-w-0">
        <Typography.Title level={4} ellipsis className="!mb-1">
          {routine.name}
        </Typography.Title>

        <Typography.Paragraph
          type="secondary"
          ellipsis={{ rows: 2 }}
          className="!mb-0 min-h-10"
        >
          {routine.description || "No description"}
        </Typography.Paragraph>
      </div>

      {hasUnavailableExercises && (
        <div>
          <Tag color="warning">Unavailable exercises</Tag>
        </div>
      )}

      <div
        className="grid grid-cols-3 gap-2 rounded-xl p-3"
        style={{ background: token.colorFillQuaternary }}
      >
        <div className="flex flex-col gap-1">
          <Dumbbell size={16} color={token.colorTextSecondary} />

          <Typography.Text strong>{routine.exerciseCount}</Typography.Text>

          <Typography.Text type="secondary" className="text-xs">
            Exercises
          </Typography.Text>
        </div>

        <div className="flex flex-col gap-1">
          <Layers size={16} color={token.colorTextSecondary} />

          <Typography.Text strong>{routine.setCount}</Typography.Text>

          <Typography.Text type="secondary" className="text-xs">
            Sets
          </Typography.Text>
        </div>

        <div className="flex min-w-0 flex-col gap-1">
          <Weight size={16} color={token.colorTextSecondary} />

          <Typography.Text strong ellipsis>
            {volume.toLocaleString(undefined, {
              maximumFractionDigits: 2,
            })}{" "}
            kg
          </Typography.Text>

          <Typography.Text type="secondary" className="text-xs">
            Volume
          </Typography.Text>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {visibleExercises.map(({ id, exercise }) => (
          <Tag key={id} className="!m-0">
            {exercise.name}
          </Tag>
        ))}

        {remainingExercises > 0 && (
          <Tag className="!m-0">+{remainingExercises} more</Tag>
        )}
      </div>

      <Button
        block
        className="mt-auto"
        icon={<ArrowRight size={16} />}
        iconPlacement="end"
        onClick={() => onOpen(routine.id)}
      >
        View routine
      </Button>
    </Card>
  );
}
