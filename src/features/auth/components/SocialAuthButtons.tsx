import { Button, Divider } from "antd";
import { GoogleOutlined, FacebookFilled, AppleFilled } from "@ant-design/icons";

import { useSocialAuth } from "../hooks/useSocialAuth";

export const SocialAuthButtons = () => {
  const { authenticate } = useSocialAuth();

  return (
    <div className="w-full">
      <div className="flex flex-col gap-3">
        <Button
          block
          size="large"
          htmlType="button"
          icon={<GoogleOutlined />}
          onClick={() => authenticate("google")}
        >
          Continue with Google
        </Button>

        <Button
          block
          size="large"
          htmlType="button"
          icon={<FacebookFilled />}
          disabled
        >
          Continue with Facebook
        </Button>

        <Button
          block
          size="large"
          htmlType="button"
          icon={<AppleFilled />}
          disabled
        >
          Continue with Apple
        </Button>
      </div>

      <Divider plain>or continue with email</Divider>
    </div>
  );
};
