import { Tag, theme } from "antd";
import {
  Target,
  Dumbbell,
  ChartNoAxesColumnIncreasing,
  Layers,
} from "lucide-react";

import { useLanguage } from "@/features/language/hooks/useLanguage";

import { DIFFICULTY_CONFIG } from "../../constants/exercise.constants";
import { EXERCISE_TRANSLATIONS } from "../../constants/exercise.translations";

import type { ExerciseDetails } from "../../types/exercise.types";

interface ExerciseOverviewProps {
  exercise: ExerciseDetails;
}

export const ExerciseOverview = ({ exercise }: ExerciseOverviewProps) => {
  const { token } = theme.useToken();
  const { language } = useLanguage();

  const t = EXERCISE_TRANSLATIONS[language];

  const primaryMuscles = exercise.muscles
    .filter(({ role }) => role === "PRIMARY")
    .map(({ name }) => name)
    .join(", ");

  const equipment = exercise.equipment.map(({ name }) => name).join(", ");

  const difficulty = DIFFICULTY_CONFIG[exercise.difficulty];

  const items = [
    {
      label: "Target muscle",
      icon: Target,
      value: primaryMuscles || "Not specified",
    },
    {
      label: "Equipment",
      icon: Dumbbell,
      value: equipment || "No equipment",
    },
    {
      label: "Difficulty",
      icon: ChartNoAxesColumnIncreasing,
      value: (
        <Tag color={difficulty.color} className="m-0!">
          {t.difficulty[exercise.difficulty]}
        </Tag>
      ),
    },
    {
      label: "Category",
      icon: Layers,
      value: exercise.category.name,
    },
  ];

  return (
    <div
      style={{
        backgroundColor: token.colorFillQuaternary,
        borderColor: token.colorBorderSecondary,
      }}
      className="overflow-hidden rounded-xl border"
    >
      <div className="grid grid-cols-2 xl:grid-cols-4">
        {items.map(({ label, icon: Icon, value }, index) => (
          <div
            key={label}
            style={{
              borderColor: token.colorBorderSecondary,
            }}
            className={`
              min-w-0 space-y-2 p-4
              ${index % 2 === 0 ? "border-r" : ""}
              ${index < 2 ? "border-b xl:border-b-0" : ""}
              ${index === 1 ? "xl:border-r" : ""}
            `}
          >
            <Icon size={24} strokeWidth={1.8} color={token.colorPrimary} />

            <p style={{ color: token.colorTextSecondary }} className="text-xs">
              {label}
            </p>

            <div className="break-words text-sm font-semibold">{value}</div>
          </div>
        ))}
      </div>
    </div>
  );
};
