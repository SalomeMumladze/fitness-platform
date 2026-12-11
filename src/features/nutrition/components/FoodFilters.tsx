import { useState } from "react";
import { Button, InputNumber, Select, Checkbox } from "antd";
import { ChevronDown, ChevronUp, Heart, SlidersHorizontal } from "lucide-react";

import { FoodCategories } from "./FoodCategories";

import {
  PREPARATION_OPTIONS,
  FOOD_SOURCE_OPTIONS,
  FOOD_DATA_TYPE_OPTIONS,
  FOOD_SORT_SELECT_OPTIONS,
  FOOD_NUTRITION_RANGES,
} from "../constants/food.constants";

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

  const advancedFilterCount = FOOD_NUTRITION_RANGES.filter(
    ({ min, max }) => filters[min] !== undefined || filters[max] !== undefined,
  ).length;

  const showAdvanced = vertical || advancedOpen;

  const layout = vertical
    ? "flex flex-col gap-4"
    : "grid grid-cols-2 gap-4 xl:grid-cols-3";

  return (
    <div className="space-y-5">
      <div className={layout}>
        <div className="space-y-2">
          <span className="block text-sm font-medium">Category</span>

          <FoodCategories
            language={language}
            selectedCategory={filters.category}
            onChange={(category) => onChange({ category: category ?? "ALL" })}
          />
        </div>

        <div className="space-y-2">
          <span className="block text-sm font-medium">Food source</span>

          <Select
            className="w-full"
            value={filters.source}
            options={FOOD_SOURCE_OPTIONS}
            onChange={(source) => onChange({ source })}
          />
        </div>

        <div className="space-y-2">
          <span className="block text-sm font-medium">Food type</span>

          <Select
            className="w-full"
            value={filters.dataType}
            options={FOOD_DATA_TYPE_OPTIONS}
            onChange={(dataType) => onChange({ dataType })}
          />
        </div>

        <div className="space-y-2">
          <span className="block text-sm font-medium">Preparation</span>

          <Select
            className="w-full"
            value={filters.preparation}
            options={PREPARATION_OPTIONS}
            onChange={(preparation) => onChange({ preparation })}
          />
        </div>

        <div className="space-y-2">
          <span className="block text-sm font-medium">Sort by</span>

          <Select
            className="w-full"
            value={filters.sortBy}
            options={FOOD_SORT_SELECT_OPTIONS}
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
      </div>

      <div
        className={
          vertical ? "flex flex-col gap-3" : "flex flex-wrap items-center gap-5"
        }
      >
        <Checkbox
          checked={filters.favoritesOnly ?? false}
          onChange={(event) =>
            onChange({
              favoritesOnly: event.target.checked,
            })
          }
        >
          <span className="inline-flex items-center gap-2">
            <Heart size={15} />
            Favorites only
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

        <Checkbox
          checked={filters.verifiedOnly ?? false}
          onChange={(event) =>
            onChange({
              verifiedOnly: event.target.checked,
            })
          }
        >
          Verified foods only
        </Checkbox>
      </div>

      {!vertical && (
        <Button
          type="text"
          icon={<SlidersHorizontal size={16} />}
          aria-expanded={showAdvanced}
          onClick={() => setAdvancedOpen((value) => !value)}
        >
          Advanced filters
          {advancedFilterCount > 0 && <span>({advancedFilterCount})</span>}
          {showAdvanced ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </Button>
      )}

      {showAdvanced && (
        <div className="space-y-4 rounded-xl border border-gray-200 p-4">
          <div>
            <h4 className="font-semibold">Nutritional values</h4>

            <p className="text-xs text-gray-500">
              All values are calculated per 100 g.
            </p>
          </div>

          <div className={layout}>
            {FOOD_NUTRITION_RANGES.map(({ label, unit, min, max }) => (
              <div key={min} className="space-y-2">
                <span className="text-sm font-medium">
                  {label} ({unit})
                </span>

                <div className="grid grid-cols-2 gap-2">
                  <InputNumber
                    min={0}
                    max={filters[max]}
                    placeholder="Min"
                    aria-label={`Minimum ${label}`}
                    className="w-full!"
                    value={filters[min] ?? null}
                    onChange={(value) =>
                      onChange({
                        [min]: value ?? undefined,
                      })
                    }
                  />

                  <InputNumber
                    min={filters[min] ?? 0}
                    placeholder="Max"
                    aria-label={`Maximum ${label}`}
                    className="w-full!"
                    value={filters[max] ?? null}
                    onChange={(value) =>
                      onChange({
                        [max]: value ?? undefined,
                      })
                    }
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
