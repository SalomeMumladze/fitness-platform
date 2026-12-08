import { useState } from "react";

import { Button, InputNumber, Select, Checkbox } from "antd";

import { FilterOutlined, DownOutlined, UpOutlined } from "@ant-design/icons";

import { FoodCategories } from "./FoodCategories";

import { PREPARATION_OPTIONS } from "../constants/food.constants";
import { Heart } from "lucide-react";

import type {
  Language,
  FoodFilters as FilterValues,
} from "../types/food.types";

interface FoodFiltersProps {
  language: Language;
  filters: FilterValues;
  onChange: (values: Partial<FilterValues>) => void;
  vertical?: boolean;
}

export const FoodFilters = ({
  language,
  filters,
  onChange,
  vertical = false,
}: FoodFiltersProps) => {
  const [advancedOpen, setAdvancedOpen] = useState(false);

  const advancedFilterCount = [
    filters.maxCalories !== undefined,
    filters.minProtein !== undefined,
    filters.maxCarbohydrates !== undefined,
    filters.maxFat !== undefined,
  ].filter(Boolean).length;

  const showAdvanced = vertical || advancedOpen || advancedFilterCount > 0;

  const layout = vertical
    ? "flex flex-col gap-4"
    : "grid grid-cols-2 gap-4 xl:grid-cols-4";

  return (
    <div className="space-y-4">
      {/* Basic filters */}
      <div className={layout}>
        <div className="space-y-2">
          <span className="block text-sm font-medium">Category</span>

          <FoodCategories
            language={language}
            selectedCategory={filters.category}
            onChange={(category) =>
              onChange({
                category: category ?? "ALL",
              })
            }
          />
        </div>

        <div className="space-y-2">
          <span className="block text-sm font-medium">Preparation</span>

          <Select
            className="w-full"
            options={PREPARATION_OPTIONS}
            value={filters.preparation}
            onChange={(preparation) => onChange({ preparation })}
          />
        </div>

        <div className="space-y-2">
          <span className="block text-sm font-medium">Sort by</span>

          <Select
            className="w-full"
            value={filters.sortBy}
            options={[
              { label: "Recently added", value: "createdAt" },
              { label: "Calories", value: "calories" },
              { label: "Protein", value: "protein" },
              { label: "Carbohydrates", value: "carbohydrates" },
              { label: "Fat", value: "fat" },
            ]}
            onChange={(sortBy) => onChange({ sortBy })}
          />
        </div>

        <div className="space-y-2">
          <span className="block text-sm font-medium">Sort order</span>

          <Select
            className="w-full"
            value={filters.sortOrder}
            options={[
              { label: "Ascending", value: "asc" },
              { label: "Descending", value: "desc" },
            ]}
            onChange={(sortOrder) => onChange({ sortOrder })}
          />
        </div>
        <Checkbox
          checked={filters.favoritesOnly ?? false}
          onChange={(event) =>
            onChange({
              favoritesOnly: event.target.checked,
            })
          }
          className="flex items-center"
        >
          <span className="inline-flex items-center gap-2">
            <Heart size={16} />
            Favorite foods only
          </span>
        </Checkbox>
        <Checkbox
          checked={filters.customOnly ?? false}
          onChange={(event) =>
            onChange({
              customOnly: event.target.checked,
            })
          }
        >
          My custom foods
        </Checkbox>
      </div>

      {/* Advanced filter toggle */}
      {!vertical && (
        <Button
          type="text"
          icon={<FilterOutlined />}
          aria-expanded={showAdvanced}
          disabled={advancedFilterCount > 0}
          onClick={() => setAdvancedOpen((value) => !value)}
        >
          Advanced filters
          {advancedFilterCount > 0 && <span>({advancedFilterCount})</span>}
          {showAdvanced ? <UpOutlined /> : <DownOutlined />}
        </Button>
      )}

      {/* Nutritional filters */}
      {showAdvanced && (
        <div className={layout}>
          <div className="space-y-2">
            <span className="block text-sm font-medium">Max calories</span>

            <InputNumber
              min={0}
              suffix="kcal"
              className="w-full!"
              value={filters.maxCalories}
              onChange={(value) =>
                onChange({ maxCalories: value ?? undefined })
              }
            />
          </div>

          <div className="space-y-2">
            <span className="block text-sm font-medium">Min protein</span>

            <InputNumber
              min={0}
              suffix="g"
              className="w-full!"
              value={filters.minProtein}
              onChange={(value) => onChange({ minProtein: value ?? undefined })}
            />
          </div>

          <div className="space-y-2">
            <span className="block text-sm font-medium">Max carbohydrates</span>

            <InputNumber
              min={0}
              suffix="g"
              className="w-full!"
              value={filters.maxCarbohydrates}
              onChange={(value) =>
                onChange({
                  maxCarbohydrates: value ?? undefined,
                })
              }
            />
          </div>

          <div className="space-y-2">
            <span className="block text-sm font-medium">Max fat</span>

            <InputNumber
              min={0}
              suffix="g"
              className="w-full!"
              value={filters.maxFat}
              onChange={(value) => onChange({ maxFat: value ?? undefined })}
            />
          </div>
        </div>
      )}
    </div>
  );
};
