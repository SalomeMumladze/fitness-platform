import { Select, Typography } from "antd";
import { LayoutGrid } from "lucide-react";

import { useGetFoodCategoriesQuery } from "../api/food.api";
import { FoodCategoryIcon } from "./FoodCategoryIcon";

import type { Language } from "../types/food.types";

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
  const {
    currentData: categories = [],
    isFetching,
    isError,
  } = useGetFoodCategoriesQuery(language);

  const options = [
    {
      label: language === "KA" ? "ყველა კატეგორია" : "All categories",
      value: "ALL",
    },

    ...categories.map((category) => ({
      label: category.name,
      value: category.slug,
    })),
  ];

  const categoryMap = new Map(
    categories.map((category) => [category.slug, category]),
  );

  const numberFormatter = new Intl.NumberFormat(
    language === "KA" ? "ka-GE" : "en-US",
  );

  return (
    <Select
      showSearch
      optionFilterProp="label"
      className="w-full"
      placeholder="Select category"
      value={selectedCategory}
      options={options}
      loading={isFetching}
      status={isError ? "error" : undefined}
      onChange={onChange}
      optionRender={(option) => {
        const category = categoryMap.get(String(option.value));

        return (
          <div className="flex items-center gap-2">
            {category ? (
              <FoodCategoryIcon category={category} size={18} />
            ) : (
              <LayoutGrid size={18} />
            )}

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
