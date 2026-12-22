import { PlannerPage } from "./PlannerPage";

import { useGetRoutinesQuery } from "@/features/workouts/api/routinesApi";
import { useLanguage } from "@/features/language/hooks/useLanguage";

export const PlannerRoute = () => {
  const { language } = useLanguage();

  const { currentData, isLoading, isError } = useGetRoutinesQuery(language);

  const routines = (currentData ?? []).map((routine) => ({
    id: routine.id,
    name: routine.name,
    exerciseCount: routine.exerciseCount,
    setCount: routine.setCount,
  }));

  return (
    <PlannerPage
      routines={routines}
      routinesLoading={isLoading}
      routinesError={isError}
    />
  );
};
