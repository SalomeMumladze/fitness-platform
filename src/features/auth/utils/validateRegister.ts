import { setIn } from "formik";

import type { FormikErrors } from "formik";

import {
  registerSchema,
  type RegisterFormValues,
} from "@/features/auth/schemas/register.schema";

export function validateRegister(
  values: RegisterFormValues,
): FormikErrors<RegisterFormValues> {
  const result = registerSchema.safeParse(values);

  if (result.success) {
    return {};
  }

  let errors: FormikErrors<RegisterFormValues> = {};

  for (const issue of result.error.issues) {
    const path = issue.path.join(".");

    if (!path) continue;

    if (!Object.prototype.hasOwnProperty.call(errors, path)) {
      errors = setIn(errors, path, issue.message);
    }
  }

  return errors;
}
