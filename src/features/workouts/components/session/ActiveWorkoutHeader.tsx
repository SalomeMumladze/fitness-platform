import { Button, Input } from "antd";
import { Check, ArrowLeft } from "lucide-react";

import { WorkoutAutosaveIndicator } from "./WorkoutAutosaveIndicator";

import type { WorkoutAutosaveStatus } from "@/features/exercises/hooks/useWorkoutAutosave";

interface ActiveWorkoutHeaderProps {
  name: string;
  status: WorkoutAutosaveStatus;

  canFinish: boolean;
  isSubmitting: boolean;
  isFinishing: boolean;

  onNameChange: (name: string) => void;
  onRetry: () => void;
  onBack: () => void;
  onFinish: () => void;
}

export const ActiveWorkoutHeader = ({
  name,
  status,
  canFinish,
  isSubmitting,
  isFinishing,
  onNameChange,
  onRetry,
  onBack,
  onFinish,
}: ActiveWorkoutHeaderProps) => (
  <header className="flex flex-wrap items-center justify-between gap-4">
    <div className="flex min-w-0 flex-1 items-center gap-3">
      <Button
        type="text"
        icon={<ArrowLeft size={20} />}
        disabled={isSubmitting}
        onClick={onBack}
        aria-label="Go back"
      />

      <div className="min-w-0 flex-1 space-y-1">
        <Input
          value={name}
          variant="borderless"
          maxLength={100}
          placeholder="Workout name"
          disabled={isSubmitting}
          onChange={(event) => onNameChange(event.target.value)}
          className="!px-0 !text-2xl !font-semibold"
          aria-label="Workout name"
        />

        <WorkoutAutosaveIndicator status={status} onRetry={onRetry} />
      </div>
    </div>

    <Button
      type="primary"
      color="green"
      variant="solid"
      size="large"
      icon={<Check size={18} />}
      loading={isFinishing}
      disabled={!canFinish || isSubmitting || status === "conflict"}
      onClick={onFinish}
    >
      Finish workout
    </Button>
  </header>
);
