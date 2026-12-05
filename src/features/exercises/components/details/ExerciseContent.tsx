import { Card } from "antd";
import { ListChecks, Lightbulb, CircleAlert, ShieldCheck } from "lucide-react";

import type { ExerciseDetails } from "../../types/exercise.types";

interface ExerciseContentProps {
  exercise: ExerciseDetails;
}

export const ExerciseContent = ({ exercise }: ExerciseContentProps) => {
  // Define reusable content sections.
  const sections = [
    {
      title: "Instructions",
      icon: ListChecks,
      items: exercise.instructions,
      ordered: true,
    },
    {
      title: "Tips",
      icon: Lightbulb,
      items: exercise.tips,
      ordered: false,
    },
    {
      title: "Common mistakes",
      icon: CircleAlert,
      items: exercise.commonMistakes,
      ordered: false,
    },
    {
      title: "Safety notes",
      icon: ShieldCheck,
      items: exercise.safetyNotes,
      ordered: false,
    },
  ];

  return (
    <div className="space-y-4">
      {/* Exercise description */}
      <Card title="Description">
        <p className="leading-relaxed text-gray-600">
          {exercise.description || "No description available."}
        </p>
      </Card>

      {/* Render only sections containing content. */}
      {sections.map(({ title, icon: Icon, items, ordered }) => {
        if (!items.length) return null;

        return (
          <Card
            key={title}
            title={
              <div className="flex items-center gap-2">
                <Icon size={18} />
                <span>{title}</span>
              </div>
            }
          >
            <div className="space-y-3">
              {items.map((item, index) => (
                <div
                  key={`${title}-${index}`}
                  className="flex items-start gap-3"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gray-100 text-sm font-medium">
                    {ordered ? index + 1 : "•"}
                  </span>

                  <p className="pt-1 leading-relaxed text-gray-600">{item}</p>
                </div>
              ))}
            </div>
          </Card>
        );
      })}
    </div>
  );
};
