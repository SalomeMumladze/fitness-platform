import { Select, Typography } from "antd";

import { useGetFoodCategoriesQuery } from "@/features/nutrition/api/food.api";
import { FOOD_TRANSLATIONS } from "@/features/nutrition/constants/food.translations";

import { FoodCategoryIcon } from "./FoodCategoryIcon";

import type { Language } from "@/features/nutrition/types/food.types";

interface FoodCategoriesProps {
  language: Language;
  selectedCategory: string;
  onChange: (category: string) => void;
}

export const FoodCategories = ({
  language,
  selectedCategory,
  onChange,
}: FoodCategoriesProps) => {
  const t = FOOD_TRANSLATIONS[language];

  const {
    currentData: categories = [],
    isFetching,
    isError,
  } = useGetFoodCategoriesQuery(language);

  const options = categories.map(({ name, slug }) => ({
    label: name,
    value: slug,
  }));

  const categoryMap = new Map(
    categories.map((category) => [category.slug, category]),
  );

  const numberFormatter = new Intl.NumberFormat(
    language === "KA" ? "ka-GE" : "en-US",
  );

  return (
    <Select<string>
      className="w-full"
      aria-label={t.filters.category}
      placeholder={t.placeholders.category}
      value={
        selectedCategory === "ALL" ? undefined : selectedCategory || undefined
      }
      options={options}
      loading={isFetching}
      status={isError ? "error" : undefined}
      notFoundContent={isError ? t.common.loadError : t.common.noResults}
      onChange={(category) => onChange(category ?? "ALL")}
      showSearch={{ optionFilterProp: "label" }}
      allowClear
      optionRender={(option) => {
        const category = categoryMap.get(String(option.value));

        return (
          <div className="flex items-center gap-2">
            {category && <FoodCategoryIcon category={category} size={18} />}

            <span className="min-w-0 flex-1 truncate">{option.label}</span>

            {category?.foodCount !== undefined && (
              <Typography.Text type="secondary" className="text-xs">
                {numberFormatter.format(category.foodCount)}
              </Typography.Text>
            )}
          </div>
        );
      }}
    />
  );
};
