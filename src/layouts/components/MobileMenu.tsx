import { useState } from "react";
import { Button, Drawer } from "antd";
import { MenuOutlined } from "@ant-design/icons";

import { AppLogo } from "./AppLogo";
import { NavigationMenu } from "./NavigationMenu";

export function MobileMenu() {
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <>
      <Button
        type="text"
        size="large"
        icon={<MenuOutlined />}
        aria-label="Open navigation menu"
        aria-expanded={open}
        onClick={() => setOpen(true)}
      />

      <Drawer
        title={<AppLogo />}
        placement="left"
        size={280}
        open={open}
        onClose={closeMenu}
        keyboard
        styles={{
          body: {
            padding: "12px 8px",
          },
        }}
      >
        <NavigationMenu onNavigate={closeMenu} />
      </Drawer>
    </>
  );
}
