import {
  Alert,
  Button,
  Card,
  DatePicker,
  Drawer,
  Skeleton,
  Space,
  Tag,
  Typography,
} from "antd";
import dayjs from "dayjs";
import { label } from "../../constants/planner-program.constants";
import type { TrainingProgramsController } from "../../hooks/useTrainingPrograms";
export function ProgramDetailsDrawer({
  controller,
  today,
  timezone,
}: {
  controller: TrainingProgramsController;
  today: string;
  timezone?: string;
}) {
  const {
    details,
    detail,
    setDetail,
    start,
    setStart,
    busy,
    run,
    enroll,
    confirm,
    publish,
    archive,
    remove,
  } = controller;
  return (
    <>
      <Drawer
        title={details.currentData?.name ?? "Program details"}
        open={!!detail}
        onClose={() => setDetail(null)}
        size="large"
      >
        {details.isFetching ? (
          <Skeleton active />
        ) : details.isError ? (
          <Alert type="error" title="Could not load program" />
        ) : (
          details.currentData &&
          (() => {
            const p = details.currentData;
            return (
              <div className="space-y-4">
                <Typography.Paragraph>{p.description}</Typography.Paragraph>
                <Space wrap>
                  <Tag>{label(p.status)}</Tag>
                  <Tag>{p.durationWeeks} weeks</Tag>
                </Space>
                {p.status === "PUBLISHED" && (
                  <Card size="small" title="Start this program">
                    <Space wrap>
                      <DatePicker
                        allowClear={false}
                        value={dayjs(start)}
                        disabledDate={(d) => d.format("YYYY-MM-DD") < today}
                        onChange={(d) => {
                          if (d) setStart(d.format("YYYY-MM-DD"));
                        }}
                      />
                      <Button
                        type="primary"
                        loading={busy}
                        onClick={() =>
                          void run(
                            () =>
                              enroll({
                                id: p.id,
                                data: { startDate: start, timezone },
                              }).unwrap(),
                            "Program added to calendar",
                          )
                        }
                      >
                        Start program
                      </Button>
                    </Space>
                  </Card>
                )}
                <Space wrap>
                  {p.status === "DRAFT" && (
                    <Button
                      type="primary"
                      disabled={busy}
                      onClick={() =>
                        confirm("Publish program?", () =>
                          publish(p.id).unwrap(),
                        )
                      }
                    >
                      Publish
                    </Button>
                  )}
                  {p.status !== "ARCHIVED" && (
                    <Button
                      disabled={busy}
                      onClick={() =>
                        confirm("Archive program?", () =>
                          archive(p.id).unwrap(),
                        )
                      }
                    >
                      Archive
                    </Button>
                  )}
                  {!p.enrollmentCount && (
                    <Button
                      danger
                      disabled={busy}
                      onClick={() =>
                        confirm("Delete program?", async () => {
                          await remove(p.id).unwrap();
                          setDetail(null);
                        })
                      }
                    >
                      Delete
                    </Button>
                  )}
                </Space>
                {p.phases.map((ph) => (
                  <Card size="small" key={ph.id} title={ph.name}>
                    Weeks {ph.startWeek}–{ph.endWeek}{" "}
                    {ph.isDeload && <Tag>Deload</Tag>}
                  </Card>
                ))}
                {Array.from({ length: p.durationWeeks }, (_, i) => (
                  <Card size="small" key={i} title={`Week ${i + 1}`}>
                    {p.workouts
                      .filter((w) => w.weekNumber === i + 1)
                      .sort((a, b) => a.weekday - b.weekday)
                      .map((w) => (
                        <div
                          key={w.id}
                          className="flex justify-between gap-2 py-2"
                        >
                          <Typography.Text>
                            {w.weekday}.{" "}
                            {w.title || w.routine?.name || "Rest day"}
                          </Typography.Text>
                          <Typography.Text type="secondary">
                            {w.scheduledTime}{" "}
                            {w.estimatedDurationMinutes
                              ? `${w.estimatedDurationMinutes} min`
                              : ""}
                          </Typography.Text>
                        </div>
                      ))}
                  </Card>
                ))}
              </div>
            );
          })()
        )}
      </Drawer>
    </>
  );
}
