import { Button, Result } from "antd";
import { generatePath, useNavigate } from "react-router-dom";

import { PATHS } from "@/router/path";
import { useLanguage } from "@/features/language/hooks/useLanguage";

import { RoutinesPageHeader } from "../components/routines/RoutinesPageHeader";
import { RoutineStats } from "../components/routines/RoutineStats";
import { RoutineToolbar } from "../components/routines/RoutineToolbar";
import { RoutineList } from "../components/routines/RoutineList";
import { RoutineListSkeleton } from "../components/routines/RoutineListSkeleton";

import { useRoutines } from "../hooks/useRoutines";

export function RoutinesPage() {
  const navigate = useNavigate();
  const { language } = useLanguage();

  const {
    routines,
    allRoutines,
    total,
    filteredTotal,
    search,
    setSearch,
    sort,
    setSort,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useRoutines(language);

  const handleCreate = () => {
    navigate(PATHS.APP.ROUTINE_CREATE);
  };

  const handleOpen = (id: string) => {
    navigate(
      generatePath(PATHS.APP.ROUTINE_DETAILS, { id }),
    );
  };

  return (
    <main className="mx-auto flex w-full max-w-7xl flex-col gap-6">
      <RoutinesPageHeader onCreate={handleCreate} />

      {isError ? (
        <Result
          status="error"
          title="Unable to load routines"
          subTitle="Something went wrong. Please try again."
          extra={
            <Button
              type="primary"
              onClick={() => refetch()}
            >
              Try again
            </Button>
          }
        />
      ) : (
        <>
          {!isLoading && (
            <RoutineStats routines={allRoutines} />
          )}

          <RoutineToolbar
            search={search}
            sort={sort}
            total={total}
            filteredTotal={filteredTotal}
            isFetching={isFetching}
            onSearchChange={setSearch}
            onSortChange={setSort}
          />

          {isLoading || (isFetching && !allRoutines.length) ? (
            <RoutineListSkeleton />
          ) : (
            <RoutineList
              routines={routines}
              hasSearch={Boolean(search.trim())}
              onOpen={handleOpen}
              onCreate={handleCreate}
              onClearSearch={() => setSearch("")}
            />
          )}
        </>
      )}
    </main>
  );
}