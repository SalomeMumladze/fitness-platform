import { Card, Tag } from "antd";

import type { ExerciseDetails } from "../../types/exercise.types";

interface ExerciseOverviewProps {
  exercise: ExerciseDetails;
}

// Convert enum values into readable labels.
const formatLabel = (value: string) =>
  value
    .toLowerCase()
    .replaceAll("_", " ")
    .replace(/^\w/, (character) => character.toUpperCase());

export const ExerciseOverview = ({ exercise }: ExerciseOverviewProps) => {
  // Define the exercise metadata displayed in the overview.
  const items = [
    {
      label: "Category",
      value: exercise.category.name,
    },
    {
      label: "Difficulty",
      value: formatLabel(exercise.difficulty),
    },
    {
      label: "Mechanic",
      value: exercise.mechanic
        ? formatLabel(exercise.mechanic)
        : "Not specified",
    },
    {
      label: "Force",
      value: exercise.force ? formatLabel(exercise.force) : "Not specified",
    },
    {
      label: "Equipment",
      value:
        exercise.equipment.map(({ name }) => name).join(", ") || "No equipment",
    },
  ];

  return (
    <Card title="Overview">
      {/* Exercise metadata */}
      <div className="grid grid-cols-2 gap-5">
        {items.map(({ label, value }) => (
          <div key={label}>
            <p className="text-xs text-gray-500">{label}</p>
            <p className="mt-1 font-medium">{value}</p>
          </div>
        ))}
      </div>

      {/* Supported workout locations */}
      <div className="mt-5">
        <p className="mb-2 text-xs text-gray-500">Workout locations</p>

        <div className="flex flex-wrap gap-1">
          {exercise.locations.map((location) => (
            <Tag key={location}>{formatLabel(location)}</Tag>
          ))}
        </div>
      </div>
    </Card>
  );
};
