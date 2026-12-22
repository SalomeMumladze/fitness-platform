import {
  Alert,
  Button,
  Card,
  Empty,
  Skeleton,
  Space,
  Tag,
  Typography,
} from "antd";
import { label } from "../../constants/planner-program.constants";
import type { TrainingProgramsController } from "../../hooks/useTrainingPrograms";
export function ProgramList({
  controller,
  today,
}: {
  controller: TrainingProgramsController;
  today: string;
}) {
  const { programs, busy, setDetail, setStart, openEditor, run, duplicate } =
    controller;
  return (
    <>
      {programs.isLoading ? (
        <Skeleton active />
      ) : programs.isError ? (
        <Alert
          type="error"
          title="Could not load programs"
          action={<Button onClick={programs.refetch}>Retry</Button>}
        />
      ) : !programs.data?.items.length ? (
        <Empty description="No programs found" />
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {programs.data.items.map((p) => (
            <Card key={p.id} className="!rounded-xl">
              <div className="flex justify-between gap-2">
                <Tag color={p.status === "PUBLISHED" ? "green" : "default"}>
                  {label(p.status)}
                </Tag>
                <Typography.Text type="secondary">
                  {label(p.difficulty)}
                </Typography.Text>
              </div>
              <Typography.Title level={4}>{p.name}</Typography.Title>
              <Typography.Paragraph ellipsis={{ rows: 2 }} type="secondary">
                {p.description || "Structured training plan"}
              </Typography.Paragraph>
              <div className="grid grid-cols-3 gap-2 mb-4">
                {[
                  [p.durationWeeks, "Weeks"],
                  [p.workoutCount, "Workouts"],
                  [p.phaseCount, "Phases"],
                ].map(([n, l]) => (
                  <div key={l}>
                    <Typography.Title level={4} className="!m-0">
                      {n}
                    </Typography.Title>
                    <Typography.Text type="secondary">{l}</Typography.Text>
                  </div>
                ))}
              </div>
              <Space wrap>
                <Button
                  type="primary"
                  onClick={() => {
                    setDetail(p.id);
                    setStart(today);
                  }}
                >
                  View program
                </Button>
                {p.status === "DRAFT" && !p.enrollmentCount && (
                  <Button onClick={() => openEditor(p)}>Edit</Button>
                )}
                <Button
                  disabled={busy}
                  onClick={() =>
                    void run(
                      () => duplicate({ id: p.id, data: {} }).unwrap(),
                      "Program duplicated",
                    )
                  }
                >
                  Duplicate
                </Button>
              </Space>
            </Card>
          ))}
        </div>
      )}
    </>
  );
}
