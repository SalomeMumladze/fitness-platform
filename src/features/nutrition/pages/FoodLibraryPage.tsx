import { useState } from "react";

import { Alert, Button, Pagination } from "antd";

import { generatePath, useLocation, useNavigate } from "react-router-dom";

import { PATHS } from "@/router/path";

import { useScrollRestoration } from "@/shared/hooks/useScrollRestoration";

import { useFoods } from "../hooks/useFoods";

import { FoodList } from "../components/FoodList";
import { FoodListSkeleton } from "../components/FoodListSkeleton";
import { FoodFilters } from "../components/FoodFilters";
import { FilterDrawer } from "@/components/FilterDrawer";

import { ListToolbar } from "@/components/ListToolbar";
import { Plus } from "lucide-react";

import { CustomFoodModal } from "../components/custom/CustomFoodModal";

export const FoodLibraryPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [customFoodOpen, setCustomFoodOpen] = useState(false);

  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);

  const {
    language,
    foods,
    pagination,

    filters,
    activeFilterCount,
    updateFilters,
    resetFilters,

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

  const showSkeleton = isLoading || (isFetching && !pagination);

  // Restore the library scroll position.
  const { saveScrollPosition } = useScrollRestoration({
    key: `${location.pathname}${location.search}`,
    enabled: !showSkeleton && !isError && !isFetching,
    containerId: "app-scroll-container",
  });

  // Save the current library position before opening details.
  const handleFoodClick = (id: string) => {
    saveScrollPosition();

    navigate(generatePath(PATHS.APP.FOOD_DETAILS, { id }), {
      state: {
        from: `${location.pathname}${location.search}`,
      },
    });
  };

  return (
    <section className="space-y-6">
      {/* Page heading */}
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
        activeFilterCount={activeFilterCount}
        isFetching={isFetching}
        searchPlaceholder="Search foods..."
        singularLabel="food"
        pluralLabel="foods"
        onSearchChange={setSearch}
        onViewChange={setView}
        onOpenFilters={() => setIsFilterDrawerOpen(true)}
        onReset={resetFilters}
      />

      {/* Desktop filters */}
      <div className="hidden md:block">
        <FoodFilters
          language={language}
          filters={filters}
          onChange={updateFilters}
        />
      </div>

      {/* Mobile filters */}
      <FilterDrawer
        open={isFilterDrawerOpen}
        onClose={() => setIsFilterDrawerOpen(false)}
        onReset={resetFilters}
        submitLabel="Show foods"
      >
        <FoodFilters
          language={language}
          filters={filters}
          onChange={updateFilters}
          vertical
        />
      </FilterDrawer>

      {/* Error and loading states */}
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

      {/* Server-side pagination */}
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
