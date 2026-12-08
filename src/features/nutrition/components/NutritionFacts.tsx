import { Card, Empty, Table, Tabs } from "antd";

import type { TableColumnsType, TabsProps } from "antd";

import { NUTRITION_FIELDS, NUTRIENT_UNITS } from "../constants/food.constants";

import { calculateNutrient, formatNutrient } from "../utils/nutrition.utils";

import type {
  FoodDetails,
  FoodNutrient,
  NutrientGroup,
} from "../types/food.types";

interface NutritionFactsProps {
  food: FoodDetails;
  grams: number;
}

interface NutrientRow {
  key: string;
  name: string;
  amount: number | null;
  unit: string;
}

const NUTRIENT_GROUPS: {
  key: string;
  label: string;
  groups: NutrientGroup[];
}[] = [
  {
    key: "macronutrients",
    label: "Macronutrients",
    groups: ["MACRONUTRIENT"],
  },
  {
    key: "vitamins",
    label: "Vitamins",
    groups: ["VITAMIN"],
  },
  {
    key: "minerals",
    label: "Minerals",
    groups: ["MINERAL"],
  },
  {
    key: "other",
    label: "Other",
    groups: ["OTHER", "ENERGY"],
  },
];

// Convert nutrient records into table rows.
const mapNutrient = (nutrient: FoodNutrient): NutrientRow => ({
  key: nutrient.code,
  name: nutrient.name,
  amount: nutrient.amount,
  unit: NUTRIENT_UNITS[nutrient.unit],
});

export const NutritionFacts = ({ food, grams }: NutritionFactsProps) => {
  const columns: TableColumnsType<NutrientRow> = [
    {
      title: "Nutrient",
      dataIndex: "name",
      key: "name",
      render: (name: string) => <span className="font-medium">{name}</span>,
    },
    {
      title: "Per 100 g",
      key: "amount",
      align: "right",
      render: (_, record) => formatNutrient(record.amount, record.unit),
    },
    {
      title: `Per ${grams} g`,
      key: "serving",
      align: "right",
      render: (_, record) => (
        <span className="font-semibold">
          {formatNutrient(calculateNutrient(record.amount, grams), record.unit)}
        </span>
      ),
    },
  ];

  // Render a nutritional values table.
  const renderTable = (rows: NutrientRow[]) => {
    if (!rows.length) {
      return (
        <div className="py-8">
          <Empty
            image={Empty.PRESENTED_IMAGE_SIMPLE}
            description="Nutritional data unavailable."
          />
        </div>
      );
    }

    return (
      <Table<NutrientRow>
        rowKey="key"
        columns={columns}
        dataSource={rows}
        pagination={false}
        size="middle"
        scroll={{ x: 360 }}
      />
    );
  };

  // Build the main nutrition overview.
  const overviewRows: NutrientRow[] = NUTRITION_FIELDS.map(
    ({ key, label, unit }) => ({
      key,
      name: label,
      amount: food[key],
      unit,
    }),
  );

  // Build tabs from available nutrient groups.
  const items: TabsProps["items"] = [
    {
      key: "overview",
      label: "Overview",
      children: renderTable(overviewRows),
    },

    ...NUTRIENT_GROUPS.map(({ key, label, groups }) => ({
      key,
      label,
      children: renderTable(
        food.nutrients
          .filter((nutrient) => groups.includes(nutrient.group))
          .map(mapNutrient),
      ),
    })),
  ];

  return (
    <Card title="Nutrition facts">
      <Tabs defaultActiveKey="overview" items={items} />

      <p className="mb-0 mt-4 text-xs text-gray-500">
        Missing nutritional values are displayed as a dash and should not be
        interpreted as zero.
      </p>
    </Card>
  );
};
