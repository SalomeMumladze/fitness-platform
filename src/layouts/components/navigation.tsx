import type { MenuProps } from "antd";

import { DashboardOutlined, SettingOutlined } from "@ant-design/icons";
import { Dumbbell } from "lucide-react";

import { PATHS } from "@/router/path";

export const navigationItems: MenuProps["items"] = [
  {
    key: PATHS.APP.DASHBOARD,
    icon: <DashboardOutlined />,
    label: "Dashboard",
  },
  {
    key: PATHS.APP.SETTINGS,
    label: "Settings",
    icon: <SettingOutlined />,
  },
  {
    key: PATHS.APP.EXERCISES,
    label: "Exercises",
    icon: <SettingOutlined />,
  },
  {
    key: "exercises",
    label: "Exercises",
    icon: <Dumbbell size={20} strokeWidth={1.8} />,
  },
  {
    type: "divider",
  },
];
