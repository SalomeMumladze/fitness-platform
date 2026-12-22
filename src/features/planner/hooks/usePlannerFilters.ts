import { useSearchParams } from "react-router-dom";
import type { PlannerTask } from "../types/planner.types";

export function usePlannerFilters(tasks: PlannerTask[]) {
  const [params, setParams] = useSearchParams();
  const search = params.get("q") ?? "";
  const status = params.get("status") ?? "ALL";
  const type = params.get("type") ?? "ALL";
  const recurring = params.get("recurring") === "true";
  const update = (key: string, value: string) =>
    setParams(
      (previous) => {
        const next = new URLSearchParams(previous);
        if (!value || value === "ALL") next.delete(key);
        else next.set(key, value);
        return next;
      },
      { replace: true },
    );
  const filteredTasks = tasks.filter((task) => {
    const text =
      `${task.title} ${task.description ?? ""} ${task.routine?.name ?? ""}`.toLowerCase();
    return (
      text.includes(search.trim().toLowerCase()) &&
      (status === "ALL" || task.status === status) &&
      (type === "ALL" || task.type === type) &&
      (!recurring || task.isRecurring)
    );
  });
  return {
    search,
    status,
    type,
    recurring,
    filteredTasks,
    hasFilters: Boolean(
      search || status !== "ALL" || type !== "ALL" || recurring,
    ),
    setSearch: (v: string) => update("q", v),
    setStatus: (v: string) => update("status", v),
    setType: (v: string) => update("type", v),
    setRecurring: (v: boolean) => update("recurring", v ? "true" : ""),
    reset: () =>
      setParams(
        (previous) => {
          const next = new URLSearchParams(previous);
          ["q", "status", "type", "recurring"].forEach((key) =>
            next.delete(key),
          );
          return next;
        },
        { replace: true },
      ),
  };
}
