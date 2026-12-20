import { Card, Skeleton } from "antd";

export const WorkoutHistorySkeleton = () => {
  return (
    <div className="space-y-4">
      <Skeleton.Input active size="small" />

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        {Array.from({ length: 4 }, (_, index) => (
          <Card
            key={index}
            className="!rounded-xl"
            styles={{ body: { padding: 16 } }}
          >
            <div className="space-y-4">
              <Skeleton
                active
                avatar={{ shape: "square", size: 44 }}
                paragraph={{ rows: 1 }}
              />

              <div className="grid grid-cols-3 gap-2">
                {Array.from({ length: 3 }, (_, statIndex) => (
                  <Skeleton.Button
                    key={statIndex}
                    active
                    block
                    className="!h-14"
                  />
                ))}
              </div>

              <Skeleton active title={false} paragraph={{ rows: 3 }} />
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
