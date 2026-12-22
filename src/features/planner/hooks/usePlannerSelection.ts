import { useState } from "react";
import type { PlannerTask } from "../types/planner.types";

export function usePlannerSelection(tasks: PlannerTask[], scope: string) {
  const [state, setState] = useState<{ scope: string; ids: string[] }>({
    scope,
    ids: [],
  });
  const available = new Set(tasks.map((task) => task.id));
  const selectedIds =
    state.scope === scope ? state.ids.filter((id) => available.has(id)) : [];
  const toggle = (id: string) => {
    if (!available.has(id)) return;
    setState((previous) => {
      const ids =
        previous.scope === scope
          ? previous.ids.filter((value) => available.has(value))
          : [];
      return {
        scope,
        ids: ids.includes(id)
          ? ids.filter((value) => value !== id)
          : ids.length < 100
            ? [...ids, id]
            : ids,
      };
    });
  };
  return {
    selectedIds,
    selectedTasks: tasks.filter((task) => selectedIds.includes(task.id)),
    toggle,
    isSelected: (id: string) => selectedIds.includes(id),
    selectAll: () => setState({ scope, ids: [...available].slice(0, 100) }),
    clear: () => setState({ scope, ids: [] }),
  };
}
