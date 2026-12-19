import { Card, Skeleton } from "antd";

interface RoutineListSkeletonProps {
  count?: number;
}

export function RoutineListSkeleton({ count = 6 }: RoutineListSkeletonProps) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: count }, (_, index) => (
        <Card key={index}>
          <div className="flex flex-col gap-4">
            <Skeleton.Avatar active size={48} shape="square" />

            <Skeleton active paragraph={{ rows: 2 }} />

            <Skeleton.Button active block style={{ height: 80 }} />

            <Skeleton.Button active block />
          </div>
        </Card>
      ))}
    </div>
  );
}
