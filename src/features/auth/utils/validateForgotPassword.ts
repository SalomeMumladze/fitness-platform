import type { FormikErrors } from "formik";

import { forgotPasswordSchema } from "../schemas/forgotPassword.schema";
import type { ForgotPasswordFormValues } from "../types/auth.types";

export const validateForgotPassword = (
  values: ForgotPasswordFormValues,
): FormikErrors<ForgotPasswordFormValues> => {
  const result = forgotPasswordSchema.safeParse(values);

  if (result.success) {
    return {};
  }

  const errors: FormikErrors<ForgotPasswordFormValues> = {};

  for (const issue of result.error.issues) {
    if (issue.path[0] === "email" && !errors.email) {
      errors.email = issue.message;
    }
  }

  return errors;
};