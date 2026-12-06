import { Button, Dropdown, type MenuProps } from "antd";
import { ChevronDown, Globe } from "lucide-react";

import { LANGUAGES } from "../constants/language.constants";
import { useLanguage } from "../hooks/useLanguage";

import type { Language } from "../types/language.types";

export const LanguageSwitcher = () => {
  const { language, changeLanguage } = useLanguage();

  // Build available language options.
  const items: MenuProps["items"] = LANGUAGES.map((item) => ({
    key: item.value,
    label: (
      <div className="flex items-center gap-2">
        <span>{item.flag}</span>
        <span>{item.label}</span>
      </div>
    ),
  }));

  return (
    <Dropdown
      trigger={["click"]}
      placement="bottomRight"
      menu={{
        items,
        selectable: true,
        selectedKeys: [language],
        onClick: ({ key }) => changeLanguage(key as Language),
      }}
    >
      <Button type="text" aria-label="Change language">
        <Globe size={18} />

        <span>{language}</span>

        <ChevronDown size={14} />
      </Button>
    </Dropdown>
  );
};
