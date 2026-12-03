import { useState } from "react";
import { useFormik } from "formik";
import { Link, useNavigate } from "react-router-dom";
import { Alert, Button, Checkbox, Divider, Input } from "antd";

import {
  ArrowRightOutlined,
  LockOutlined,
  MailOutlined,
} from "@ant-design/icons";

import { validateLogin } from "@/features/auth/utils/validateLogin";
import type { LoginFormValues } from "@/features/auth/schemas/login.schema";
import { AuthFormField } from "../AuthFormField";

import { useLoginMutation } from "@/features/auth/api/authApi";
import { useAppDispatch } from "@/app/hooks";
import { setCredentials } from "@/features/auth/store/authSlice";

import type { ApiError } from "@/features/auth/types/auth.types";

const initialValues: LoginFormValues = {
  email: "salomemumladze775@gmail.com",
  password: "Password/123@",
  rememberMe: false,
};

export function LoginForm() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const [serverError, setServerError] = useState<string | null>(null);

  const [login, { isLoading }] = useLoginMutation();

  const formik = useFormik<LoginFormValues>({
    initialValues,
    validate: validateLogin,
    validateOnBlur: true,
    validateOnChange: true,

    onSubmit: async (values) => {
      setServerError(null);

      try {
        const response = await login({
          email: values.email.trim().toLowerCase(),
          password: values.password,
        }).unwrap();

        dispatch(
          setCredentials({
            user: response.user,
            accessToken: response.accessToken,
          }),
        );

        navigate("/dashboard", { replace: true });
      } catch (error) {
        const apiError = error as {
          status?: number | string;
          data?: ApiError;
        };

        if (apiError.status === 401) {
          setServerError("Invalid email or password.");
          return;
        }

        if (apiError.status === 429) {
          setServerError("Too many login attempts. Please try again later.");
          return;
        }

        if (
          apiError.status === "FETCH_ERROR" ||
          apiError.status === "TIMEOUT_ERROR"
        ) {
          setServerError("Unable to connect to the server. Please try again.");
          return;
        }

        const message = apiError.data?.message;

        setServerError(
          Array.isArray(message)
            ? message.join(". ")
            : message || "Login failed. Please try again.",
        );
      }
    },
  });

  const isSubmitting = isLoading || formik.isSubmitting;

  const getFieldError = (name: keyof LoginFormValues): string | undefined => {
    if (!formik.touched[name] && formik.submitCount === 0) {
      return undefined;
    }

    const error = formik.errors[name];

    return typeof error === "string" ? error : undefined;
  };

  return (
    <div className="mx-auto w-full">
      {serverError && (
        <Alert
          type="error"
          showIcon
          title={serverError}
          closable
          onClose={() => setServerError(null)}
          className="mb-6! rounded-xl!"
        />
      )}

      <form noValidate onSubmit={formik.handleSubmit}>
        <AuthFormField
          label="Email address"
          error={getFieldError("email")}
          required
        >
          <Input
            id="email"
            name="email"
            type="email"
            size="large"
            placeholder="you@example.com"
            prefix={<MailOutlined className="mr-2 text-accent!" />}
            autoComplete="email"
            value={formik.values.email}
            onChange={(event) => {
              setServerError(null);
              formik.handleChange(event);
            }}
            onBlur={formik.handleBlur}
            disabled={isSubmitting}
            status={getFieldError("email") ? "error" : undefined}
            aria-invalid={!!getFieldError("email")}
          />
        </AuthFormField>

        <AuthFormField
          label="Password"
          error={getFieldError("password")}
          required
        >
          <Input.Password
            id="password"
            name="password"
            size="large"
            placeholder="Enter your password"
            prefix={<LockOutlined className="mr-2 text-accent!" />}
            autoComplete="current-password"
            value={formik.values.password}
            onChange={(event) => {
              setServerError(null);
              formik.handleChange(event);
            }}
            onBlur={formik.handleBlur}
            disabled={isSubmitting}
            status={getFieldError("password") ? "error" : undefined}
            aria-invalid={!!getFieldError("password")}
          />
        </AuthFormField>

        <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
          <Checkbox
            name="rememberMe"
            checked={formik.values.rememberMe}
            disabled={isSubmitting}
            onChange={(event) => {
              void formik.setFieldValue("rememberMe", event.target.checked);
            }}
          >
            <span className="text-sm text-slate-600">Remember me</span>
          </Checkbox>

          <Link to="/forgot-password" className="text-sm font-medium">
            Forgot password?
          </Link>
        </div>

        <Button
          type="primary"
          htmlType="submit"
          size="large"
          block
          loading={isSubmitting}
          disabled={isSubmitting}
          className="h-12! rounded-xl text-base font-semibold"
        >
          Sign in
          <ArrowRightOutlined />
        </Button>
      </form>

      <Divider className="my-4">
        <span className="text-xs font-medium text-slate-400">OR</span>
      </Divider>

      <div className="flex items-center justify-center gap-2">
        <Button
          size="large"
          block
          disabled={isSubmitting}
          className="rounded-xl! text-base! font-semibold!"
          icon={
            <img
              src="src/assets/img/facebook.png"
              alt="Facebook"
              className="mr-2 w-5 h-5"
            />
          }
        >
          Facebook
        </Button>

        <Button
          size="large"
          block
          disabled={isSubmitting}
          className="rounded-xl! text-base! font-semibold!"
          icon={
            <img
              src="src/assets/img/google.png"
              alt="Google"
              className="mr-2 w-5 h-5"
            />
          }
        >
          Google
        </Button>
      </div>

      <div className="text-center mt-6">
        <p className="text-sm text-slate-500">
          Don't have an account?{" "}
          <Link to="/register" className="font-semibold">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}
