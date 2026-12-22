import { App, Button, Card, Empty, List, Skeleton, Alert, Tag } from "antd";
import dayjs from "dayjs";
import {
  useGetPlannerReadinessQuery,
  useDeletePlannerReadinessMutation,
} from "../../api/plannerStatisticsApi";
export function ReadinessHistory({ today }: { today: string }) {
  const q = useGetPlannerReadinessQuery({
    from: dayjs(today).subtract(29, "day").format("YYYY-MM-DD"),
    to: dayjs(today).add(1, "day").format("YYYY-MM-DD"),
  });
  const [remove, r] = useDeletePlannerReadinessMutation();
  const { modal } = App.useApp();
  return (
    <Card title="Readiness history · 30 days">
      {q.isError ? (
        <Alert
          type="error"
          title="Could not load history"
          action={<Button onClick={() => q.refetch()}>Retry</Button>}
        />
      ) : !q.currentData ? (
        <Skeleton active />
      ) : !q.currentData.items.length ? (
        <Empty description="No check-ins" />
      ) : (
        <List
          dataSource={q.currentData.items}
          renderItem={(item) => (
            <List.Item
              actions={[
                <Button
                  key="delete"
                  danger
                  type="text"
                  disabled={r.isLoading}
                  onClick={() =>
                    modal.confirm({
                      title: "Delete check-in?",
                      onOk: () => remove({ date: item.date }).unwrap(),
                    })
                  }
                >
                  Delete
                </Button>,
              ]}
            >
              <div>
                {item.date} · {Math.round(item.score)}% <Tag>{item.level}</Tag>
                <div>
                  Energy {item.energy}/5 · Sleep {item.sleepQuality}/5 · Stress{" "}
                  {item.stress}/5 · Soreness {item.soreness}/5
                </div>
                {item.notes && <div>{item.notes}</div>}
              </div>
            </List.Item>
          )}
        />
      )}
    </Card>
  );
}
