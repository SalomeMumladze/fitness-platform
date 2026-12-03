import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { Form, InputNumber } from "antd";

import { usePersonalInfo } from "@/features/onboarding/hooks/usePersonalInfo";

type MeasurementFieldName = "height" | "weight" | "bodyFatPercentage";

interface MeasurementFieldProps {
  name: MeasurementFieldName;
  label: ReactNode;
  icon: LucideIcon;
  unit: string;
  placeholder: string;
  required?: boolean;
  precision?: number;
  max?: number;
  extra?: string;
}

export const MeasurementField = ({
  name,
  label,
  icon: Icon,
  unit,
  placeholder,
  required = false,
  precision = 2,
  max,
  extra,
}: MeasurementFieldProps) => {
  const { personalInfo, getFieldProps, updateField } = usePersonalInfo();

  return (
    <Form.Item
      label={label}
      htmlFor={name}
      required={required}
      extra={extra}
      className="w-full"
      {...getFieldProps(name)}
    >
      <InputNumber
        id={name}
        size="large"
        className="w-full!"
        controls={false}
        min={0}
        max={max}
        precision={precision}
        prefix={<Icon size={18} className="text-xlight" />}
        suffix={<span className="text-sm font-medium text-light">{unit}</span>}
        placeholder={placeholder}
        value={personalInfo[name]}
        onChange={(value) => updateField(name, value)}
      />
    </Form.Item>
  );
};
