import { useFormik } from "formik";
import type { FormikErrors } from "formik";

interface UseProfileFormOptions<T extends object> {
  initialValues: T;
  onSave: (values: T) => Promise<unknown>;
  validate?: (values: T) => FormikErrors<T>;
}

export const useProfileForm = <T extends object>({
  initialValues,
  onSave,
  validate,
}: UseProfileFormOptions<T>) =>
  useFormik<T>({
    initialValues,
    enableReinitialize: true,
    validate,

    onSubmit: async (values, helpers) => {
      helpers.setStatus(undefined);

      try {
        await onSave(values);

        helpers.resetForm({ values });

        helpers.setStatus({
          success: "Changes saved successfully.",
        });
      } catch {
        helpers.setStatus({
          error: "Unable to save changes. Please try again.",
        });
      }
    },
  });