import { Card, Typography, Tag } from "antd";
import { Database, ExternalLink } from "lucide-react";

import { FOOD_SOURCE_LABELS } from "../constants/food.constants";

import type { FoodDetails } from "../types/food.types";

interface FoodDataSourceProps {
  food: FoodDetails;
}

export const FoodDataSource = ({ food }: FoodDataSourceProps) => {
  const isEstimated =
    food.source === "GEORGIAN" || food.source === "LOCAL_REFERENCE";

  const sourceUrl =
    food.sourceUrl && /^https?:\/\//i.test(food.sourceUrl)
      ? food.sourceUrl
      : null;

  return (
    <Card
      title={
        <span className="flex items-center gap-2">
          <Database size={18} />
          Data source
        </span>
      }
    >
      <div className="space-y-4">
        <div>
          <Typography.Text type="secondary">Source</Typography.Text>

          <p className="mb-0 font-medium">{FOOD_SOURCE_LABELS[food.source]}</p>
        </div>

        <div>
          <Typography.Text type="secondary">Verification</Typography.Text>

          <div className="mt-1">
            <Tag color={food.isVerified ? "success" : "default"}>
              {food.isVerified ? "Verified" : "Not verified"}
            </Tag>
          </div>
        </div>

        {food.barcode && (
          <div>
            <Typography.Text type="secondary">Barcode</Typography.Text>

            <p className="mb-0 font-mono">{food.barcode}</p>
          </div>
        )}

        {food.externalId && (
          <div>
            <Typography.Text type="secondary">Reference ID</Typography.Text>

            <p className="mb-0 break-all font-mono text-sm">
              {food.externalId}
            </p>
          </div>
        )}

        {isEstimated && (
          <div className="rounded-lg bg-amber-50 p-3 text-xs leading-relaxed text-amber-700 dark:bg-amber-950/40 dark:text-amber-300">
            Nutritional values are estimated and may vary depending on
            ingredients and preparation.
          </div>
        )}

        {sourceUrl && (
          <a
            href={sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm"
          >
            View original source
            <ExternalLink size={14} />
          </a>
        )}
      </div>
    </Card>
  );
};
