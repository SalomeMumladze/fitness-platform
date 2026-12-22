import {
  Alert,
  Button,
  Card,
  Empty,
  Progress,
  Skeleton,
  Space,
  Tag,
  Typography,
} from "antd";
import { label } from "../../constants/planner-program.constants";
import type { TrainingProgramsController } from "../../hooks/useTrainingPrograms";
export function ProgramEnrollmentList({
  controller,
}: {
  controller: TrainingProgramsController;
}) {
  const { enrollments, busy, run, pause, resume, cancel, complete, confirm } =
    controller;
  return (
    <>
      <Typography.Title level={4} className="!mb-2">
        My enrollments
      </Typography.Title>
      {enrollments.isLoading ? (
        <Skeleton active />
      ) : enrollments.isError ? (
        <Alert
          type="error"
          title="Could not load enrollments"
          action={<Button onClick={enrollments.refetch}>Retry</Button>}
        />
      ) : !enrollments.data?.items.length ? (
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description="No enrolled programs yet"
        />
      ) : (
        <div className="grid gap-3 md:grid-cols-2">
          {enrollments.data.items.map((e) => (
            <Card key={e.id} size="small">
              <div className="flex justify-between gap-2">
                <Typography.Text strong>{e.program.name}</Typography.Text>
                <Tag>{label(e.status)}</Tag>
              </div>
              <Typography.Text type="secondary">
                {e.startDate} – {e.endDate}
              </Typography.Text>
              <Progress percent={e.progress.percentage} />
              <p>
                {e.progress.completed} / {e.progress.total} workouts completed ·{" "}
                {e.progress.skipped} skipped
              </p>
              <Space wrap>
                {e.status === "ACTIVE" && (
                  <>
                    <Button
                      disabled={busy}
                      onClick={() =>
                        void run(() => pause(e.id).unwrap(), "Program paused")
                      }
                    >
                      Pause
                    </Button>
                    <Button
                      disabled={
                        busy ||
                        e.progress.pending > 0 ||
                        e.progress.inProgress > 0
                      }
                      onClick={() =>
                        confirm("Complete program?", () =>
                          complete(e.id).unwrap(),
                        )
                      }
                    >
                      Complete
                    </Button>
                  </>
                )}
                {e.status === "PAUSED" && (
                  <Button
                    disabled={busy}
                    onClick={() =>
                      void run(() => resume(e.id).unwrap(), "Program resumed")
                    }
                  >
                    Resume
                  </Button>
                )}
                {["ACTIVE", "PAUSED"].includes(e.status) && (
                  <Button
                    danger
                    disabled={busy}
                    onClick={() =>
                      confirm("Cancel enrollment?", () => cancel(e.id).unwrap())
                    }
                  >
                    Cancel
                  </Button>
                )}
              </Space>
            </Card>
          ))}
        </div>
      )}
    </>
  );
}
