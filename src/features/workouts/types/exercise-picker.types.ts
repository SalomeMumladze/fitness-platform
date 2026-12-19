import type { ExerciseListItem } from "@/features/exercises/types/exercise.types";

export type ExerciseScope = "ALL" | "FAVORITES" | "CUSTOM";

export type SelectedExercises = Record<string, ExerciseListItem>;

export interface ExercisePickerProps {
  open: boolean;
  maxSelection: number;
  onClose: () => void;
  onSelect: (exercises: ExerciseListItem[]) => void;
}

export type UseExercisePickerOptions = Omit<ExercisePickerProps, "open">;
