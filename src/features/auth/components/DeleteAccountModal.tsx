import { Modal, Button, Input, Checkbox, Form, Alert } from "antd";
import { useFormik } from "formik";
import { Lock, Trash2 } from "lucide-react";

import { useDeleteAccount } from "../hooks/useDeleteAccount";

interface DeleteAccountModalProps {
  open: boolean;
  onClose: () => void;
}

interface DeleteAccountValues {
  password: string;
  confirmed: boolean;
}

const INITIAL_VALUES: DeleteAccountValues = {
  password: "",
  confirmed: false,
};

export const DeleteAccountModal = ({
  open,
  onClose,
}: DeleteAccountModalProps) => {
  const { handleDeleteAccount, isLoading } = useDeleteAccount();

  const formik = useFormik<DeleteAccountValues>({
    initialValues: INITIAL_VALUES,

    validate: (values) => {
      const errors: Partial<Record<keyof DeleteAccountValues, string>> = {};

      if (!values.password) {
        errors.password = "Current password is required.";
      } else if (values.password.length > 128) {
        errors.password = "Password is too long.";
      }

      if (!values.confirmed) {
        errors.confirmed = "Please confirm account deletion.";
      }

      return errors;
    },

    onSubmit: async ({ password }) => {
      const success = await handleDeleteAccount({ password });

      if (success) {
        formik.resetForm();
        onClose();
      }
    },
  });

  const isSubmitting = formik.isSubmitting || isLoading;

  const handleClose = () => {
    if (isSubmitting) return;

    formik.resetForm();
    onClose();
  };

  return (
    <Modal
      open={open}
      onCancel={handleClose}
      footer={null}
      centered
      destroyOnHidden
      closable={!isSubmitting}
      maskClosable={!isSubmitting}
      keyboard={!isSubmitting}
      width={480}
      title={
        <div className="flex items-center gap-3">
          <div className="flex size-11 items-center justify-center rounded-full bg-red-100 text-red-600">
            <Trash2 size={22} />
          </div>

          <span>Delete your account?</span>
        </div>
      }
    >
      <form onSubmit={formik.handleSubmit} noValidate className="mt-5">
        <Alert
          type="error"
          showIcon
          title="This action is permanent"
          description="Your account and all associated data will be permanently deleted. This action cannot be undone."
          className="mb-6!"
        />

        <Form layout="vertical" component={false}>
          <Form.Item
            label="Current password"
            htmlFor="delete-account-password"
            required
            validateStatus={
              formik.touched.password && formik.errors.password
                ? "error"
                : undefined
            }
            help={formik.touched.password && formik.errors.password}
          >
            <Input.Password
              {...formik.getFieldProps("password")}
              id="delete-account-password"
              size="large"
              prefix={<Lock size={18} />}
              placeholder="Enter your current password"
              autoComplete="current-password"
              disabled={isSubmitting}
              maxLength={128}
            />
          </Form.Item>

          <Form.Item
            validateStatus={
              formik.touched.confirmed && formik.errors.confirmed
                ? "error"
                : undefined
            }
            help={formik.touched.confirmed && formik.errors.confirmed}
          >
            <Checkbox
              checked={formik.values.confirmed}
              disabled={isSubmitting}
              onChange={(event) =>
                void formik.setFieldValue("confirmed", event.target.checked)
              }
            >
              I understand that this action is permanent and cannot be undone.
            </Checkbox>
          </Form.Item>
        </Form>

        <div className="mt-6 flex justify-end gap-3">
          <Button
            size="large"
            htmlType="button"
            disabled={isSubmitting}
            onClick={handleClose}
          >
            Cancel
          </Button>

          <Button
            danger
            type="primary"
            size="large"
            htmlType="submit"
            loading={isSubmitting}
            disabled={
              isSubmitting ||
              !formik.values.password ||
              !formik.values.confirmed
            }
          >
            Delete permanently
          </Button>
        </div>
      </form>
    </Modal>
  );
};
