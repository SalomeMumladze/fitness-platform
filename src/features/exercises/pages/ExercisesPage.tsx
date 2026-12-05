import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { ExerciseHeader } from "../components/ExerciseHeader";
import { ExerciseFilters } from "../components/ExerciseFilters";
import { ExerciseGrid } from "../components/ExerciseGrid";
import { useExerciseFilters } from "../hooks/useExerciseFilters";
import { MOCK_EXERCISES } from "../exercises.mocks";
import { ExerciseCategories } from "../components/ExerciseCategories";
import { ExerciseEquipment } from "../components/ExerciseEquipment";

export const ExercisesPage = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [exercises, setExercises] = useState(MOCK_EXERCISES);
  const [equipment, setEquipment] = useState("ALL");

  const { filters, filteredExercises, updateFilters, resetFilters } =
    useExerciseFilters(exercises);

  const handleFavorite = (id: string) => {
    setExercises((prev) =>
      prev.map((exercise) =>
        exercise.id === id
          ? { ...exercise, isFavorite: !exercise.isFavorite }
          : exercise,
      ),
    );
  };

  const usedCount = exercises.filter(
    (exercise) => exercise.usageCount > 0,
  ).length;

  return (
    <div className="flex flex-col gap-6">
      <ExerciseHeader total={exercises.length} used={usedCount} />
      <div className="flex flex-col gap-4">
        <ExerciseFilters
          filters={filters}
          onChange={updateFilters}
          onReset={resetFilters}
        />
      </div>
      <ExerciseCategories
        language="EN"
        selectedCategory={selectedCategory}
        onChange={setSelectedCategory}
      />
      <ExerciseEquipment
        language="EN"
        value={equipment}
        onChange={setSelectedCategory}
      />
      <p className="text-sm text-slate-500">
        Showing {filteredExercises.length} of {exercises.length} exercises
      </p>
      <ExerciseGrid
        exercises={filteredExercises}
        onExerciseClick={(id) => navigate(`/exercises/${id}`)}
        onFavorite={handleFavorite}
      />
    </div>
  );
};
