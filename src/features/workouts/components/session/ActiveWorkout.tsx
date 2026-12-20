import { useState } from "react";
import { App, Alert, Button, Input } from "antd";
import { Plus, XCircle } from "lucide-react";

import { useBlocker } from "react-router-dom";

import { useWorkoutController } from "@/features/workouts/hooks/useWorkoutController";

import { ExercisePicker } from "../picker/ExercisePicker";

import { ActiveWorkoutHeader } from "./ActiveWorkoutHeader";
import { ActiveWorkoutSummary } from "./ActiveWorkoutSummary";
import { SessionExerciseList } from "./SessionExerciseList";
import { RestTimerPanel } from "./RestTimerPanel";
import { FinishWorkoutModal } from "./FinishWorkoutModal";

import type { WorkoutSession } from "../../types/session.types";
import type { ExerciseListItem } from "@/features/exercises/types/exercise.types";

import { MAX_SESSION_EXERCISES } from "../../constants/session.constants";

interface ActiveWorkoutProps {
  session: WorkoutSession;
  onBack: () => void;
  onFinished: (session: WorkoutSession) => void;
  onCancelled: () => void;
}

export const ActiveWorkout = ({
  session,
  onBack,
  onFinished,
  onCancelled,
}: ActiveWorkoutProps) => {
  const { message, modal } = App.useApp();

  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const [isFinishOpen, setIsFinishOpen] = useState(false);
  const [isLeaving, setIsLeaving] = useState(false);

  const controller = useWorkoutController(session);

  const {
    session: current,
    summary,
    timer,
    autosave,
    restTimer,
    isSubmitting,
  } = controller;

  const disabled = isSubmitting || isLeaving;

  const blocker = useBlocker(
    !isLeaving && (autosave.hasUnsavedChanges || isSubmitting),
  );

  const handleAddExercises = (exercises: ExerciseListItem[]) => {
    controller.addExercises(exercises);
    setIsPickerOpen(false);
  };

  const handleFinish = async () => {
    try {
      const result = await controller.finish();

      if (!result) return;

      setIsLeaving(true);
      setIsFinishOpen(false);

      message.success("Workout completed successfully");

      onFinished(result);
    } catch {
      message.error("Unable to finish workout. Please try again.");
    }
  };

  const handleCancel = () => {
    modal.confirm({
      title: "Cancel workout?",
      content:
        "This workout will not be included in your workout history or statistics.",
      okText: "Cancel workout",
      cancelText: "Keep training",
      okButtonProps: { danger: true },

      onOk: async () => {
        try {
          const result = await controller.cancel();

          if (!result) return;

          setIsLeaving(true);

          message.success("Workout cancelled");

          onCancelled();
        } catch (error) {
          message.error("Unable to cancel workout");
          throw error;
        }
      },
    });
  };

  const handleBack = async () => {
    setIsLeaving(true);

    try {
      await autosave.flush();
      onBack();
    } catch {
      setIsLeaving(false);
      message.error("Unable to save workout changes");
    }
  };

  const restExercise = current.exercises.find(
    ({ id }) => id === restTimer.exerciseId,
  );

  return (
    <div
      className={`mx-auto max-w-5xl space-y-6 grid gap-4 ${
        restTimer.exerciseId ? "pb-72" : "pb-8"
      }`}
    >
      <ActiveWorkoutHeader
        name={current.name}
        status={autosave.status}
        canFinish={controller.canFinish}
        isSubmitting={disabled}
        isFinishing={controller.isFinishing}
        onNameChange={controller.setName}
        onRetry={() => {
          void autosave.retry().catch(() => {
            message.error("Unable to save changes");
          });
        }}
        onBack={handleBack}
        onFinish={() => setIsFinishOpen(true)}
      />

      {autosave.hasConflict && (
        <Alert
          type="warning"
          showIcon
          title="Workout version conflict"
          description="This workout was changed elsewhere. Your local changes have not been saved. Review them before reloading."
        />
      )}

      <ActiveWorkoutSummary
        duration={timer.formattedDuration}
        summary={summary}
      />

      <Input.TextArea
        value={current.notes ?? ""}
        placeholder="Workout notes..."
        maxLength={2000}
        autoSize={{ minRows: 2, maxRows: 5 }}
        disabled={disabled}
        onChange={(event) => controller.setNotes(event.target.value)}
      />

      <SessionExerciseList controller={controller} disabled={disabled} />

      <Button
        block
        type="dashed"
        size="large"
        icon={<Plus size={18} />}
        disabled={disabled || !controller.canAddExercise}
        onClick={() => setIsPickerOpen(true)}
      >
        Add exercise
      </Button>

      <div className="flex justify-center">
        <Button
          danger
          type="text"
          icon={<XCircle size={16} />}
          disabled={disabled}
          onClick={handleCancel}
        >
          Cancel workout
        </Button>
      </div>

      <RestTimerPanel
        timer={restTimer}
        exerciseName={restExercise?.exerciseName}
        disabled={disabled}
      />

      {isPickerOpen && (
        <ExercisePicker
          open={isPickerOpen}
          maxSelection={MAX_SESSION_EXERCISES - current.exercises.length}
          onClose={() => setIsPickerOpen(false)}
          onSelect={handleAddExercises}
        />
      )}

      <FinishWorkoutModal
        open={isFinishOpen}
        name={current.name}
        duration={timer.formattedDuration}
        summary={summary}
        loading={isSubmitting}
        onClose={() => setIsFinishOpen(false)}
        onConfirm={handleFinish}
      />

      {blocker.state === "blocked" && (
        <Alert
          type="warning"
          showIcon
          title="You have unsaved changes"
          action={
            <div className="flex gap-2">
              <Button size="small" onClick={() => blocker.reset()}>
                Stay
              </Button>

              <Button
                size="small"
                type="primary"
                disabled={isSubmitting}
                onClick={async () => {
                  try {
                    await autosave.flush();
                    blocker.proceed();
                  } catch {
                    message.error("Unable to save changes");
                  }
                }}
              >
                Save & leave
              </Button>
            </div>
          }
        />
      )}
    </div>
  );
};
