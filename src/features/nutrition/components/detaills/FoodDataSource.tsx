import { Alert, Card, Typography } from "antd";

import { ExportOutlined } from "@ant-design/icons";

import type { FoodDetails } from "../../types/food.types";

interface FoodDataSourceProps {
  food: FoodDetails;
}

export const FoodDataSource = ({ food }: FoodDataSourceProps) => {
  const sourceUrl =
    food.sourceUrl && /^https?:\/\//i.test(food.sourceUrl)
      ? food.sourceUrl
      : null;

  return (
    <Card title="Data source">
      <div className="space-y-3">
        <Typography.Text>{food.source.replaceAll("_", " ")}</Typography.Text>

        {!food.isVerified && (
          <Alert
            type="warning"
            showIcon
            title="Nutritional data has not been verified."
          />
        )}

        {sourceUrl && (
          <a
            href={sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2"
          >
            View original source
            <ExportOutlined />
          </a>
        )}
      </div>
    </Card>
  );
};
