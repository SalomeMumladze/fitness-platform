import type { MeasurementSystem } from "../types/onboarding.types";

export const calculateBMI = (
  height: number | null,
  weight: number | null,
  measurementSystem: MeasurementSystem,
): number | null => {
  if (
    !height ||
    !weight ||
    !Number.isFinite(height) ||
    !Number.isFinite(weight) ||
    height <= 0 ||
    weight <= 0
  ) {
    return null;
  }

  const heightCm = measurementSystem === "IMPERIAL" ? height * 2.54 : height;

  const weightKg =
    measurementSystem === "IMPERIAL" ? weight * 0.45359237 : weight;

  return weightKg / (heightCm / 100) ** 2;
};

export const getBMICategory = (bmi: number) => {
  if (bmi < 18.5) {
    return {
      label: "Underweight",
      color: "text-blue-500",
    };
  }

  if (bmi < 25) {
    return {
      label: "Healthy Weight",
      color: "text-green-500",
    };
  }

  if (bmi < 30) {
    return {
      label: "Overweight",
      color: "text-amber-500",
    };
  }

  return {
    label: "Obesity",
    color: "text-red-500",
  };
};
