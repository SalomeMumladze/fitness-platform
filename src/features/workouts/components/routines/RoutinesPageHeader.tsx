import { Button, Typography } from "antd";
import { Plus } from "lucide-react";

interface RoutinesPageHeaderProps {
  onCreate: () => void;
}

export function RoutinesPageHeader({ onCreate }: RoutinesPageHeaderProps) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-4">
      <div>
        <Typography.Title level={2} className="!mb-1">
          My Routines
        </Typography.Title>

        <Typography.Text type="secondary">
          Create, organize and manage your workout routines.
        </Typography.Text>
      </div>

      <Button
        type="primary"
        size="large"
        icon={<Plus size={18} />}
        onClick={onCreate}
      >
        Create routine
      </Button>
    </header>
  );
}
