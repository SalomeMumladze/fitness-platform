import { InputNumber } from "antd";

import type { SessionSetValues } from "../../types/session.types";

type SessionField = keyof SessionSetValues;

interface SessionSetInputProps {
  field: SessionField;
  value: number | null;
  disabled?: boolean;
  onChange: (value: number | null) => void;
}

const FIELD_CONFIG = {
  weight: {
    min: 0,
    max: 99999.999,
    step: 0.5,
    precision: 3,
    divisor: 1,
  },

  reps: {
    min: 1,
    max: 10000,
    step: 1,
    precision: 0,
    divisor: 1,
  },

  durationSeconds: {
    min: 1,
    max: 86400,
    step: 5,
    precision: 0,
    divisor: 1,
  },

  distanceMeters: {
    min: 0.000001,
    max: 999999.999999,
    step: 0.1,
    precision: 6,
    divisor: 1000,
  },
} as const;

export const SessionSetInput = ({
  field,
  value,
  disabled,
  onChange,
}: SessionSetInputProps) => {
  const config = FIELD_CONFIG[field];

  return (
    <InputNumber<number>
      value={value === null ? null : value / config.divisor}
      min={config.min}
      max={config.max}
      step={config.step}
      precision={config.precision}
      controls={false}
      disabled={disabled}
      placeholder="0"
      aria-label={field}
      className="!w-full"
      formatter={(current, { userTyping, input }) => {
        if (userTyping) return input;

        if (current === undefined || current === null) {
          return "";
        }

        const numericValue = Number(current);

        return Number.isFinite(numericValue) ? String(numericValue) : "";
      }}
      onChange={(next) => {
        onChange(
          next === null ? null : Number((next * config.divisor).toFixed(3)),
        );
      }}
    />
  );
};
