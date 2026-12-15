import { useState } from "react";

import { Alert, Button, Pagination } from "antd";
import { Plus } from "lucide-react";

import { generatePath, useLocation, useNavigate } from "react-router-dom";

import { PATHS } from "@/router/path";
import { ListToolbar } from "@/components/ListToolbar";
import { useScrollRestoration } from "@/shared/hooks/useScrollRestoration";

import { useFoods } from "@/features/nutrition/hooks/useFoods";

import { FoodList } from "@/features/nutrition/components/library/FoodList";
import { FoodListSkeleton } from "@/features/nutrition/components/library/FoodListSkeleton";
import { FoodFilters } from "@/features/nutrition/components/filters/FoodFilters";
import { CustomFoodModal } from "@/features/nutrition/components/custom/CustomFoodModal";
import { FoodSort } from "../components/filters/FoodSort";

export const FoodLibraryPage = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [customFoodOpen, setCustomFoodOpen] = useState(false);

  const {
    language,
    foods,
    pagination,

    filters,
    updateFilters,
    activeFilterCount,
    filterPanel,

    search,
    setSearch,

    view,
    setView,

    page,
    setPage,
    pageSize,

    isLoading,
    isFetching,
    isError,
    refetch,
  } = useFoods();

  const total = pagination?.total ?? 0;

  const currentPath = `${location.pathname}${location.search}`;

  const showSkeleton = isLoading || (isFetching && !pagination);

  const { saveScrollPosition } = useScrollRestoration({
    key: currentPath,
    enabled: !showSkeleton && !isError && !isFetching,
    containerId: "app-scroll-container",
  });

  const handleFoodClick = (id: string) => {
    saveScrollPosition();

    navigate(generatePath(PATHS.APP.FOOD_DETAILS, { id }), {
      state: {
        from: currentPath,
      },
    });
  };

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Food Library</h1>

          <p className="text-gray-500">
            Explore foods and nutritional information.
          </p>
        </div>

        <Button
          type="primary"
          icon={<Plus size={18} />}
          onClick={() => setCustomFoodOpen(true)}
        >
          Create food
        </Button>
      </div>

      <ListToolbar
        search={search}
        view={view}
        total={total}
        isFetching={isFetching}
        searchPlaceholder="Search foods..."
        singularLabel="food"
        pluralLabel="foods"
        onSearchChange={setSearch}
        onViewChange={setView}
        filter={{
          open: filterPanel.open,
          count: activeFilterCount,
          onOpenChange: filterPanel.onOpenChange,
          onSubmit: filterPanel.onSubmit,
          onReset: filterPanel.onReset,
          content: (
            <FoodFilters
              language={language}
              filters={filterPanel.draft}
              onChange={filterPanel.onChange}
            />
          ),
        }}
        sortContent={
          <FoodSort
            language={language}
            sortBy={filters.sortBy}
            sortOrder={filters.sortOrder}
            onChange={updateFilters}
          />
        }
      />

      {isError ? (
        <Alert
          type="error"
          showIcon
          title="Failed to load foods."
          action={
            <Button size="small" onClick={refetch}>
              Retry
            </Button>
          }
        />
      ) : showSkeleton ? (
        <FoodListSkeleton view={view} count={view === "grid" ? 12 : 8} />
      ) : (
        <div aria-busy={isFetching}>
          <FoodList foods={foods} view={view} onFoodClick={handleFoodClick} />
        </div>
      )}

      {!isError && total > pageSize && (
        <div className="flex justify-center">
          <Pagination
            current={page}
            pageSize={pageSize}
            total={total}
            onChange={setPage}
            showSizeChanger={false}
            disabled={isFetching}
            responsive
          />
        </div>
      )}

      <CustomFoodModal
        open={customFoodOpen}
        onClose={() => setCustomFoodOpen(false)}
      />
    </section>
  );
};
