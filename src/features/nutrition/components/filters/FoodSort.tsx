import { Button, Dropdown } from "antd";
import type { MenuProps } from "antd";

import {
  ArrowDownWideNarrow,
  ArrowUpNarrowWide,
  ChevronDown,
} from "lucide-react";

import {
  FOOD_SORT_OPTIONS,
  FOOD_SORT_ORDERS,
} from "../../constants/food.constants";

import { FOOD_TRANSLATIONS } from "../../constants/food.translations";

import type { Language, FoodFilters } from "../../types/food.types";

type FoodSortValues = Pick<FoodFilters, "sortBy" | "sortOrder">;

interface FoodSortProps extends FoodSortValues {
  language: Language;
  onChange: (values: Partial<FoodSortValues>) => void;
}

export const FoodSort = ({
  language,
  sortBy,
  sortOrder,
  onChange,
}: FoodSortProps) => {
  const t = FOOD_TRANSLATIONS[language];

  const SortIcon =
    sortOrder === "asc" ? ArrowUpNarrowWide : ArrowDownWideNarrow;

  const items: MenuProps["items"] = [
    {
      type: "group",
      label: t.sort.title,

      children: FOOD_SORT_OPTIONS.map((value) => ({
        key: `field:${value}`,
        label: t.sort[value],
        onClick: () => onChange({ sortBy: value }),
      })),
    },

    {
      type: "divider",
    },

    {
      type: "group",
      label: t.sort.order,

      children: FOOD_SORT_ORDERS.map((value) => ({
        key: `order:${value}`,
        label: t.sort[value],

        icon:
          value === "asc" ? (
            <ArrowUpNarrowWide size={16} />
          ) : (
            <ArrowDownWideNarrow size={16} />
          ),

        onClick: () => onChange({ sortOrder: value }),
      })),
    },
  ];

  return (
    <Dropdown
      trigger={["click"]}
      placement="bottomRight"
      menu={{
        items,
        selectable: true,
        multiple: true,
        selectedKeys: [`field:${sortBy}`, `order:${sortOrder}`],
      }}
    >
      <Button
        aria-label={`${t.sort.title}: ${t.sort[sortBy]}, ${t.sort[sortOrder]}`}
        icon={<SortIcon size={18} />}
        className="flex items-center gap-2"
      >
        <span className="hidden sm:inline">{t.sort[sortBy]}</span>

        <ChevronDown size={14} className="text-slate-400" />
      </Button>
    </Dropdown>
  );
};
