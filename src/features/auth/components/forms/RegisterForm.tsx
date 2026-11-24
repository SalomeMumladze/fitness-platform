import { useRef, useState } from "react";
import { useFormik } from "formik";

import { Alert, Button, Checkbox, Divider, Input, Typography } from "antd";

import {
  ArrowRightOutlined,
  CheckCircleFilled,
  LockOutlined,
  MailOutlined,
  UserOutlined,
} from "@ant-design/icons";

import type { TurnstileInstance } from "@marsidev/react-turnstile";

import { validateRegister } from "@/features/auth/utils/validateRegister";
import type { RegisterFormValues } from "@/features/auth/schemas/register.schema";

import { AuthFormField } from "../AuthFormField";
import { PasswordStrength } from "../PasswordStrength";
import { CaptchaField } from "../CaptchaField";

const initialValues: RegisterFormValues = {
  firstName: "",
  lastName: "",
  email: "",
  password: "",
  confirmPassword: "",
  acceptTerms: false,
  captchaToken: "",
};

export function RegisterForm() {
  const captchaRef = useRef<TurnstileInstance>(null);

  const [serverError, setServerError] = useState<string | null>(null);
  const [isRegistered] = useState(false);

  const formik = useFormik<RegisterFormValues>({
    initialValues,
    validate: validateRegister,
    validateOnBlur: true,
    validateOnChange: true,

    onSubmit: async () => {
      setServerError(null);

      setServerError(
        "Registration is not available yet. Please try again later.",
      );
    },
  });

  const getFieldError = (
    name: keyof RegisterFormValues,
  ): string | undefined => {
    if (!formik.touched[name] && formik.submitCount === 0) {
      return undefined;
    }

    const error = formik.errors[name];

    return typeof error === "string" ? error : undefined;
  };

  const handleCaptchaVerify = (token: string) => {
    void formik.setFieldValue("captchaToken", token, true);
  };

  const handleCaptchaExpire = () => {
    void formik.setFieldValue("captchaToken", "", false);
  };

  const handleCaptchaError = () => {
    void formik.setFieldValue("captchaToken", "", false);

    setServerError("Security verification failed. Please try again.");
  };

  if (isRegistered) {
    return (
      <div className="flex flex-col items-center py-12 text-center">
        <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full">
          <CheckCircleFilled className="text-5xl" />
        </div>

        <Typography.Title level={3}>
          Account created successfully!
        </Typography.Title>

        <Typography.Paragraph type="secondary">
          You're one step closer to reaching your fitness goals.
        </Typography.Paragraph>

        <Button
          type="primary"
          size="large"
          href="/login"
          className="mt-5! h-12! rounded-xl! px-8!"
        >
          Continue to sign in
          <ArrowRightOutlined />
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full">
      {serverError && (
        <Alert
          type="error"
          showIcon
          title={serverError}
          className="mb-6! rounded-xl!"
          closable
          onClose={() => setServerError(null)}
        />
      )}

      <form noValidate onSubmit={formik.handleSubmit} className="">
        <div className="grid grid-cols-1 gap-x-4 sm:grid-cols-2">
          <AuthFormField label="First name" error={getFieldError("firstName")}>
            <Input
              id="firstName"
              name="firstName"
              size="large"
              prefix={<UserOutlined className="mr-2 !text-accent" />}
              placeholder="John"
              autoComplete="given-name"
              value={formik.values.firstName}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              status={getFieldError("firstName") ? "error" : undefined}
              aria-invalid={!!getFieldError("firstName")}
            />
          </AuthFormField>

          <AuthFormField label="Last name" error={getFieldError("lastName")}>
            <Input
              id="lastName"
              name="lastName"
              size="large"
              prefix={<UserOutlined className="mr-2 !text-accent" />}
              placeholder="Doe"
              autoComplete="family-name"
              value={formik.values.lastName}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              status={getFieldError("lastName") ? "error" : undefined}
              aria-invalid={!!getFieldError("lastName")}
            />
          </AuthFormField>
        </div>

        <AuthFormField label="Email address" error={getFieldError("email")}>
          <Input
            id="email"
            name="email"
            type="email"
            size="large"
            prefix={<MailOutlined className="mr-2 !text-accent" />}
            placeholder="john@example.com"
            autoComplete="email"
            value={formik.values.email}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            status={getFieldError("email") ? "error" : undefined}
            aria-invalid={!!getFieldError("email")}
          />
        </AuthFormField>

        <AuthFormField label="Password" error={getFieldError("password")}>
          <div>
            <Input.Password
              id="password"
              name="password"
              size="large"
              prefix={<LockOutlined className="mr-2 !text-accent" />}
              placeholder="Create a strong password"
              autoComplete="new-password"
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              status={getFieldError("password") ? "error" : undefined}
              aria-invalid={!!getFieldError("password")}
            />

            <PasswordStrength password={formik.values.password} />
          </div>
        </AuthFormField>

        <AuthFormField
          label="Confirm password"
          error={getFieldError("confirmPassword")}
        >
          <Input.Password
            id="confirmPassword"
            name="confirmPassword"
            size="large"
            prefix={<LockOutlined className="mr-2 !text-accent" />}
            placeholder="Repeat your password"
            autoComplete="new-password"
            value={formik.values.confirmPassword}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            status={getFieldError("confirmPassword") ? "error" : undefined}
            aria-invalid={!!getFieldError("confirmPassword")}
          />
        </AuthFormField>

        <div className="mt-3! mb-6!">
          <Checkbox
            checked={formik.values.acceptTerms}
            onChange={(event) => {
              void formik.setFieldValue("acceptTerms", event.target.checked);
            }}
            onBlur={() => {
              void formik.setFieldTouched("acceptTerms", true);
            }}
          >
            <Typography.Text type="secondary" className="text-sm leading-6">
              I agree to the{" "}
              <Typography.Link
                href="/terms"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium"
              >
                Terms of Service
              </Typography.Link>{" "}
              and{" "}
              <Typography.Link
                href="/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium"
              >
                Privacy Policy
              </Typography.Link>
            </Typography.Text>
          </Checkbox>

          {getFieldError("acceptTerms") && (
            <Typography.Paragraph
              type="danger"
              className="mt-2! mb-0! text-xs!"
            >
              {getFieldError("acceptTerms")}
            </Typography.Paragraph>
          )}
        </div>

        <div className="mb-6">
          {/* <CaptchaField
            captchaRef={captchaRef}
            error={getFieldError("captchaToken")}
            onVerify={handleCaptchaVerify}
            onExpire={handleCaptchaExpire}
            onError={handleCaptchaError}
          /> */}
        </div>

        <Button
          type="primary"
          htmlType="submit"
          size="large"
          block
          loading={formik.isSubmitting}
          disabled={
            formik.isSubmitting || !import.meta.env.VITE_TURNSTILE_SITE_KEY
          }
          className="h-13! rounded-xl! text-base! font-semibold!"
        >
          Create my account
          <ArrowRightOutlined />
        </Button>
      </form>

      <Divider className="my-7!">
        <Typography.Text type="secondary" className="text-xs!">
          A MEMBER?
        </Typography.Text>
      </Divider>

      <div className="text-center">
        <Typography.Link href="/login" className="text-sm font-semibold">
          Sign in to your account
          <ArrowRightOutlined className="ml-2" />
        </Typography.Link>
      </div>
    </div>
  );
}
