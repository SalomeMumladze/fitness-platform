import { Button, Empty } from "antd";
import { Plus, ClipboardList } from "lucide-react";

import { RoutineCard } from "./RoutineCard";

import type { WorkoutRoutine } from "../../types/routine.types";

interface RoutineListProps {
  routines: WorkoutRoutine[];
  hasSearch: boolean;
  onOpen: (id: string) => void;
  onCreate: () => void;
  onClearSearch: () => void;
}

export function RoutineList({
  routines,
  hasSearch,
  onOpen,
  onCreate,
  onClearSearch,
}: RoutineListProps) {
  if (!routines.length) {
    return (
      <div className="flex min-h-80 items-center justify-center">
        <Empty
          image={
            <ClipboardList
              size={64}
              strokeWidth={1}
              className="mx-auto text-gray-400"
            />
          }
          description={
            hasSearch
              ? "No matching routines found."
              : "You haven't created any routines yet."
          }
        >
          {hasSearch ? (
            <Button onClick={onClearSearch}>Clear search</Button>
          ) : (
            <Button type="primary" icon={<Plus size={16} />} onClick={onCreate}>
              Create your first routine
            </Button>
          )}
        </Empty>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
      {routines.map((routine) => (
        <RoutineCard key={routine.id} routine={routine} onOpen={onOpen} />
      ))}
    </div>
  );
}
