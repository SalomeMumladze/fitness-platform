import { Card, Typography } from "antd";
import { Activity } from "lucide-react";
import { useFormikContext } from "formik";

import { calculateBMI, getBMICategory } from "../utils/bmi.utils";
import type { OnboardingValues } from "../types/onboarding.types";

const BMI_RANGES = [
  {
    label: "Underweight",
    range: "< 18.5",
    color: "bg-blue-400",
  },
  {
    label: "Healthy Weight",
    range: "18.5 – 24.9",
    color: "bg-green-500",
  },
  {
    label: "Overweight",
    range: "25 – 29.9",
    color: "bg-amber-400",
  },
  {
    label: "Obesity",
    range: "≥ 30",
    color: "bg-red-500",
  },
] as const;

const getIndicatorPosition = (bmi: number) => {
  const boundaries = [10, 18.5, 25, 30, 45];

  const value = Math.min(45, Math.max(10, bmi));

  const index =
    boundaries.findIndex((boundary, i) => i > 0 && value <= boundary) - 1;

  const min = boundaries[index];
  const max = boundaries[index + 1];

  return index * 25 + ((value - min) / (max - min)) * 25;
};

export const BMISummary = () => {
  const { values } = useFormikContext<OnboardingValues>();

  const { height, weight, measurementSystem, dateOfBirth } =
    values.personalInfo;

  const bmi = calculateBMI(height, weight, measurementSystem);

  if (bmi === null || !dateOfBirth) return null;

  // Adult BMI categories are not applicable to children.
  const birthDate = new Date(`${dateOfBirth.slice(0, 10)}T00:00:00Z`);
  const today = new Date();

  const adultDate = new Date(birthDate);
  adultDate.setUTCFullYear(birthDate.getUTCFullYear() + 20);

  if (!Number.isFinite(birthDate.getTime()) || today < adultDate) {
    return null;
  }

  const category = getBMICategory(bmi);
  const position = getIndicatorPosition(bmi);

  return (
    <Card className="mt-6">
      <div className="mb-6 flex items-center gap-3">
        <div className="flex size-10 items-center justify-center rounded-xl bg-blue-50 text-blue-500">
          <Activity size={22} />
        </div>

        <div>
          <Typography.Title level={5} className="mb-0!">
            Body Mass Index
          </Typography.Title>

          <Typography.Text type="secondary">
            Based on your height and weight
          </Typography.Text>
        </div>
      </div>

      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <span className="text-4xl font-bold">{bmi.toFixed(1)}</span>

          <Typography.Text type="secondary" className="ml-2">
            kg/m²
          </Typography.Text>
        </div>

        <span className={`font-semibold ${category.color}`}>
          {category.label}
        </span>
      </div>

      <div className="relative mb-3">
        <div
          className="absolute -top-3 z-10 -translate-x-1/2"
          style={{ left: `${position}%` }}
        >
          <div className="size-0 border-x-[6px] border-t-[8px] border-x-transparent border-t-slate-700" />
        </div>

        <div className="flex h-3 overflow-hidden rounded-full">
          {BMI_RANGES.map(({ label, color }) => (
            <div key={label} className={`flex-1 ${color}`} />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-4 gap-1 text-center">
        {BMI_RANGES.map(({ label, range }) => (
          <div key={label}>
            <Typography.Text className="block text-xs!">
              {label}
            </Typography.Text>

            <Typography.Text type="secondary" className="text-xs!">
              {range}
            </Typography.Text>
          </div>
        ))}
      </div>

      <Typography.Paragraph type="secondary" className="mb-0! mt-6 text-xs!">
        BMI is a general screening indicator and does not directly measure body
        fat, muscle mass, or overall health.
      </Typography.Paragraph>
    </Card>
  );
};
