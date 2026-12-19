import { useState } from "react";
import { Empty, Typography } from "antd";

import { RoutineExerciseCard } from "./RoutineExerciseCard";
import { ExerciseDetailsModal } from "./ExerciseDetailsModal";

import type { WorkoutExercise } from "../../types/workout.types";

interface RoutineExerciseListProps {
  exercises: WorkoutExercise[];
}

export const RoutineExerciseList = ({
  exercises,
}: RoutineExerciseListProps) => {
  const [selectedExerciseId, setSelectedExerciseId] = useState<string | null>(
    null,
  );

  return (
    <section className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-3">
        <Typography.Title level={4} className="!mb-0">
          Exercises
        </Typography.Title>

        <Typography.Text type="secondary">
          {exercises.length} {exercises.length === 1 ? "exercise" : "exercises"}
        </Typography.Text>
      </div>

      {exercises.length === 0 ? (
        <Empty description="No exercises in this routine" />
      ) : (
        exercises.map((exercise, index) => (
          <RoutineExerciseCard
            key={exercise.id}
            exercise={exercise}
            index={index}
            onViewExercise={setSelectedExerciseId}
          />
        ))
      )}

      <ExerciseDetailsModal
        exerciseId={selectedExerciseId}
        onClose={() => setSelectedExerciseId(null)}
      />
    </section>
  );
};
