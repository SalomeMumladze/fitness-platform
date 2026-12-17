import { Checkbox } from "antd";
import { Heart, UserRound } from "lucide-react";

import type { ExerciseFilters } from "@/features/exercises/types/exercise.types";

interface ExerciseOwnershipFiltersProps {
  filters: ExerciseFilters;
  onChange: (filters: Partial<ExerciseFilters>) => void;
}

export const ExerciseOwnershipFilters = ({
  filters,
  onChange,
}: ExerciseOwnershipFiltersProps) => {
  return (
    <div className="flex flex-col gap-3">
      <span className="text-sm font-medium">Exercise collection</span>

      <Checkbox
        checked={filters.favoritesOnly ?? false}
        onChange={({ target }) => onChange({ favoritesOnly: target.checked })}
      >
        <span className="flex items-center gap-2">
          <Heart size={16} />
          Favorites
        </span>
      </Checkbox>

      <Checkbox
        checked={filters.customOnly ?? false}
        onChange={({ target }) => onChange({ customOnly: target.checked })}
      >
        <span className="flex items-center gap-2">
          <UserRound size={16} />
          My Exercises
        </span>
      </Checkbox>
    </div>
  );
};
