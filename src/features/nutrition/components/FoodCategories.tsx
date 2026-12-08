import { Select } from "antd";

import { useGetFoodCategoriesQuery } from "../api/food.api";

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
    />
  );
};
