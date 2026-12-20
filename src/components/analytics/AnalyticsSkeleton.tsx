import { Card, Skeleton } from "antd";

export const AnalyticsSkeleton = () => {
  return (
    <div className="min-w-0 space-y-4">
      <Card className="!rounded-xl">
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3">
          {Array.from({ length: 6 }, (_, index) => (
            <div key={index} className="min-w-0 space-y-2">
              <Skeleton.Input active size="small" block />

              <Skeleton.Input active block />
            </div>
          ))}
        </div>
      </Card>

      <Card className="!rounded-xl">
        <div className="space-y-5">
          <Skeleton.Input active />

          <Skeleton.Button active block className="!h-64" />
        </div>
      </Card>
    </div>
  );
};
