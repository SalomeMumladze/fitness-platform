import { useState } from "react";
import { useFormik } from "formik";
import { Link } from "react-router-dom";
import { Alert, Button, Input, Result, Typography } from "antd";
import { ArrowLeftOutlined, MailOutlined } from "@ant-design/icons";

import { useForgotPasswordMutation } from "@/features/auth/api/authApi";
import { validateForgotPassword } from "@/features/auth/utils/validateForgotPassword";
import type { ForgotPasswordFormValues } from "@/features/auth/types/auth.types";

const { Text } = Typography;

export const ForgotPasswordForm = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [serverError, setServerError] = useState("");

  const [forgotPassword, { isLoading }] = useForgotPasswordMutation();

  const formik = useFormik<ForgotPasswordFormValues>({
    initialValues: {
      email: "",
    },

    validate: validateForgotPassword,

    onSubmit: async (values) => {
      setServerError("");

      try {
        await forgotPassword({
          email: values.email.trim().toLowerCase(),
        }).unwrap();

        setIsSubmitted(true);
      } catch {
        setServerError("Unable to process your request. Please try again.");
      }
    },
  });

  if (isSubmitted) {
    return (
      <Result
        status="success"
        title="Check your email"
        subTitle="If an account exists, a password reset link will be sent to your email address."
        extra={
          <Link to="/login" replace>
            <Button type="primary">Back to login</Button>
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
          htmlFor="email"
          style={{
            display: "block",
            marginBottom: 8,
            fontWeight: 500,
          }}
        >
          Email address
        </label>

        <Input
          id="email"
          name="email"
          type="email"
          size="large"
          autoComplete="email"
          prefix={<MailOutlined />}
          placeholder="Enter your email"
          value={formik.values.email}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          status={
            formik.touched.email && formik.errors.email ? "error" : undefined
          }
        />

        {formik.touched.email && formik.errors.email && (
          <Text type="danger">{formik.errors.email}</Text>
        )}
      </div>

      <Button
        type="primary"
        htmlType="submit"
        size="large"
        block
        loading={isLoading || formik.isSubmitting}
      >
        Send reset link
      </Button>

      <Link to="/login" style={{ textAlign: "center" }}>
        <ArrowLeftOutlined /> Back to login
      </Link>
    </form>
  );
};
