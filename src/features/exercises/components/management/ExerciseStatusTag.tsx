import { Tag } from "antd";
import { Eye, EyeOff } from "lucide-react";

interface ExerciseStatusTagProps {
  isActive: boolean;
}

export const ExerciseStatusTag = ({ isActive }: ExerciseStatusTagProps) => (
  <Tag color={isActive ? "green" : "default"} className="m-0!">
    <span className="inline-flex items-center gap-1">
      {isActive ? <Eye size={12} /> : <EyeOff size={12} />}

      {isActive ? "Active" : "Hidden"}
    </span>
  </Tag>
);
