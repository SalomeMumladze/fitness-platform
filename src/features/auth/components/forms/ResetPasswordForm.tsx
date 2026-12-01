import { useState } from "react";
import { useFormik } from "formik";
import { Link, useSearchParams } from "react-router-dom";
import { Alert, Button, Input, Result, Typography } from "antd";
import { LockOutlined } from "@ant-design/icons";

import { useAppDispatch } from "@/app/hooks";
import { api } from "@/services/api";

import { useResetPasswordMutation } from "@/features/auth/api/authApi";
import { clearCredentials } from "@/features/auth/store/authSlice";
import { validateResetPassword } from "@/features/auth/utils/validateResetPassword";
import { passwordResetTokenSchema } from "@/features/auth/schemas/resetPassword.schema";

import type { ResetPasswordFormValues } from "@/features/auth/types/auth.types";

const { Text } = Typography;

export const ResetPasswordForm = () => {
  const dispatch = useAppDispatch();
  const [searchParams] = useSearchParams();

  const token = searchParams.get("token") ?? "";

  const isValidToken = passwordResetTokenSchema.safeParse(token).success;

  const [isSuccess, setIsSuccess] = useState(false);
  const [serverError, setServerError] = useState("");

  const [resetPassword, { isLoading }] = useResetPasswordMutation();

  const formik = useFormik<ResetPasswordFormValues>({
    initialValues: {
      password: "",
      confirmPassword: "",
    },

    validate: validateResetPassword,

    onSubmit: async (values, helpers) => {
      setServerError("");

      if (!isValidToken) {
        return;
      }

      try {
        await resetPassword({
          token,
          password: values.password,
        }).unwrap();

        helpers.resetForm();

        dispatch(clearCredentials());
        dispatch(api.util.resetApiState());

        setIsSuccess(true);
      } catch {
        setServerError(
          "Unable to reset your password. The reset link may have expired. Please try again or request a new link.",
        );
      }
    },
  });

  if (!isValidToken) {
    return (
      <Result
        status="error"
        title="Invalid reset link"
        subTitle="Please request a new password reset link."
        extra={
          <Link to="/forgot-password" replace>
            <Button type="primary">Request new link</Button>
          </Link>
        }
      />
    );
  }

  if (isSuccess) {
    return (
      <Result
        status="success"
        title="Password reset successful"
        subTitle="You can now sign in with your new password."
        extra={
          <Link to="/login" replace>
            <Button type="primary">Continue to login</Button>
          </Link>
        }
      />
    );
  }

  return (
    <form
      onSubmit={formik.handleSubmit}
      noValidate
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 20,
      }}
    >
      {serverError && <Alert type="error" message={serverError} showIcon />}

      <div>
        <label
          htmlFor="password"
          style={{
            display: "block",
            marginBottom: 8,
            fontWeight: 500,
          }}
        >
          New password
        </label>

        <Input.Password
          id="password"
          name="password"
          size="large"
          autoComplete="new-password"
          prefix={<LockOutlined />}
          placeholder="Enter new password"
          value={formik.values.password}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          status={
            formik.touched.password && formik.errors.password
              ? "error"
              : undefined
          }
        />

        {formik.touched.password && formik.errors.password && (
          <Text type="danger">{formik.errors.password}</Text>
        )}
      </div>

      <div>
        <label
          htmlFor="confirmPassword"
          style={{
            display: "block",
            marginBottom: 8,
            fontWeight: 500,
          }}
        >
          Confirm password
        </label>

        <Input.Password
          id="confirmPassword"
          name="confirmPassword"
          size="large"
          autoComplete="new-password"
          prefix={<LockOutlined />}
          placeholder="Confirm new password"
          value={formik.values.confirmPassword}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          status={
            formik.touched.confirmPassword && formik.errors.confirmPassword
              ? "error"
              : undefined
          }
        />

        {formik.touched.confirmPassword && formik.errors.confirmPassword && (
          <Text type="danger">{formik.errors.confirmPassword}</Text>
        )}
      </div>

      <Button
        type="primary"
        htmlType="submit"
        size="large"
        block
        loading={isLoading || formik.isSubmitting}
      >
        Reset password
      </Button>

      <Link to="/forgot-password" style={{ textAlign: "center" }}>
        Request a new reset link
      </Link>
    </form>
  );
};
