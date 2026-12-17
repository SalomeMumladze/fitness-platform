import { Card, Empty, Tabs, Tag, theme } from "antd";
import type { TabsProps } from "antd";

import {
  FileText,
  ListChecks,
  BicepsFlexed,
  Dumbbell,
  Lightbulb,
  CircleAlert,
  ShieldCheck,
} from "lucide-react";

import { ExerciseOverview } from "./ExerciseOverview";

import type { ExerciseDetails } from "../../types/exercise.types";

interface ExerciseContentProps {
  exercise: ExerciseDetails;
}

interface ContentListProps {
  items: string[];
  ordered?: boolean;
}

const ContentList = ({ items, ordered = false }: ContentListProps) => {
  const { token } = theme.useToken();

  const content = items.filter((item) => item.trim());

  if (!content.length) {
    return (
      <Empty
        image={Empty.PRESENTED_IMAGE_SIMPLE}
        description="No information available."
      />
    );
  }

  const List = ordered ? "ol" : "ul";

  return (
    <List className="m-0 list-none space-y-4 p-0">
      {content.map((item, index) => (
        <li key={index} className="flex items-start gap-3">
          <span
            aria-hidden="true"
            style={{
              color: token.colorPrimary,
              backgroundColor: token.colorPrimaryBg,
            }}
            className="
              flex size-8 shrink-0 items-center
              justify-center rounded-full
              text-sm font-semibold
            "
          >
            {ordered ? index + 1 : "•"}
          </span>

          <p className="m-0 pt-1 leading-relaxed">{item}</p>
        </li>
      ))}
    </List>
  );
};

export const ExerciseContent = ({ exercise }: ExerciseContentProps) => {
  const { token } = theme.useToken();

  const guidance = [
    {
      title: "Tips",
      icon: Lightbulb,
      items: exercise.tips,
      color: token.colorSuccess,
    },
    {
      title: "Common mistakes",
      icon: CircleAlert,
      items: exercise.commonMistakes,
      color: token.colorWarning,
    },
    {
      title: "Safety notes",
      icon: ShieldCheck,
      items: exercise.safetyNotes,
      color: token.colorError,
    },
  ].filter(({ items }) => items.some((item) => item.trim()));

  const items: TabsProps["items"] = [
    {
      key: "description",
      label: "Description",
      icon: <FileText size={18} />,
      children: (
        <div className="space-y-6">
          <p className="whitespace-pre-line text-sm leading-7">
            {exercise.description || "No description available."}
          </p>

          <ExerciseOverview exercise={exercise} />
        </div>
      ),
    },
    {
      key: "instructions",
      label: "Instructions",
      icon: <ListChecks size={18} />,
      children: <ContentList items={exercise.instructions} ordered />,
    },
    {
      key: "muscles",
      label: "Muscles",
      icon: <BicepsFlexed size={18} />,
      children: exercise.muscles.length ? (
        <div className="grid gap-3 sm:grid-cols-2">
          {exercise.muscles.map((muscle) => (
            <div
              key={`${muscle.id}-${muscle.role}`}
              style={{
                borderColor: token.colorBorderSecondary,
              }}
              className="
                flex items-center gap-3
                rounded-xl border p-3
              "
            >
              <div
                style={{
                  backgroundColor: token.colorFillQuaternary,
                }}
                className="
                  flex size-16 shrink-0 items-center
                  justify-center overflow-hidden rounded-lg
                "
              >
                {muscle.imageUrl ? (
                  <img
                    src={muscle.imageUrl}
                    alt={muscle.name}
                    loading="lazy"
                    className="size-full object-contain"
                  />
                ) : (
                  <BicepsFlexed size={25} />
                )}
              </div>

              <div className="min-w-0 space-y-1">
                <p className="font-medium">{muscle.name}</p>

                <Tag
                  color={muscle.role === "PRIMARY" ? "volcano" : "blue"}
                  className="m-0!"
                >
                  {muscle.role === "PRIMARY" ? "Primary" : "Secondary"}
                </Tag>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description="No muscles specified."
        />
      ),
    },
    {
      key: "equipment",
      label: "Equipment",
      icon: <Dumbbell size={18} />,
      children: exercise.equipment.length ? (
        <div className="grid gap-3 sm:grid-cols-2">
          {exercise.equipment.map((equipment) => (
            <div
              key={equipment.id}
              style={{
                borderColor: token.colorBorderSecondary,
              }}
              className="
                flex items-center gap-3
                rounded-xl border p-3
              "
            >
              <div
                style={{
                  backgroundColor: token.colorFillQuaternary,
                }}
                className="
                  flex size-16 shrink-0 items-center
                  justify-center overflow-hidden rounded-lg
                "
              >
                {equipment.imageUrl ? (
                  <img
                    src={equipment.imageUrl}
                    alt={equipment.name}
                    loading="lazy"
                    className="size-full object-contain"
                  />
                ) : (
                  <Dumbbell size={25} />
                )}
              </div>

              <p className="min-w-0 font-medium">{equipment.name}</p>
            </div>
          ))}
        </div>
      ) : (
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description="No equipment required."
        />
      ),
    },
    {
      key: "tips",
      label: "Tips",
      icon: <Lightbulb size={18} />,
      children: guidance.length ? (
        <div className="space-y-6">
          {guidance.map(({ title, icon: Icon, items, color }) => (
            <section key={title} className="space-y-4">
              <div className="flex items-center gap-2">
                <Icon size={20} color={color} />

                <h3 className="font-semibold">{title}</h3>
              </div>

              <ContentList items={items} />
            </section>
          ))}
        </div>
      ) : (
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description="No tips available."
        />
      ),
    },
  ];

  return (
    <Card
      className="overflow-hidden rounded-2xl!"
      styles={{
        body: { padding: 20 },
      }}
    >
      <Tabs defaultActiveKey="description" items={items} tabBarGutter={24} />
    </Card>
  );
};
