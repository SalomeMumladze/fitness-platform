import type { MeasurementSystem } from "../types/onboarding.types";

export const convertMeasurement = (
  value: number | null,
  factor: number,
): number | null =>
  value === null ? null : Number((value * factor).toFixed(2));

export const getMeasurementFactors = (system: MeasurementSystem) => {
  const isMetric = system === "METRIC";

  return {
    height: isMetric ? 2.54 : 1 / 2.54,
    weight: isMetric ? 0.45359237 : 1 / 0.45359237,
  };
};
