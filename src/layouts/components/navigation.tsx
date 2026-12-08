import type { MenuProps } from "antd";

import {
  DashboardOutlined,
  SettingOutlined,
  UserAddOutlined,
} from "@ant-design/icons";
import { Dumbbell } from "lucide-react";

import { PATHS } from "@/router/path";

export const navigationItems: MenuProps["items"] = [
  {
    key: PATHS.APP.DASHBOARD,
    icon: <DashboardOutlined />,
    label: "Dashboard",
  },
  {
    key: PATHS.APP.EXERCISES,
    label: "Exercises",
    icon: <Dumbbell size={16} />,
  },
  {
    type: "divider",
  },
  {
    key: PATHS.APP.PROFILE,
    label: "Profile",
    icon: <UserAddOutlined />,
  },
  {
    key: PATHS.APP.SETTINGS,
    label: "Settings",
    icon: <SettingOutlined />,
  },
];
