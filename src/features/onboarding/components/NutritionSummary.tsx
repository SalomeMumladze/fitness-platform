import { Alert, Card, Progress, Statistic } from "antd";
import { Flame, Activity } from "lucide-react";

import type { NutritionPreview } from "../types/utrition.types";

interface NutritionSummaryProps {
  preview: NutritionPreview;
}

export const NutritionSummary = ({
  preview,
}: NutritionSummaryProps) => {
  if (preview.status === "NOT_REQUESTED") {
    return null;
  }

  if (preview.status === "REVIEW_REQUIRED") {
    return (
      <Alert
        type="warning"
        showIcon
        title="Individual review required"
        description={preview.reason}
      />
    );
  }

  const {
    bmr,
    tdee,
    dailyCalories,
    proteinGrams,
    carbsGrams,
    fatsGrams,
  } = preview.targets;

  const macros = [
    {
      label: "Protein",
      grams: proteinGrams,
      calories: proteinGrams * 4,
      color: "#3b82f6",
    },
    {
      label: "Carbohydrates",
      grams: carbsGrams,
      calories: carbsGrams * 4,
      color: "#f59e0b",
    },
    {
      label: "Fats",
      grams: fatsGrams,
      calories: fatsGrams * 9,
      color: "#22c55e",
    },
  ];

  const total = macros.reduce(
    (sum, macro) => sum + macro.calories,
    0,
  );

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Card>
          <Statistic
            title="Basal metabolic rate"
            value={bmr}
            suffix="kcal"
            prefix={<Flame size={20} />}
          />
        </Card>

        <Card>
          <Statistic
            title="Daily energy expenditure"
            value={tdee}
            suffix="kcal"
            prefix={<Activity size={20} />}
          />
        </Card>
      </div>

      <Card>
        <div className="mb-6 text-center">
          <p className="text-sm text-gray-500">
            Daily calorie target
          </p>

          <h2 className="text-4xl font-bold">
            {dailyCalories.toLocaleString()}
          </h2>

          <span className="text-sm text-gray-500">
            kcal / day
          </span>
        </div>

        <div className="space-y-4">
          {macros.map((macro) => (
            <div key={macro.label}>
              <div className="flex justify-between">
                <span>{macro.label}</span>

                <span className="font-semibold">
                  {macro.grams} g
                </span>
              </div>

              <Progress
                percent={Math.round(
                  (macro.calories / total) * 100,
                )}
                strokeColor={macro.color}
                showInfo={false}
              />
            </div>
          ))}
        </div>
      </Card>

      <p className="text-xs text-gray-500">
        These are estimated nutrition targets, not medical advice.
      </p>
    </div>
  );
};