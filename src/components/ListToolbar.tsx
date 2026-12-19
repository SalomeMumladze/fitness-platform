import type { ReactNode } from "react";

import { Badge, Button, Input } from "antd";
import { Search, SlidersHorizontal, RotateCcw } from "lucide-react";

import { ViewSwitcher } from "./ViewSwitcher";
import { FilterPopover } from "./FilterPopover";

import { useLanguage } from "@/features/language/hooks/useLanguage";
import { COMMON_TRANSLATIONS } from "@/languages/constants/common.translations";

import type { ListView } from "@/shared/types/view.types";

interface ToolbarFilter {
  open: boolean;
  count: number;
  content: ReactNode;
  submitLabel?: string;

  onOpenChange: (open: boolean) => void;
  onSubmit: () => void;
  onReset: () => void;
}

interface ListToolbarProps {
  search: string;
  view: ListView;
  total: number;
  isFetching: boolean;

  searchPlaceholder?: string;
  singularLabel: string;
  pluralLabel: string;

  onSearchChange: (value: string) => void;
  onViewChange: (view: ListView) => void;

  filter?: ToolbarFilter;
  sortContent?: ReactNode;
}

export const ListToolbar = ({
  search,
  view,
  total,
  isFetching,

  searchPlaceholder,
  singularLabel,
  pluralLabel,

  onSearchChange,
  onViewChange,

  filter,
  sortContent,
}: ListToolbarProps) => {
  const { language } = useLanguage();

  const t = COMMON_TRANSLATIONS[language];
  const locale = language === "KA" ? "ka-GE" : "en-US";

  const resultLabel =
    language === "KA" || total === 1 ? singularLabel : pluralLabel;

  return (
    <div className="space-y-4">
      <div className="flex min-w-0 items-center gap-2">
        <Input
          size="large"
          prefix={<Search size={18} className="text-slate-400" />}
          aria-label={searchPlaceholder ?? t.search}
          placeholder={searchPlaceholder ?? t.search}
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          allowClear
          maxLength={100}
          className="min-w-0 flex-1"
        />
        {filter && (
          <Badge count={filter.count}>
            <FilterPopover
              open={filter.open}
              onOpenChange={filter.onOpenChange}
              onReset={filter.onReset}
              onSubmit={filter.onSubmit}
              submitLabel={filter.submitLabel ?? t.showResults}
              trigger={
                <div className="flex flex-wrap gap-2">
                  <Button
                    size="large"
                    type="primary"
                    aria-label={t.filters}
                    aria-expanded={filter.open}
                    icon={<SlidersHorizontal size={18} />}
                  >
                    <span className="hidden sm:inline">{t.filters}</span>
                  </Button>
                </div>
              }
            >
              {filter.content}
            </FilterPopover>
          </Badge>
        )}
        {filter && (
          <Button
            size="large"
            disabled={filter.count === 0}
            aria-label={t.resetFilters}
            icon={<RotateCcw size={18} />}
            onClick={filter.onReset}
          >
            <span className="hidden sm:inline">{t.resetFilters}</span>
          </Button>
        )}
      </div>

      {/* Results and display controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span
            aria-live="polite"
            className="whitespace-nowrap text-sm text-slate-500"
          >
            <span className="font-semibold text-slate-900">
              {total.toLocaleString(locale)}
            </span>{" "}
            {resultLabel}
          </span>

          {isFetching && (
            <span
              role="status"
              className="flex items-center gap-2 text-xs text-slate-400"
            >
              <span
                aria-hidden="true"
                className="
                  size-3 animate-spin rounded-full
                  border-2 border-slate-200 border-t-blue-600
                "
              />

              <span className="sr-only lg:not-sr-only">{t.updating}</span>
            </span>
          )}
        </div>

        <div className="ml-auto flex items-center gap-3">
          {sortContent && (
            <>
              {sortContent}

              <div aria-hidden="true" className="h-6 w-px bg-slate-200" />
            </>
          )}

          <ViewSwitcher value={view} onChange={onViewChange} />
        </div>
      </div>
    </div>
  );
};
