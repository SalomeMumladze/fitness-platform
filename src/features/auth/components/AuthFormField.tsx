import { Form } from "antd";
import type { ReactNode } from "react";

interface AuthFormFieldProps {
  label?: string;
  error?: string;
  required?: boolean;
  children: ReactNode;
  className?: string;
}

export function AuthFormField({
  error,
  required = false,
  children,
  className,
}: AuthFormFieldProps) {
  return (
    <Form.Item
      layout="vertical"
      required={required}
      validateStatus={error ? "error" : undefined}
      help={error}
      className={className}
    >
      {children}
    </Form.Item>
  );
}
