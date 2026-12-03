import { Menu } from "antd";
import { useLocation, useNavigate } from "react-router-dom";

import { navigationItems } from "./navigation";

interface NavigationMenuProps {
  collapsed?: boolean;
  onNavigate?: () => void;
}

export function NavigationMenu({
  collapsed = false,
  onNavigate,
}: NavigationMenuProps) {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const selectedKey = navigationItems?.find(
    (item) =>
      item &&
      "key" in item &&
      typeof item.key === "string" &&
      (pathname === item.key || pathname.startsWith(`${item.key}/`)),
  )?.key;

  return (
    <Menu
      mode="inline"
      inlineCollapsed={collapsed}
      items={navigationItems}
      selectedKeys={selectedKey ? [String(selectedKey)] : []}
      onClick={({ key }) => {
        navigate(key);
        onNavigate?.();
      }}
      style={{
        borderInlineEnd: 0,
        background: "transparent",
      }}
    />
  );
}
