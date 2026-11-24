import { App as AntdApp, ConfigProvider } from "antd";
import { RouterProvider } from "react-router-dom";

import { router } from "@/router";
import { appTheme } from "@/theme";

export default function App() {
  return (
    <ConfigProvider
      theme={appTheme}
      form={{
        requiredMark: false,
      }}
    >
      <AntdApp>
        <RouterProvider router={router} />
      </AntdApp>
    </ConfigProvider>
  );
}
