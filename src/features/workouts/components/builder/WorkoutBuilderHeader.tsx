import { Button, Typography } from "antd";
import { ArrowLeft, Save } from "lucide-react";

interface WorkoutBuilderHeaderProps {
  isEditing: boolean;
  isSaving: boolean;
  onCancel: () => void;
  onSave: () => void;
}

export function WorkoutBuilderHeader({
  isEditing,
  isSaving,
  onCancel,
  onSave,
}: WorkoutBuilderHeaderProps) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-4">
      <div className="flex items-start gap-3">
        <Button
          type="text"
          size="large"
          disabled={isSaving}
          icon={<ArrowLeft size={20} />}
          onClick={onCancel}
          aria-label="Go back"
        />

        <div>
          <Typography.Title level={2} className="!mb-1">
            {isEditing ? "Edit routine" : "Create routine"}
          </Typography.Title>

          <Typography.Text type="secondary">
            Build your personalized workout routine.
          </Typography.Text>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button
          size="large"
          disabled={isSaving}
          onClick={onCancel}
        >
          Cancel
        </Button>

        <Button
          type="primary"
          size="large"
          loading={isSaving}
          icon={<Save size={17} />}
          onClick={onSave}
        >
          Save routine
        </Button>
      </div>
    </header>
  );
}