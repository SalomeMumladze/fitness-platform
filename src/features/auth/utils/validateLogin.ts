import type { FormikErrors } from "formik";

import {
  loginSchema,
  type LoginFormValues,
} from "@/features/auth/schemas/login.schema";

export function validateLogin(
  values: LoginFormValues,
): FormikErrors<LoginFormValues> {
  const result = loginSchema.safeParse(values);

  if (result.success) return {};

  const errors: FormikErrors<LoginFormValues> = {};

  for (const issue of result.error.issues) {
    const field = issue.path[0] as keyof LoginFormValues;

    if (field && !errors[field]) {
      Object.assign(errors, {
        [field]: issue.message,
      });
    }
  }

  return errors;
}
