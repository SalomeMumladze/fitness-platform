import { Card, Tag, Typography } from "antd";

import { PictureOutlined, CheckCircleFilled } from "@ant-design/icons";

import type { FoodDetails } from "../../types/food.types";

interface FoodOverviewProps {
  food: FoodDetails;
}

export const FoodOverview = ({ food }: FoodOverviewProps) => (
  <Card>
    <div className="space-y-4">
      <div className="flex aspect-video items-center justify-center overflow-hidden rounded-xl bg-gray-50">
        {food.imageUrl ? (
          <img
            src={food.imageUrl}
            alt={food.name}
            className="h-full w-full object-cover"
          />
        ) : (
          <PictureOutlined className="text-7xl text-gray-300" />
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        <Tag>{food.category.name}</Tag>

        <Tag>{food.preparation}</Tag>

        {food.isVerified && (
          <Tag color="success" icon={<CheckCircleFilled />}>
            Verified
          </Tag>
        )}
      </div>

      {food.brand && (
        <Typography.Text type="secondary">{food.brand}</Typography.Text>
      )}

      {food.description && (
        <Typography.Paragraph className="mb-0!">
          {food.description}
        </Typography.Paragraph>
      )}
    </div>
  </Card>
);
