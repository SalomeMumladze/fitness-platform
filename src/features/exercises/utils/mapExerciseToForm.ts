import type { ExerciseDetails } from "../types/exercise.types";
import type { ExerciseFormValues } from "../types/exercise-form.types";

export const mapExerciseToForm = (
  exercise: ExerciseDetails,
): ExerciseFormValues => ({
  name: exercise.name,
  description: exercise.description,
  categoryId: exercise.category.id,
  difficulty: exercise.difficulty,
  mechanic: exercise.mechanic ?? undefined,
  force: exercise.force ?? undefined,
  locations: exercise.locations,

  primaryMuscleIds: exercise.muscles
    .filter(({ role }) => role === "PRIMARY")
    .map(({ id }) => id),

  secondaryMuscleIds: exercise.muscles
    .filter(({ role }) => role === "SECONDARY")
    .map(({ id }) => id),

  equipmentIds: exercise.equipment.map(({ id }) => id),

  instructions: exercise.instructions,
  tips: exercise.tips,
  commonMistakes: exercise.commonMistakes,
  safetyNotes: exercise.safetyNotes,
});
