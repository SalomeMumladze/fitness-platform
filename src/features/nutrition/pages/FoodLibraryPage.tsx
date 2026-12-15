import { useState } from "react";
import { Alert, Button, Pagination } from "antd";
import { Plus } from "lucide-react";
import { generatePath, useLocation, useNavigate } from "react-router-dom";

import { PATHS } from "@/router/path";
import { useScrollRestoration } from "@/shared/hooks/useScrollRestoration";
import { ListToolbar } from "@/components/ListToolbar";

import { useFoods } from "../hooks/useFoods";

import { FoodList } from "../components/FoodList";
import { FoodListSkeleton } from "../components/FoodListSkeleton";
import { FoodFilters } from "../components/FoodFilters";
import { CustomFoodModal } from "../components/custom/CustomFoodModal";

export const FoodLibraryPage = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [customFoodOpen, setCustomFoodOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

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

  const { saveScrollPosition } = useScrollRestoration({
    key: `${location.pathname}${location.search}`,
    enabled: !showSkeleton && !isError && !isFetching,
    containerId: "app-scroll-container",
  });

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
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Food Library
          </h1>

          <p className="text-sm text-slate-500">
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
      </header>

      {/* Search and filters */}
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
        onReset={resetFilters}
        isFilterOpen={isFilterOpen}
        onFilterOpenChange={setIsFilterOpen}
        filterContent={
          <FoodFilters
            language={language}
            filters={filters}
            onChange={updateFilters}
            vertical
          />
        }
      />

      {/* Food results */}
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

      {/* Custom food modal */}
      <CustomFoodModal
        open={customFoodOpen}
        onClose={() => setCustomFoodOpen(false)}
      />
    </section>
  );
};
