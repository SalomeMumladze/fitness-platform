import { useState } from "react";

import { App, Button, Dropdown } from "antd";

import { EllipsisVertical, Pencil, Trash2 } from "lucide-react";

import { useDeleteCustomFoodMutation } from "../../api/custom-food.api";

import { CustomFoodModal } from "./CustomFoodModal";

import type { FoodDetails } from "../../types/food.types";

interface CustomFoodActionsProps {
  food: FoodDetails;
  onDeleted: () => void;
}

export const CustomFoodActions = ({
  food,
  onDeleted,
}: CustomFoodActionsProps) => {
  const { message, modal } = App.useApp();

  const [editOpen, setEditOpen] = useState(false);

  const [deleteFood, { isLoading }] = useDeleteCustomFoodMutation();

  if (!food.isCustom) return null;

  const handleDelete = () => {
    modal.confirm({
      title: "Delete custom food?",
      content: `Are you sure you want to delete ${food.name}?`,
      okText: "Delete",
      cancelText: "Cancel",
      okButtonProps: { danger: true },

      onOk: async () => {
        try {
          await deleteFood(food.id).unwrap();

          message.success("Food deleted.");
          onDeleted();
        } catch (error) {
          message.error("Failed to delete food.");
          throw error;
        }
      },
    });
  };

  return (
    <>
      <Dropdown
        trigger={["click"]}
        menu={{
          items: [
            {
              key: "edit",
              label: "Edit food",
              icon: <Pencil size={16} />,
              onClick: () => setEditOpen(true),
            },
            {
              key: "delete",
              label: "Delete food",
              icon: <Trash2 size={16} />,
              danger: true,
              onClick: handleDelete,
            },
          ],
        }}
      >
        <Button
          aria-label="Food actions"
          loading={isLoading}
          icon={<EllipsisVertical size={20} />}
        />
      </Dropdown>

      <CustomFoodModal
        open={editOpen}
        food={food}
        onClose={() => setEditOpen(false)}
      />
    </>
  );
};
