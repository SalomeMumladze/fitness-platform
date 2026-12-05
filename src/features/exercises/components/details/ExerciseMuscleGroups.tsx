import { Card, Tag } from "antd";

import type { ExerciseMuscle } from "../../types/exercise.types";

interface ExerciseMuscleGroupsProps {
  muscles: ExerciseMuscle[];
}

export const ExerciseMuscleGroups = ({
  muscles,
}: ExerciseMuscleGroupsProps) => {
  // Separate muscles by their involvement in the exercise.
  const primary = muscles.filter(({ role }) => role === "PRIMARY");

  const secondary = muscles.filter(({ role }) => role === "SECONDARY");

  return (
    <Card title="Muscle groups">
      <div className="space-y-5">
        {/* Primary muscle groups */}
        <div>
          <h4 className="mb-2 font-medium">Primary muscles</h4>

          <div className="flex flex-wrap gap-2">
            {primary.length ? (
              primary.map((muscle) => (
                <Tag key={muscle.id} color="red">
                  {muscle.name}
                </Tag>
              ))
            ) : (
              <span className="text-gray-400">Not specified</span>
            )}
          </div>
        </div>

        {/* Secondary muscle groups */}
        <div>
          <h4 className="mb-2 font-medium">Secondary muscles</h4>

          <div className="flex flex-wrap gap-2">
            {secondary.length ? (
              secondary.map((muscle) => (
                <Tag key={muscle.id} color="orange">
                  {muscle.name}
                </Tag>
              ))
            ) : (
              <span className="text-gray-400">None</span>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
};
