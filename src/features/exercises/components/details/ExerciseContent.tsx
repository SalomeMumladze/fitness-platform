import { Card, theme } from "antd";

import {
  ListChecks,
  Lightbulb,
  CircleAlert,
  ShieldCheck,
  FileText,
} from "lucide-react";

import type { ExerciseDetails } from "../../types/exercise.types";

interface ExerciseContentProps {
  exercise: ExerciseDetails;
}

export const ExerciseContent = ({ exercise }: ExerciseContentProps) => {
  const { token } = theme.useToken();

  const sections = [
    {
      title: "Instructions",
      icon: ListChecks,
      items: exercise.instructions,
      color: token.colorPrimary,
      background: token.colorPrimaryBg,
      ordered: true,
    },
    {
      title: "Tips",
      icon: Lightbulb,
      items: exercise.tips,
      color: token.colorSuccess,
      background: token.colorSuccessBg,
      ordered: false,
    },
    {
      title: "Common mistakes",
      icon: CircleAlert,
      items: exercise.commonMistakes,
      color: token.colorWarning,
      background: token.colorWarningBg,
      ordered: false,
    },
    {
      title: "Safety notes",
      icon: ShieldCheck,
      items: exercise.safetyNotes,
      color: token.colorError,
      background: token.colorErrorBg,
      ordered: false,
    },
  ];

  return (
    <div className="grid gap-2">
      <Card
        title={
          <div className="flex items-center gap-2">
            <FileText size={18} />
            <span>Description</span>
          </div>
        }
      >
        <p
          style={{ color: token.colorTextSecondary }}
          className="leading-relaxed"
        >
          {exercise.description || "No description available."}
        </p>
      </Card>

      {sections.map(
        ({ title, icon: Icon, items, color, background, ordered }) => {
          const content = items.filter((item) => item.trim().length > 0);

          if (!content.length) return null;

          const List = ordered ? "ol" : "ul";

          return (
            <Card
              key={title}
              title={
                <div className="flex items-center gap-3">
                  <span
                    style={{ color, backgroundColor: background }}
                    className="
                      flex size-9 items-center
                      justify-center rounded-lg
                    "
                  >
                    <Icon size={19} />
                  </span>

                  <span>{title}</span>
                </div>
              }
            >
              <List className="m-0 list-none space-y-4  p-0">
                {content.map((item, index) => (
                  <li
                    key={`${title}-${index}`}
                    className="flex items-start gap-3"
                  >
                    <span
                      aria-hidden="true"
                      style={{
                        color,
                        backgroundColor: background,
                      }}
                      className="
                        flex size-8 shrink-0 items-center
                        justify-center rounded-full font-semibold
                      "
                    >
                      {ordered ? index + 1 : "•"}
                    </span>

                    <p
                      style={{ color: token.colorTextSecondary }}
                      className="m-0 pt-1 leading-relaxed"
                    >
                      {item}
                    </p>
                  </li>
                ))}
              </List>
            </Card>
          );
        },
      )}
    </div>
  );
};
