import { Button, Modal } from "antd";

import { useExercisePicker } from "../../hooks/useExercisePicker";

import { ExercisePickerToolbar } from "./ExercisePickerToolbar";
import { ExercisePickerList } from "./ExercisePickerList";

import type { ExercisePickerProps } from "../../types/exercise-picker.types";

export function ExercisePicker({
  open,
  maxSelection,
  onClose,
  onSelect,
}: ExercisePickerProps) {
  const picker = useExercisePicker({
    maxSelection,
    onClose,
    onSelect,
  });

  return (
    <Modal
      open={open}
      title="Add exercises"
      width={680}
      destroyOnHidden
      onCancel={picker.close}
      footer={[
        <Button key="cancel" onClick={picker.close}>
          Cancel
        </Button>,

        <Button
          key="submit"
          type="primary"
          disabled={!picker.canSubmit}
          onClick={picker.submit}
        >
          Add exercises ({picker.selectedCount})
        </Button>,
      ]}
    >
      <div className="flex flex-col gap-4 py-3">
        <ExercisePickerToolbar
          search={picker.search}
          scope={picker.scope}
          selectedCount={picker.selectedCount}
          maxSelection={maxSelection}
          onSearchChange={picker.setSearch}
          onScopeChange={picker.setScope}
        />

        {open && (
          <ExercisePickerList
            search={picker.debouncedSearch}
            scope={picker.scope}
            selected={picker.selected}
            maxSelection={maxSelection}
            onToggle={picker.toggle}
          />
        )}
      </div>
    </Modal>
  );
}
