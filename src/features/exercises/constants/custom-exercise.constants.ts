import type { CustomExerciseValues } from "../types/custom-exercise.types";

export const INITIAL_CUSTOM_EXERCISE_VALUES: CustomExerciseValues = {
  name: "",
  description: "",
  categoryId: "",
  difficulty: undefined,
  mechanic: undefined,
  force: undefined,
  locations: [],
  primaryMuscleIds: [],
  secondaryMuscleIds: [],
  equipmentIds: [],
  instructions: [],
  tips: [],
  commonMistakes: [],
  safetyNotes: [],
};

export const EXERCISE_TEXT_FIELDS = [
  { name: "instructions", label: "Instructions" },
  { name: "tips", label: "Tips" },
  { name: "commonMistakes", label: "Common mistakes" },
  { name: "safetyNotes", label: "Safety notes" },
] as const;