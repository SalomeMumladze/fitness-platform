import { Alert, Button, Card, Empty, Skeleton, Space } from "antd";
import { useGetPlannerInsightsQuery } from "../../api/plannerExtrasApi";
import type { PlannerDateRange } from "../../types/planner.types";
import type { PlannerTab } from "../../types/planner-advanced.types";
export function PlannerInsights({
  range,
  onNavigate,
}: {
  range: PlannerDateRange;
  onNavigate: (tab: PlannerTab) => void;
}) {
  const q = useGetPlannerInsightsQuery(range);
  return (
    <Card title="Training insights">
      {q.isError ? (
        <Alert
          type="error"
          title="Could not load insights"
          action={<Button onClick={() => q.refetch()}>Retry</Button>}
        />
      ) : !q.currentData ? (
        <Skeleton active />
      ) : !q.currentData.enabled ? (
        <Empty description="Insights are disabled" />
      ) : !q.currentData.items.length ? (
        <Empty description="No recommendations for this period" />
      ) : (
        <Space direction="vertical" className="!w-full">
          {q.currentData.items.map((i) => (
            <Alert
              key={i.id}
              showIcon
              type={
                i.severity === "WARNING"
                  ? "warning"
                  : i.severity === "SUCCESS"
                    ? "success"
                    : "info"
              }
              title={i.title}
              description={i.description}
              action={
                i.action && (
                  <Button
                    size="small"
                    onClick={() =>
                      onNavigate(
                        i.action?.type === "OPEN_PROGRAM"
                          ? "programs"
                          : i.action?.type === "OPEN_CALENDAR"
                            ? "calendar"
                            : "analytics",
                      )
                    }
                  >
                    View
                  </Button>
                )
              }
            />
          ))}
        </Space>
      )}
    </Card>
  );
}
