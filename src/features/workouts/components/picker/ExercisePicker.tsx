import { useEffect, useState } from "react";
import {
  Modal,
  Input,
  Checkbox,
  Button,
  Pagination,
  Segmented,
  Spin,
  Empty,
  Alert,
  Typography,
} from "antd";
import { Search, Dumbbell } from "lucide-react";

import { useLanguage } from "@/features/language/hooks/useLanguage";
import { useGetExercisesQuery } from "@/features/exercises/api/exercisesApi";

import type { ExerciseListItem } from "@/features/exercises/types/exercise.types";

interface ExercisePickerProps {
  open: boolean;
  maxSelection: number;
  onClose: () => void;
  onSelect: (exercises: ExerciseListItem[]) => void;
}

type ExerciseScope = "ALL" | "FAVORITES" | "CUSTOM";

const PAGE_SIZE = 10;

export function ExercisePicker({
  open,
  maxSelection,
  onClose,
  onSelect,
}: ExercisePickerProps) {
  const { language } = useLanguage();

  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [scope, setScope] = useState<ExerciseScope>("ALL");
  const [page, setPage] = useState(1);

  const [selected, setSelected] = useState<
    Record<string, ExerciseListItem>
  >({});

  const selectedCount = Object.keys(selected).length;

  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedSearch(search.trim());
      setPage(1);
    }, 300);

    return () => clearTimeout(timeout);
  }, [search]);

  const {
    currentData,
    isFetching,
    isError,
    refetch,
  } = useGetExercisesQuery(
    {
      language,
      search: debouncedSearch || undefined,
      favoritesOnly: scope === "FAVORITES" || undefined,
      customOnly: scope === "CUSTOM" || undefined,
      visibility: "ACTIVE",
      page,
      limit: PAGE_SIZE,
    },
    { skip: !open },
  );

  const toggleExercise = (exercise: ExerciseListItem) => {
    setSelected((previous) => {
      const next = { ...previous };

      if (next[exercise.id]) {
        delete next[exercise.id];
      } else if (Object.keys(next).length < maxSelection) {
        next[exercise.id] = exercise;
      }

      return next;
    });
  };

  const handleSubmit = () => {
    onSelect(Object.values(selected));
    onClose();
  };

  return (
    <Modal
      open={open}
      title="Add exercises"
      width={680}
      onCancel={onClose}
      footer={[
        <Button key="cancel" onClick={onClose}>
          Cancel
        </Button>,
        <Button
          key="add"
          type="primary"
          disabled={!selectedCount}
          onClick={handleSubmit}
        >
          Add exercises ({selectedCount})
        </Button>,
      ]}
    >
      <div className="flex flex-col gap-4 py-3">
        <Input
          allowClear
          size="large"
          prefix={<Search size={17} />}
          placeholder="Search exercises..."
          maxLength={100}
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <Segmented<ExerciseScope>
          block
          value={scope}
          options={[
            { label: "All exercises", value: "ALL" },
            { label: "Favorites", value: "FAVORITES" },
            { label: "My exercises", value: "CUSTOM" },
          ]}
          onChange={(value) => {
            setScope(value);
            setPage(1);
          }}
        />

        <Typography.Text type="secondary">
          {selectedCount} selected
        </Typography.Text>

        <Spin spinning={isFetching}>
          <div className="flex max-h-[420px] min-h-40 flex-col gap-2 overflow-y-auto">
            {isError ? (
              <Alert
                type="error"
                message="Unable to load exercises"
                action={
                  <Button size="small" onClick={() => refetch()}>
                    Retry
                  </Button>
                }
              />
            ) : !currentData?.items.length && !isFetching ? (
              <Empty description="No exercises found" />
            ) : (
              currentData?.items.map((exercise) => {
                const checked = Boolean(selected[exercise.id]);

                return (
                  <Checkbox
                    key={exercise.id}
                    checked={checked}
                    disabled={
                      !checked && selectedCount >= maxSelection
                    }
                    onChange={() => toggleExercise(exercise)}
                    className="!m-0 w-full rounded-xl border border-gray-200 p-3 dark:border-neutral-700"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-gray-100 dark:bg-neutral-800">
                        {exercise.thumbnailUrl ? (
                          <img
                            src={exercise.thumbnailUrl}
                            alt={exercise.name}
                            loading="lazy"
                            className="size-full object-contain"
                          />
                        ) : (
                          <Dumbbell size={22} />
                        )}
                      </div>

                      <div className="flex min-w-0 flex-col">
                        <Typography.Text strong>
                          {exercise.name}
                        </Typography.Text>

                        <Typography.Text
                          type="secondary"
                          className="text-xs"
                        >
                          {exercise.primaryMuscles
                            .map(({ name }) => name)
                            .join(", ")}
                        </Typography.Text>
                      </div>
                    </div>
                  </Checkbox>
                );
              })
            )}
          </div>
        </Spin>

        <Pagination
          size="small"
          current={page}
          pageSize={PAGE_SIZE}
          total={currentData?.meta.total ?? 0}
          showSizeChanger={false}
          onChange={setPage}
          className="self-center"
        />
      </div>
    </Modal>
  );
}