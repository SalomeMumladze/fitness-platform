import { Input, Select } from "antd";
import { label } from "../../constants/planner-program.constants";
import type { TrainingProgramsController } from "../../hooks/useTrainingPrograms";
export function ProgramFilters({
  controller,
}: {
  controller: TrainingProgramsController;
}) {
  const { setSearch, status, setStatus } = controller;
  return (
    <>
      <div className="flex flex-wrap gap-2">
        <Input.Search
          className="!w-full sm:!w-64"
          placeholder="Search programs"
          allowClear
          onSearch={setSearch}
          onChange={(e) => {
            if (!e.target.value) setSearch("");
          }}
        />
        <Select
          className="!w-40"
          placeholder="All statuses"
          allowClear
          value={status}
          onChange={setStatus}
          options={["DRAFT", "PUBLISHED", "ARCHIVED"].map((value) => ({
            value,
            label: label(value),
          }))}
        />
      </div>
    </>
  );
}
