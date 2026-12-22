import type { SaveTrainingProgramPayload } from "../types/planner-program.types";
export const initial: SaveTrainingProgramPayload = {
  name: "",
  difficulty: "BEGINNER",
  durationWeeks: 4,
  phases: [],
  workouts: [],
};
export const weekdays = [
  "Day 1",
  "Day 2",
  "Day 3",
  "Day 4",
  "Day 5",
  "Day 6",
  "Day 7",
].map((label, i) => ({ label, value: i + 1 }));
export const label = (s: string) => s.charAt(0) + s.slice(1).toLowerCase();
