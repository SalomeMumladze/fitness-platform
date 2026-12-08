import { Card, Statistic, Typography } from "antd";
import { Activity, Ruler, Weight, Target } from "lucide-react";

import type { ProfileMetrics as ProfileMetricsData } from "../types/profile.types";

interface ProfileMetricsProps {
  metrics: ProfileMetricsData;
  imperial?: boolean;
}

export const ProfileMetrics = ({
  metrics,
  imperial = false,
}: ProfileMetricsProps) => {
  const weight = (value: number | null) =>
    value === null ? null : imperial ? value / 0.45359237 : value;

  const items = [
    {
      title: "Current Weight",
      value: weight(metrics.weightKg),
      suffix: imperial ? "lb" : "kg",
      icon: Weight,
    },
    {
      title: "Target Weight",
      value: weight(metrics.targetWeightKg),
      suffix: imperial ? "lb" : "kg",
      icon: Target,
    },
    {
      title: "Height",
      value: imperial ? metrics.heightCm / 2.54 : metrics.heightCm,
      suffix: imperial ? "in" : "cm",
      icon: Ruler,
    },
    {
      title: "BMI",
      value: metrics.bmi,
      suffix: "kg/m²",
      icon: Activity,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {items.map(({ title, value, suffix, icon: Icon }) => (
        <Card key={title}>
          <div className="mb-4 flex size-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <Icon size={20} />
          </div>

          <Statistic
            title={title}
            value={value ?? "—"}
            precision={value === null ? undefined : 1}
            suffix={value === null ? undefined : suffix}
          />

          {title === "BMI" && metrics.bmiCategory && (
            <Typography.Text type="secondary">
              {metrics.bmiCategory.replaceAll("_", " ")}
            </Typography.Text>
          )}
        </Card>
      ))}
    </div>
  );
};
