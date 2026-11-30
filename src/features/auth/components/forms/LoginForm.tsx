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

const initialValues: LoginFormValues = {
  email: "",
  password: "",
  rememberMe: false,
};

export function LoginForm() {
  const navigate = useNavigate();

  const [serverError, setServerError] = useState<string | null>(null);

  const formik = useFormik<LoginFormValues>({
    initialValues,
    validate: validateLogin,
    validateOnBlur: true,
    validateOnChange: true,

    onSubmit: async (values) => {
      setServerError(null);
    },
  });

  const getFieldError = (name: keyof LoginFormValues): string | undefined => {
    if (!formik.touched[name] && formik.submitCount === 0) {
      return undefined;
    }

    const error = formik.errors[name];

    return typeof error === "string" ? error : undefined;
  };

  return (
    <div className="mx-auto w-full ">
      {serverError && (
        <Alert
          type="error"
          showIcon
          title={serverError}
          closable
          onClose={() => setServerError(null)}
          className="!mb-6 !rounded-xl"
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
            prefix={<MailOutlined className="mr-2 !text-accent" />}
            autoComplete="email"
            value={formik.values.email}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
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
            prefix={<LockOutlined className="mr-2 !text-accent" />}
            autoComplete="current-password"
            value={formik.values.password}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            status={getFieldError("password") ? "error" : undefined}
            aria-invalid={!!getFieldError("password")}
          />
        </AuthFormField>

        <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
          <Checkbox
            name="rememberMe"
            checked={formik.values.rememberMe}
            onChange={(event) => {
              void formik.setFieldValue("rememberMe", event.target.checked);
            }}
          >
            <span className="text-sm text-slate-600">Remember me</span>
          </Checkbox>

          <Link to="/forgot-password" className="text-sm font-medium ">
            Forgot password?
          </Link>
        </div>

        <Button
          type="primary"
          htmlType="submit"
          size="large"
          block
          loading={formik.isSubmitting}
          disabled={formik.isSubmitting}
          className="!h-12 !rounded-xl  !text-base !font-semibold "
        >
          Sign in
          <ArrowRightOutlined />
        </Button>
      </form>

      <Divider className="!my-4">
        <span className="text-xs font-medium text-slate-400">OR</span>
      </Divider>
      <div className="flex items-center justify-center gap-2">
        <Button
          size="large"
          block
          className=" rounded-xl! text-base! font-semibold!"
          icon={
            <img src="src/assets/img/facebook.png" className="mr-2 w-5 h-5" />
          }
        >
          Facebook
        </Button>
        <Button
          size="large"
          block
          className=" rounded-xl! text-base! font-semibold!"
          icon={<img src="/assets/img/google.png" alt="Google" />}
        >
          Google
        </Button>
      </div>
      <div className="text-center mt-6">
        <p className="text-sm text-slate-500">
          Don't have an account?{" "}
          <Link to="/register" className="font-semibold 0">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}
