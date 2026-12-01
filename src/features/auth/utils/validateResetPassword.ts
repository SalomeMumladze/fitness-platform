import type { FormikErrors } from "formik";

import { resetPasswordSchema } from "../schemas/resetPassword.schema";
import type { ResetPasswordFormValues } from "../types/auth.types";

export const validateResetPassword = (
  values: ResetPasswordFormValues,
): FormikErrors<ResetPasswordFormValues> => {
  const result = resetPasswordSchema.safeParse(values);

  if (result.success) {
    return {};
  }

  const errors: FormikErrors<ResetPasswordFormValues> = {};

  for (const issue of result.error.issues) {
    const field = issue.path[0];

    if (
      (field === "password" || field === "confirmPassword") &&
      !errors[field]
    ) {
      errors[field] = issue.message;
    }
  }

  return errors;
};
