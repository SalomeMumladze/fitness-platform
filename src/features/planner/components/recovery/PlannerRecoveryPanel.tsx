import { useState } from "react";
import {
  Alert,
  App,
  Button,
  Card,
  Empty,
  Form,
  Input,
  InputNumber,
  Progress,
  Segmented,
  Skeleton,
  Tag,
  Typography,
  theme,
} from "antd";
import dayjs from "dayjs";
import {
  useGetPlannerMuscleLoadQuery,
  useGetPlannerRecoveryQuery,
  useGetPlannerReadinessEntryQuery,
  useSavePlannerReadinessMutation,
} from "../../api/plannerStatisticsApi";
import type { PlannerReadinessPayload } from "../../types/planner-statistics.types";

const metrics = [
  { key: "energy", label: "Energy", hint: "1 = exhausted · 5 = energetic" },
  {
    key: "sleepQuality",
    label: "Sleep quality",
    hint: "1 = poor · 5 = excellent",
  },
  { key: "soreness", label: "Muscle soreness", hint: "1 = none · 5 = severe" },
  { key: "stress", label: "Stress", hint: "1 = low · 5 = high" },
] as const;

function ReadinessForm({
  today,
  initial,
}: {
  today: string;
  initial: PlannerReadinessPayload;
}) {
  const { message } = App.useApp();
  const [save, { isLoading }] = useSavePlannerReadinessMutation();
  return (
    <Form<PlannerReadinessPayload>
      layout="vertical"
      initialValues={initial}
      onFinish={async (values) => {
        try {
          await save({
            ...values,
            date: today,
            sleepHours: values.sleepHours ?? null,
            notes: values.notes?.trim() || null,
          }).unwrap();
          message.success("Readiness saved");
        } catch {
          message.error("Unable to save readiness");
        }
      }}
    >
      <div className="grid gap-x-4 sm:grid-cols-2">
        {metrics.map((metric) => (
          <Form.Item
            key={metric.key}
            name={metric.key}
            label={metric.label}
            extra={metric.hint}
            rules={[{ required: true }]}
          >
            <Segmented block options={[1, 2, 3, 4, 5]} />
          </Form.Item>
        ))}
      </div>
      <Form.Item name="sleepHours" label="Sleep hours (optional)">
        <InputNumber min={0} max={24} step={0.5} className="!w-full" />
      </Form.Item>
      <Form.Item name="notes" label="Notes (optional)">
        <Input.TextArea rows={2} maxLength={5000} showCount />
      </Form.Item>
      <Button type="primary" htmlType="submit" loading={isLoading}>
        Save check-in
      </Button>
    </Form>
  );
}

export function PlannerRecoveryPanel({
  today,
  showMuscleLoad = true,
  showRecovery = true,
}: {
  today: string;
  showMuscleLoad?: boolean;
  showRecovery?: boolean;
}) {
  const { token } = theme.useToken();
  const [days, setDays] = useState(7);
  const [mode, setMode] = useState("completed");
  const range = {
    from: dayjs(today)
      .subtract(days - 1, "day")
      .format("YYYY-MM-DD"),
    to: dayjs(today).add(1, "day").format("YYYY-MM-DD"),
  };
  const load = useGetPlannerMuscleLoadQuery(range, { skip: !showMuscleLoad });
  const recovery = useGetPlannerRecoveryQuery(undefined, {
    skip: !showRecovery,
  });
  const readiness = useGetPlannerReadinessEntryQuery(
    { date: today },
    { skip: !showRecovery },
  );
  const items = [...(load.currentData?.items ?? [])].sort((a, b) =>
    mode === "completed"
      ? b.completedLoad - a.completedLoad
      : b.plannedLoad - a.plannedLoad,
  );
  return (
    <section className="space-y-4" aria-label="Muscle load and recovery">
      {showMuscleLoad && (
        <Card
          title="Muscle load"
          extra={
            <Segmented
              size="small"
              value={days}
              onChange={setDays}
              options={[
                { label: "7 days", value: 7 },
                { label: "30 days", value: 30 },
              ]}
            />
          }
        >
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <Typography.Text type="secondary">
              Primary sets + 0.5 × secondary sets
            </Typography.Text>
            <Segmented
              value={mode}
              onChange={setMode}
              options={[
                { label: "Completed", value: "completed" },
                { label: "Planned", value: "planned" },
              ]}
            />
          </div>
          {load.isError ? (
            <Alert
              type="error"
              title="Unable to load muscle activity"
              action={
                <Button onClick={() => void load.refetch()}>Retry</Button>
              }
            />
          ) : !load.currentData ? (
            <Skeleton active />
          ) : (
            <>
              <div className="mb-4 grid grid-cols-2 gap-3">
                <div>
                  <Typography.Text type="secondary">
                    Muscles trained
                  </Typography.Text>
                  <Typography.Title level={3} className="!m-0">
                    {load.currentData.trainedMuscles}
                  </Typography.Title>
                </div>
                <div>
                  <Typography.Text type="secondary">
                    Muscles planned
                  </Typography.Text>
                  <Typography.Title level={3} className="!m-0">
                    {load.currentData.plannedMuscles}
                  </Typography.Title>
                </div>
              </div>
              <div className="max-h-96 space-y-3 overflow-y-auto">
                {items
                  .filter((item) =>
                    mode === "completed"
                      ? item.completedLoad > 0
                      : item.plannedLoad > 0,
                  )
                  .map((item) => (
                    <div key={item.muscleId}>
                      <div className="flex justify-between gap-2">
                        <Typography.Text strong>{item.name}</Typography.Text>
                        <Typography.Text>
                          {mode === "completed"
                            ? item.completedLoad
                            : item.plannedLoad}{" "}
                          weighted sets
                        </Typography.Text>
                      </div>
                      <Progress
                        percent={
                          mode === "completed"
                            ? item.completedIntensity
                            : item.plannedIntensity
                        }
                        showInfo={false}
                        strokeColor={token.colorPrimary}
                      />
                      <Typography.Text type="secondary" className="!text-xs">
                        {mode === "completed"
                          ? item.completedPrimarySets
                          : item.plannedPrimarySets}{" "}
                        primary ·{" "}
                        {mode === "completed"
                          ? item.completedSecondarySets
                          : item.plannedSecondarySets}{" "}
                        secondary sets
                      </Typography.Text>
                    </div>
                  ))}
              </div>
              {!items.some((item) =>
                mode === "completed"
                  ? item.completedLoad > 0
                  : item.plannedLoad > 0,
              ) && <Empty description="No muscle activity in this period" />}
              <Typography.Text type="secondary" className="!text-xs">
                Bars show relative load, not a safe training limit.
              </Typography.Text>
            </>
          )}
        </Card>
      )}
      {showRecovery && (
        <div className="grid min-w-0 gap-4 xl:grid-cols-2">
          <Card title="Recovery estimate">
            <Alert
              type="info"
              showIcon
              title="Time-based estimate, not a medical assessment"
              description="Actual recovery varies with training intensity, sleep and individual factors."
              className="mb-4"
            />
            {recovery.isError ? (
              <Alert
                type="error"
                title="Unable to load recovery"
                action={
                  <Button onClick={() => void recovery.refetch()}>Retry</Button>
                }
              />
            ) : !recovery.currentData ? (
              <Skeleton active />
            ) : (
              <>
                <div className="mb-4 flex flex-wrap gap-2">
                  <Tag color="orange">
                    {recovery.currentData.summary.recovering} recovering
                  </Tag>
                  <Tag color="green">
                    {recovery.currentData.summary.estimatedReady} estimated
                    ready
                  </Tag>
                  <Tag>{recovery.currentData.summary.unknown} unknown</Tag>
                </div>
                <div className="max-h-96 space-y-3 overflow-y-auto">
                  {[...recovery.currentData.items]
                    .sort(
                      (a, b) =>
                        (a.estimatedRecoveryPercent ?? 101) -
                        (b.estimatedRecoveryPercent ?? 101),
                    )
                    .map((item) => (
                      <div key={item.muscleId}>
                        <div className="flex flex-wrap justify-between gap-2">
                          <Typography.Text strong>{item.name}</Typography.Text>
                          <Typography.Text type="secondary">
                            {item.hoursSinceTraining === null
                              ? "No recent data"
                              : `${Math.round(item.hoursSinceTraining)}h since training`}
                          </Typography.Text>
                        </div>
                        {item.estimatedRecoveryPercent === null ? (
                          <Tag>Unknown</Tag>
                        ) : (
                          <Progress
                            percent={Math.round(item.estimatedRecoveryPercent)}
                            strokeColor={
                              item.status === "ESTIMATED_READY"
                                ? token.colorSuccess
                                : token.colorWarning
                            }
                          />
                        )}
                      </div>
                    ))}
                </div>
              </>
            )}
          </Card>
          <Card
            title="Daily readiness"
            extra={
              <Typography.Text type="secondary">
                {dayjs(today).format("MMM D")}
              </Typography.Text>
            }
          >
            {readiness.isError ? (
              <Alert
                type="error"
                title="Unable to load check-in"
                action={
                  <Button onClick={() => void readiness.refetch()}>
                    Retry
                  </Button>
                }
              />
            ) : readiness.currentData === undefined ? (
              <Skeleton active />
            ) : (
              <>
                {readiness.currentData && (
                  <div className="mb-4">
                    <Typography.Text type="secondary">
                      Readiness score
                    </Typography.Text>
                    <Progress
                      percent={Math.round(readiness.currentData.score)}
                      strokeColor={token.colorPrimary}
                    />
                    <Tag>{readiness.currentData.level}</Tag>
                  </div>
                )}
                <ReadinessForm
                  key={`${today}:${readiness.currentData?.updatedAt ?? "new"}`}
                  today={today}
                  initial={
                    readiness.currentData ?? {
                      date: today,
                      energy: 3,
                      sleepQuality: 3,
                      soreness: 3,
                      stress: 3,
                    }
                  }
                />
              </>
            )}
          </Card>
        </div>
      )}
    </section>
  );
}
