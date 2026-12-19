import { useState } from "react";
import { Alert, App, Button, Card, Empty, Input, Typography } from "antd";

import { Plus, Dumbbell } from "lucide-react";

import { WorkoutBuilderHeader } from "./WorkoutBuilderHeader";
import { WorkoutExerciseList } from "./WorkoutExerciseList";
import { WorkoutSummary } from "./WorkoutSummary";
import { ExercisePicker } from "../picker/ExercisePicker";

import { useWorkoutBuilder } from "@/features/workouts/hooks/useWorkoutBuilder";

import { MAX_ROUTINE_EXERCISES } from "@/features/workouts/constants/workout.constants";

import type {
  CreateRoutinePayload,
  RoutineFormValues,
} from "@/features/workouts/types/routine.types";

interface WorkoutBuilderProps {
  initialValues?: RoutineFormValues;
  isEditing?: boolean;
  isSaving?: boolean;
  onSave: (payload: CreateRoutinePayload) => Promise<void>;
  onCancel: () => void;
}

export function WorkoutBuilder({
  initialValues,
  isEditing = false,
  isSaving = false,
  onSave,
  onCancel,
}: WorkoutBuilderProps) {
  const { modal } = App.useApp();

  const builder = useWorkoutBuilder(initialValues);

  const [pickerOpen, setPickerOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const { values, summary, validationError } = builder;

  const remaining = MAX_ROUTINE_EXERCISES - values.exercises.length;

  const handleSave = async () => {
    setSubmitted(true);

    if (validationError || isSaving) return;

    await onSave(builder.getPayload());
  };

  const handleCancel = () => {
    if (!builder.isDirty) {
      onCancel();
      return;
    }

    modal.confirm({
      title: "Discard unsaved changes?",
      content: "Your changes will not be saved.",
      okText: "Discard",
      cancelText: "Keep editing",
      okButtonProps: { danger: true },
      onOk: onCancel,
    });
  };

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6">
      <WorkoutBuilderHeader
        isEditing={isEditing}
        isSaving={isSaving}
        onCancel={handleCancel}
        onSave={() => void handleSave()}
      />

      {submitted && validationError && (
        <Alert showIcon type="error" message={validationError} />
      )}

      <fieldset disabled={isSaving} className="m-0 min-w-0 border-0 p-0">
        <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_300px]">
          <div className="flex min-w-0 flex-col gap-5">
            <Card title="Routine information">
              <div className="flex flex-col gap-4">
                <label className="flex flex-col gap-2">
                  <Typography.Text strong>Routine name</Typography.Text>

                  <Input
                    size="large"
                    maxLength={100}
                    showCount
                    placeholder="e.g. Upper Body Workout"
                    value={values.name}
                    onChange={(event) => builder.setName(event.target.value)}
                  />
                </label>

                <label className="flex flex-col gap-2">
                  <Typography.Text strong>Description</Typography.Text>

                  <Input.TextArea
                    rows={3}
                    maxLength={2000}
                    placeholder="Describe your workout..."
                    value={values.description}
                    onChange={(event) =>
                      builder.setDescription(event.target.value)
                    }
                  />
                </label>
              </div>
            </Card>

            <div className="flex items-center justify-between gap-3">
              <Typography.Title level={4} className="!mb-0">
                Exercises ({summary.exerciseCount})
              </Typography.Title>

              <Button
                disabled={remaining <= 0 || isSaving}
                icon={<Plus size={16} />}
                onClick={() => setPickerOpen(true)}
              >
                Add exercises
              </Button>
            </div>

            {!values.exercises.length && (
              <Card>
                <Empty
                  image={
                    <Dumbbell
                      size={64}
                      strokeWidth={1}
                      className="mx-auto text-gray-400"
                    />
                  }
                  description="Add exercises to build your routine."
                >
                  <Button
                    type="primary"
                    icon={<Plus size={16} />}
                    onClick={() => setPickerOpen(true)}
                  >
                    Add your first exercise
                  </Button>
                </Empty>
              </Card>
            )}

            <WorkoutExerciseList builder={builder} disabled={isSaving} />

            {values.exercises.length > 0 && (
              <Button
                block
                type="dashed"
                size="large"
                disabled={remaining <= 0 || isSaving}
                icon={<Plus size={18} />}
                onClick={() => setPickerOpen(true)}
              >
                Add another exercise
              </Button>
            )}
          </div>

          <aside className="xl:sticky xl:top-6">
            <WorkoutSummary summary={summary} />
          </aside>
        </div>
      </fieldset>

      {pickerOpen && (
        <ExercisePicker
          open
          maxSelection={remaining}
          onClose={() => setPickerOpen(false)}
          onSelect={builder.addExercises}
        />
      )}
    </div>
  );
}
