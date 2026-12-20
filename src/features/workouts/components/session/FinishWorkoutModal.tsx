import { Alert, Modal, Statistic, Typography } from "antd";

import { Trophy } from "lucide-react";

import type { calculateSessionSummary } from "@/features/exercises/utils/calculateSessionSummary";

interface FinishWorkoutModalProps {
  open: boolean;
  name: string;
  duration: string;
  summary: ReturnType<typeof calculateSessionSummary>;

  loading: boolean;

  onClose: () => void;
  onConfirm: () => void;
}

export const FinishWorkoutModal = ({
  open,
  name,
  duration,
  summary,
  loading,
  onClose,
  onConfirm,
}: FinishWorkoutModalProps) => {
  const incompleteSets = summary.setCount - summary.completedSetCount;

  return (
    <Modal
      open={open}
      centered
      title="Finish workout"
      okText="Finish workout"
      cancelText="Keep training"
      confirmLoading={loading}
      closable={!loading}
      maskClosable={!loading}
      keyboard={!loading}
      cancelButtonProps={{ disabled: loading }}
      okButtonProps={{
        color: "green",
        variant: "solid",
        // disabled: !summary.completedSetCount,
      }}
      onCancel={onClose}
      onOk={onConfirm}
    >
      <div className="space-y-5 py-4">
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="rounded-full bg-green-500/10 p-5 text-green-500">
            <Trophy size={32} />
          </div>

          <Typography.Title level={4} className="!mb-0">
            Great workout!
          </Typography.Title>

          <Typography.Text type="secondary">{name}</Typography.Text>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Statistic title="Duration" value={duration} />

          <Statistic title="Volume" value={summary.totalVolume} suffix="kg" />

          <Statistic title="Completed sets" value={summary.completedSetCount} />

          <Statistic title="Exercises" value={summary.completedExerciseCount} />
        </div>

        <div className="grid gap-2">
          {summary.completedSetCount === 0 && (
            <Alert
              type="info"
              showIcon
              title="No completed sets"
              description="You can still finish this workout. Uncompleted sets will not count toward your workout statistics."
            />
          )}
          {incompleteSets > 0 && (
            <Alert
              type="warning"
              showIcon
              message={`${incompleteSets} incomplete sets`}
              description="Incomplete sets will not count toward your workout statistics."
            />
          )}
        </div>
      </div>
    </Modal>
  );
};
