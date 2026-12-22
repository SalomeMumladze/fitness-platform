import { useState } from "react";
import {
  App,
  Button,
  Card,
  Input,
  Segmented,
  Skeleton,
  Alert,
  Space,
} from "antd";
import {
  useGetPlannerNoteQuery,
  useSavePlannerNoteMutation,
  useDeletePlannerNoteMutation,
} from "../../api/plannerExtrasApi";
import type { PlannerNoteKey } from "../../types/planner-advanced.types";
function NoteEditor({
  entry,
  content,
}: {
  entry: PlannerNoteKey;
  content: string;
}) {
  const [value, setValue] = useState(content);
  const { message, modal } = App.useApp();
  const [save, s] = useSavePlannerNoteMutation();
  const [remove, r] = useDeletePlannerNoteMutation();
  return (
    <Space direction="vertical" className="!w-full">
      <Input.TextArea
        rows={5}
        maxLength={5000}
        showCount
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Training goals, reflections or adjustments"
      />
      <Space>
        <Button
          type="primary"
          loading={s.isLoading}
          disabled={r.isLoading || !value.trim() || value === content}
          onClick={async () => {
            try {
              await save({ ...entry, content: value.trim() }).unwrap();
              message.success("Note saved");
            } catch {
              message.error("Could not save note");
            }
          }}
        >
          Save note
        </Button>
        <Button
          danger
          disabled={!content || s.isLoading}
          loading={r.isLoading}
          onClick={() =>
            modal.confirm({
              title: "Delete note?",
              onOk: async () => {
                await remove(entry).unwrap();
                setValue("");
              },
            })
          }
        >
          Delete
        </Button>
      </Space>
    </Space>
  );
}
export function PlannerNotes({ date }: { date: string }) {
  const [scope, setScope] = useState<PlannerNoteKey["scope"]>("DAY");
  const entry = { scope, date };
  const query = useGetPlannerNoteQuery(entry);
  return (
    <Card
      title="Training notes"
      extra={
        <Segmented
          options={[
            { label: "Daily", value: "DAY" },
            { label: "Weekly", value: "WEEK" },
          ]}
          value={scope}
          onChange={setScope}
        />
      }
    >
      {query.isError ? (
        <Alert
          type="error"
          title="Could not load note"
          action={<Button onClick={() => query.refetch()}>Retry</Button>}
        />
      ) : query.currentData === undefined ? (
        <Skeleton active />
      ) : (
        <NoteEditor
          key={`${scope}:${date}:${query.currentData?.updatedAt ?? "new"}`}
          entry={entry}
          content={query.currentData?.content ?? ""}
        />
      )}
    </Card>
  );
}
