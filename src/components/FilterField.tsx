import type { ReactNode } from "react";
import { Typography } from "antd";

interface FilterFieldProps {
  label: string;
  children: ReactNode;
}

export const FilterField = ({ label, children }: FilterFieldProps) => {
  return (
    <div role="group" aria-label={label} className="min-w-0 space-y-1.5">
      <Typography.Text className="block !text-xs">{label}</Typography.Text>

      {children}
    </div>
  );
};
