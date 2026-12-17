import { Modal } from "antd";

import { ExerciseMediaForm } from "./ExerciseMediaForm";

interface ExerciseMediaModalProps {
  open: boolean;
  exerciseId: string;
  exerciseName: string;
  onClose: () => void;
}

export const ExerciseMediaModal = ({
  open,
  exerciseId,
  exerciseName,
  onClose,
}: ExerciseMediaModalProps) => {
  return (
    <Modal
      open={open}
      title="Manage exercise media"
      onCancel={onClose}
      footer={null}
      width={600}
      destroyOnHidden
      maskClosable={false}
    >
      <p className="mb-5 text-sm text-gray-500">{exerciseName}</p>

      <ExerciseMediaForm
        key={exerciseId}
        exerciseId={exerciseId}
        onSuccess={onClose}
        onCancel={onClose}
      />
    </Modal>
  );
};
