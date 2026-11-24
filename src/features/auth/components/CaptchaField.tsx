import { Turnstile, type TurnstileInstance } from "@marsidev/react-turnstile";
import { Alert, Typography } from "antd";
import type { RefObject } from "react";

interface CaptchaFieldProps {
  captchaRef: RefObject<TurnstileInstance | null>;
  error?: string;
  onVerify: (token: string) => void;
  onExpire: () => void;
  onError: () => void;
}

const siteKey = import.meta.env.VITE_TURNSTILE_SITE_KEY;

export function CaptchaField({
  captchaRef,
  error,
  onVerify,
  onExpire,
  onError,
}: CaptchaFieldProps) {
  if (!siteKey) {
    return <Alert type="warning" showIcon title="CAPTCHA is not configured" />;
  }

  return (
    <div className="mb-5 flex flex-col items-center gap-2">
      <div className="flex w-full justify-center">
        <Turnstile
          ref={captchaRef}
          siteKey={siteKey}
          options={{
            theme: "light",
            size: "flexible",
            appearance: "always",
          }}
          onSuccess={onVerify}
          onExpire={onExpire}
          onError={onError}
        />
      </div>

      {error && (
        <Typography.Text type="danger" className="text-center text-xs">
          {error}
        </Typography.Text>
      )}
    </div>
  );
}
