import type { MenuProps } from "antd";

import {
  DashboardOutlined,
  SettingOutlined,
  UserAddOutlined,
  AppleOutlined,
  ArrowLeftOutlined,
  CheckCircleFilled,
  ExportOutlined,
} from "@ant-design/icons";
import {
  Dumbbell,
  ClipboardList,
  PlayCircle,
  History,
  CalendarDays,
} from "lucide-react";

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
    key: PATHS.APP.ROUTINES,
    label: "My Routines",
    icon: <ClipboardList size={16} />,
  },
  {
    key: PATHS.APP.WORKOUT_ACTIVE,
    label: "Active Workout",
    icon: <PlayCircle size={18} />,
  },
  {
    key: PATHS.APP.PLANNER,
    label: "Planner",
    icon: <CalendarDays size={20} />,
  },
  {
    key: PATHS.APP.WORKOUT_HISTORY,
    label: "Workout History",
    icon: <History size={20} />,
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
  {
    key: PATHS.APP.FOOD_LIBRARY,
    icon: <AppleOutlined size={18} />,
    label: "Food Library",
  },
  {
    key: PATHS.APP.FOOD_DIARY,
    icon: <ArrowLeftOutlined size={18} />,
    label: "Food Diary",
    disabled: true,
  },
  {
    key: PATHS.APP.MEAL_PLANS,
    icon: <CheckCircleFilled size={18} />,
    label: "Meal Plans",
    disabled: true,
  },
  {
    key: PATHS.APP.RECIPES,
    icon: <ExportOutlined size={18} />,
    label: "Recipes",
    disabled: true,
  },
  {
    key: PATHS.APP.WATER_TRACKER,
    icon: <ExportOutlined size={18} />,
    label: "Water Tracker",
    disabled: true,
  },
  {
    key: PATHS.APP.SHOPPING_LIST,
    icon: <ExportOutlined size={18} />,
    label: "Shopping List",
    disabled: true,
  },
];
