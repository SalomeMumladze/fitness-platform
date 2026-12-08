import { Form, Input } from "antd";

import { useProfileForm } from "../../hooks/useProfileForm";
import { useUpdateAccountInfoMutation } from "../../api/profile.api";

import { ProfileFormCard } from "../ProfileFormCard";

import type { UserProfile } from "../../types/profile.types";

export const AccountInfoForm = ({ profile }: { profile: UserProfile }) => {
  const [update] = useUpdateAccountInfoMutation();

  const formik = useProfileForm({
    initialValues: {
      firstName: profile.user.firstName,
      lastName: profile.user.lastName,
    },

    validate: (values) => ({
      ...(!values.firstName.trim()
        ? { firstName: "First name is required." }
        : {}),

      ...(!values.lastName.trim()
        ? { lastName: "Last name is required." }
        : {}),
    }),

    onSave: (values) => update(values).unwrap(),
  });

  return (
    <ProfileFormCard title="Account information" formik={formik}>
      <div className="grid grid-cols-1 gap-x-4 md:grid-cols-2">
        <Form.Item
          label="First name"
          required
          validateStatus={
            formik.touched.firstName && formik.errors.firstName
              ? "error"
              : undefined
          }
          help={formik.touched.firstName && formik.errors.firstName}
        >
          <Input {...formik.getFieldProps("firstName")} maxLength={50} />
        </Form.Item>

        <Form.Item
          label="Last name"
          required
          validateStatus={
            formik.touched.lastName && formik.errors.lastName
              ? "error"
              : undefined
          }
          help={formik.touched.lastName && formik.errors.lastName}
        >
          <Input {...formik.getFieldProps("lastName")} maxLength={50} />
        </Form.Item>

        <Form.Item label="Email" className="md:col-span-2">
          <Input value={profile.user.email} disabled />
        </Form.Item>
      </div>
    </ProfileFormCard>
  );
};
