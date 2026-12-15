import {
  Badge,
  Checkbox,
  Collapse,
  Divider,
  InputNumber,
  Select,
  Typography,
} from "antd";

import { ChartNoAxesColumn, Heart, Utensils } from "lucide-react";

import { FilterField } from "@/components/FilterField";

import { FoodCategories } from "./FoodCategories";

import {
  FOOD_PREPARATIONS,
  FOOD_SOURCES,
  FOOD_DATA_TYPES,
  FOOD_NUTRITION_RANGES,
} from "@/features/nutrition/constants/food.constants";

import { FOOD_TRANSLATIONS } from "@/features/nutrition/constants/food.translations";

import type {
  Language,
  FoodFilters as FilterValues,
} from "@/features/nutrition/types/food.types";

interface FoodFiltersProps {
  language: Language;
  filters: FilterValues;
  onChange: (values: Partial<FilterValues>) => void;
}

export const FoodFilters = ({
  language,
  filters,
  onChange,
}: FoodFiltersProps) => {
  const t = FOOD_TRANSLATIONS[language];

  const sourceOptions = FOOD_SOURCES.filter((value) => value !== "ALL").map(
    (value) => ({
      value,
      label: t.source[value],
    }),
  );

  const dataTypeOptions = FOOD_DATA_TYPES.filter(
    (value) => value !== "ALL",
  ).map((value) => ({
    value,
    label: t.dataType[value],
  }));

  const preparationOptions = FOOD_PREPARATIONS.filter(
    (value) => value !== "ALL",
  ).map((value) => ({
    value,
    label: t.preparation[value],
  }));

  const activeNutritionCount = FOOD_NUTRITION_RANGES.filter(
    ({ min, max }) => filters[min] !== undefined || filters[max] !== undefined,
  ).length;

  return (
    <div className="space-y-2">
      <div className="grid grid-cols-2 gap-x-4 gap-y-2">
        <FilterField label={t.filters.category}>
          <FoodCategories
            language={language}
            selectedCategory={filters.category}
            onChange={(category) => onChange({ category: category ?? "ALL" })}
          />
        </FilterField>

        <FilterField label={t.filters.source}>
          <Select<FilterValues["source"]>
            className="w-full"
            aria-label={t.filters.source}
            placeholder={t.placeholders.source}
            value={filters.source === "ALL" ? undefined : filters.source}
            options={sourceOptions}
            onChange={(source) => onChange({ source: source ?? "ALL" })}
            allowClear
          />
        </FilterField>

        <FilterField label={t.filters.dataType}>
          <Select<FilterValues["dataType"]>
            className="w-full"
            aria-label={t.filters.dataType}
            placeholder={t.placeholders.dataType}
            value={filters.dataType === "ALL" ? undefined : filters.dataType}
            options={dataTypeOptions}
            onChange={(dataType) => onChange({ dataType: dataType ?? "ALL" })}
            allowClear
          />
        </FilterField>

        <FilterField label={t.filters.preparation}>
          <Select<FilterValues["preparation"]>
            className="w-full"
            aria-label={t.filters.preparation}
            placeholder={t.placeholders.preparation}
            value={
              filters.preparation === "ALL" ? undefined : filters.preparation
            }
            options={preparationOptions}
            onChange={(preparation) =>
              onChange({ preparation: preparation ?? "ALL" })
            }
            allowClear
          />
        </FilterField>
      </div>

      <Divider className="my-3!" />

      <div className="flex flex-col gap-3">
        <Checkbox
          checked={filters.favoritesOnly}
          onChange={(event) =>
            onChange({
              favoritesOnly: event.target.checked,
            })
          }
        >
          <span className="inline-flex items-center gap-2 text-sm">
            <Heart size={15} className="text-slate-500" />

            {t.filters.favoritesOnly}
          </span>
        </Checkbox>

        <Checkbox
          checked={filters.customOnly}
          onChange={(event) =>
            onChange({
              customOnly: event.target.checked,
            })
          }
        >
          <span className="inline-flex items-center gap-2 text-sm">
            <Utensils size={15} className="text-slate-500" />

            {t.filters.customOnly}
          </span>
        </Checkbox>
      </div>

      <Divider />

      <Collapse
        size="small"
        defaultActiveKey={activeNutritionCount > 0 ? ["nutrition"] : []}
        items={[
          {
            key: "nutrition",

            label: (
              <div className="flex items-center gap-2">
                <ChartNoAxesColumn size={16} className="text-slate-500" />

                <span className="text-sm font-medium">
                  {t.filters.nutrition}
                </span>

                <Badge count={activeNutritionCount} />
              </div>
            ),

            children: (
              <div className="space-y-4">
                <Typography.Text type="secondary" className="block text-xs">
                  {t.filters.nutritionDescription}
                </Typography.Text>

                {FOOD_NUTRITION_RANGES.map(({ label, unit, min, max }) => {
                  const nutrientKey =
                    label.toLowerCase() as keyof typeof t.nutrients;

                  const nutrientLabel = t.nutrients[nutrientKey] ?? label;

                  const translatedUnit = t.units[unit];

                  return (
                    <FilterField
                      key={min}
                      label={`${nutrientLabel} (${translatedUnit})`}
                    >
                      <div className="grid grid-cols-2 gap-2">
                        <InputNumber
                          min={0}
                          max={filters[max]}
                          placeholder={t.placeholders.min}
                          aria-label={`${nutrientLabel} ${t.placeholders.min}`}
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
                          placeholder={t.placeholders.max}
                          aria-label={`${nutrientLabel} ${t.placeholders.max}`}
                          className="w-full!"
                          value={filters[max] ?? null}
                          onChange={(value) =>
                            onChange({
                              [max]: value ?? undefined,
                            })
                          }
                        />
                      </div>
                    </FilterField>
                  );
                })}
              </div>
            ),
          },
        ]}
      />
    </div>
  );
};
