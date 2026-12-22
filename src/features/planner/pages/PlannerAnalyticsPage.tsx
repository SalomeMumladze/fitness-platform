import { ReadinessHistory } from "../components/extras/ReadinessHistory";
import { PlannerRecoveryPanel } from "../components/recovery/PlannerRecoveryPanel";
import { useGetPlannerSettingsQuery } from "../api/plannerExtrasApi";
import { useState } from "react";
import {
  Alert,
  Button,
  Card,
  Empty,
  Progress,
  Segmented,
  Skeleton,
  Typography,
  theme,
} from "antd";
import { CalendarCheck, Clock, Flame, Target } from "lucide-react";
import dayjs from "dayjs";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Legend,
} from "recharts";
import { useGetPlannerStatisticsQuery } from "../api/plannerStatisticsApi";
import { PlannerHeatmap } from "../components/analytics/PlannerHeatmap";

const duration = (seconds: number) =>
  `${Math.floor(seconds / 3600)}h ${Math.floor((seconds % 3600) / 60)}m`;

export function PlannerAnalyticsPage({ today }: { today: string }) {
  const { token } = theme.useToken();
  const { data: settings } = useGetPlannerSettingsQuery();
  const [days, setDays] = useState(30);
  const [group, setGroup] = useState("weekly");
  const range = {
    from: dayjs(today)
      .subtract(days - 1, "day")
      .format("YYYY-MM-DD"),
    to: dayjs(today).add(1, "day").format("YYYY-MM-DD"),
  };
  const {
    currentData: data,
    isFetching,
    isError,
    refetch,
  } = useGetPlannerStatisticsQuery(range);
  const chart = data
    ? (group === "weekly" ? data.weekly : data.monthly).map((item) => ({
        ...item,
        label: dayjs(item.period).isValid()
          ? dayjs(item.period).format(group === "weekly" ? "MMM D" : "MMM YYYY")
          : item.period,
      }))
    : [];
  return (
    <section className="min-w-0 space-y-4" aria-label="Workout analytics">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Typography.Title level={3} className="!m-0">
            Training overview
          </Typography.Title>
          <Typography.Text type="secondary">
            Understand your consistency and training habits.
          </Typography.Text>
        </div>
        <Segmented
          options={[
            { label: "30 days", value: 30 },
            { label: "90 days", value: 90 },
            { label: "1 year", value: 365 },
          ]}
          value={days}
          onChange={setDays}
        />
      </div>
      <Typography.Text type="secondary">
        {dayjs(range.from).format("MMM D, YYYY")} –{" "}
        {dayjs(today).format("MMM D, YYYY")}
        {isFetching && data ? " · Updating…" : ""}
      </Typography.Text>
      {isError ? (
        <Alert
          type="error"
          showIcon
          title="Unable to load analytics"
          action={<Button onClick={() => void refetch()}>Retry</Button>}
        />
      ) : !data ? (
        <Skeleton active paragraph={{ rows: 12 }} />
      ) : (
        <>
          <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
            {[
              {
                label: "Completed workouts",
                value: data.completed,
                detail: `${data.total} scheduled`,
                icon: CalendarCheck,
                color: token.colorSuccess,
              },
              {
                label: "Completion rate",
                value: `${data.completionRate}%`,
                detail: "Of scheduled workouts",
                icon: Target,
                color: token.colorPrimary,
              },
              {
                label: "Training time",
                value: duration(data.actualDurationSeconds),
                detail: "Linked completed sessions",
                icon: Clock,
                color: token.colorPrimary,
              },
              {
                label: "Current streak",
                value: `${data.currentStreak} days`,
                detail: `Best: ${data.longestStreak} days in period`,
                icon: Flame,
                color: token.colorWarning,
              },
            ].map((metric) => (
              <Card key={metric.label} styles={{ body: { padding: 16 } }}>
                <div className="flex items-center gap-2">
                  <metric.icon size={18} color={metric.color} />
                  <Typography.Text type="secondary">
                    {metric.label}
                  </Typography.Text>
                </div>
                <Typography.Title level={3} className="!my-2">
                  {metric.value}
                </Typography.Title>
                <Typography.Text type="secondary" className="!text-xs">
                  {metric.detail}
                </Typography.Text>
              </Card>
            ))}
          </div>
          <PlannerHeatmap items={data.heatmap} />
          <div className="grid min-w-0 gap-4 xl:grid-cols-[2fr_1fr]">
            <Card
              title="Workout consistency"
              extra={
                <Segmented
                  size="small"
                  options={[
                    { label: "Week", value: "weekly" },
                    { label: "Month", value: "monthly" },
                  ]}
                  value={group}
                  onChange={setGroup}
                />
              }
              className="min-w-0"
            >
              <div style={{ height: 280 }}>
                {data.total === 0 ? (
                  <Empty description="No scheduled workouts in this period" />
                ) : (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={chart}
                      margin={{ left: -20, right: 8, top: 8, bottom: 0 }}
                    >
                      <CartesianGrid
                        vertical={false}
                        stroke={token.colorBorderSecondary}
                        strokeDasharray="3 3"
                      />
                      <XAxis
                        dataKey="label"
                        tick={{ fill: token.colorTextSecondary, fontSize: 11 }}
                        tickLine={false}
                      />
                      <YAxis
                        allowDecimals={false}
                        tick={{ fill: token.colorTextSecondary, fontSize: 11 }}
                      />
                      <Tooltip
                        contentStyle={{
                          background: token.colorBgElevated,
                          borderColor: token.colorBorder,
                          color: token.colorText,
                        }}
                      />
                      <Legend />
                      <Bar
                        dataKey="total"
                        name="Scheduled"
                        fill={token.colorPrimaryBorder}
                        radius={[4, 4, 0, 0]}
                      />
                      <Bar
                        dataKey="completed"
                        name="Completed"
                        fill={token.colorSuccess}
                        radius={[4, 4, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                )}
              </div>
            </Card>
            <Card title="Schedule breakdown">
              <div className="space-y-4">
                {[
                  {
                    label: "Completed",
                    count: data.completed,
                    color: token.colorSuccess,
                  },
                  {
                    label: "Upcoming",
                    count: data.upcoming,
                    color: token.colorPrimary,
                  },
                  {
                    label: "In progress",
                    count: data.inProgress,
                    color: token.colorInfo,
                  },
                  {
                    label: "Missed",
                    count: data.missed,
                    color: token.colorError,
                  },
                  {
                    label: "Skipped",
                    count: data.skipped,
                    color: token.colorTextQuaternary,
                  },
                ].map((item) => (
                  <div key={item.label}>
                    <div className="flex justify-between">
                      <Typography.Text>{item.label}</Typography.Text>
                      <Typography.Text strong>{item.count}</Typography.Text>
                    </div>
                    <Progress
                      percent={
                        data.total
                          ? Math.round((item.count / data.total) * 100)
                          : 0
                      }
                      showInfo={false}
                      strokeColor={item.color}
                    />
                  </div>
                ))}
              </div>
              <Typography.Text type="secondary">
                Missed workouts are overdue scheduled workouts.
              </Typography.Text>
            </Card>
          </div>
          <Card title="Routine performance">
            {data.routines.length === 0 ? (
              <Empty description="No routine activity yet" />
            ) : (
              <div
                className="divide-y"
                style={{ borderColor: token.colorBorderSecondary }}
              >
                {[...data.routines]
                  .sort((a, b) => b.completed - a.completed)
                  .map((routine, i) => (
                    <div
                      key={routine.routineId ?? i}
                      className="flex flex-wrap items-center gap-3 py-3"
                    >
                      <div className="min-w-0 flex-1">
                        <Typography.Text strong>{routine.name}</Typography.Text>
                        <div>
                          <Typography.Text type="secondary">
                            {routine.completed} / {routine.total} completed ·{" "}
                            {duration(routine.actualDurationSeconds)}
                          </Typography.Text>
                        </div>
                      </div>
                      <div className="w-28">
                        <Progress
                          percent={routine.completionRate}
                          size="small"
                        />
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </Card>
        </>
      )}
      <PlannerRecoveryPanel
        today={today}
        showMuscleLoad={settings?.showMuscleLoad ?? true}
        showRecovery={settings?.showRecovery ?? true}
      />
      {(settings?.showRecovery ?? true) && <ReadinessHistory today={today} />}
    </section>
  );
}
