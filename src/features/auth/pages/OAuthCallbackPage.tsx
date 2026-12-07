import { useEffect, useRef, useState } from "react";
import { Button, Result, Spin } from "antd";
import { useDispatch } from "react-redux";
import { useNavigate, useSearchParams } from "react-router-dom";

import { PATHS } from "@/router/path";

import { useRefreshMutation } from "../api/authApi";
import { setCredentials } from "../store/authSlice";
import { OAUTH_ERRORS } from "../constants/oauth.constants";

export const OAuthCallbackPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [searchParams] = useSearchParams();
  const [refresh] = useRefreshMutation();

  const initialized = useRef(false);

  const callbackError = searchParams.get("error");

  const [error, setError] = useState<string | null>(
    callbackError
      ? (OAUTH_ERRORS[callbackError] ?? OAUTH_ERRORS.authentication_failed)
      : null,
  );

  useEffect(() => {
    if (initialized.current || callbackError) {
      return;
    }

    initialized.current = true;

    const authenticate = async () => {
      try {
        const result = await refresh().unwrap();

        dispatch(
          setCredentials({
            user: result.user,
            accessToken: result.accessToken,
          }),
        );

        navigate(
          result.user.onboardingCompletedAt
            ? PATHS.APP.DASHBOARD
            : PATHS.APP.ONBOARDING,
          { replace: true },
        );
      } catch {
        setError(OAUTH_ERRORS.authentication_failed);
      }
    };

    void authenticate();
  }, [callbackError, dispatch, navigate, refresh]);

  if (error) {
    return (
      <div className="flex min-h-dvh items-center justify-center p-6">
        <Result
          status="error"
          title="Authentication failed"
          subTitle={error}
          extra={
            <Button
              type="primary"
              onClick={() => navigate(PATHS.AUTH.LOGIN, { replace: true })}
            >
              Back to login
            </Button>
          }
        />
      </div>
    );
  }

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-4">
      <Spin size="large" />

      <h2 className="text-xl font-semibold">Signing you in...</h2>

      <p className="text-sm text-gray-500">
        Please wait while we complete your authentication.
      </p>
    </div>
  );
};
