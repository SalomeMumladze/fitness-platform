import { Segmented } from "antd";
import { LayoutGrid, List } from "lucide-react";

import type { ListView } from "@/shared/types/view.types";

interface ViewSwitcherProps {
  value: ListView;
  onChange: (value: ListView) => void;
}

export const ViewSwitcher = ({ value, onChange }: ViewSwitcherProps) => {
  return (
    <Segmented<ListView>
      value={value}
      onChange={onChange}
      options={[
        {
          value: "grid",
          icon: <LayoutGrid size={18} aria-label="Grid view" />,
        },
        {
          value: "list",
          icon: <List size={18} aria-label="List view" />,
        },
      ]}
    />
  );
};
