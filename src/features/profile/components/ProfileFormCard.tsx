import type { ReactNode } from "react";
import type { FormikProps } from "formik";

import { Alert, Button, Card, Form, Space } from "antd";

interface ProfileFormCardProps<T extends object> {
  title: string;
  formik: FormikProps<T>;
  children: ReactNode;
}

export const ProfileFormCard = <T extends object>({
  title,
  formik,
  children,
}: ProfileFormCardProps<T>) => (
  <Card title={title}>
    <Form
      layout="vertical"
      onFinish={() => formik.submitForm()}
      disabled={formik.isSubmitting}
    >
      {formik.status?.error && (
        <Alert
          className="mb-4"
          type="error"
          showIcon
          title={formik.status.error}
        />
      )}

      {formik.status?.success && (
        <Alert
          className="mb-4"
          type="success"
          showIcon
          title={formik.status.success}
        />
      )}

      {children}

      <div className="mt-4 flex justify-end">
        <Space>
          <Button
            disabled={!formik.dirty || formik.isSubmitting}
            onClick={() => formik.resetForm()}
          >
            Cancel
          </Button>

          <Button
            type="primary"
            htmlType="submit"
            loading={formik.isSubmitting}
            disabled={!formik.dirty}
          >
            Save changes
          </Button>
        </Space>
      </div>
    </Form>
  </Card>
);
