import { Tag, theme } from "antd";

interface ExerciseStatusTagProps {
  isActive: boolean;
}

export const ExerciseStatusTag = ({ isActive }: ExerciseStatusTagProps) => {
  const { token } = theme.useToken();

  return (
    <Tag
      color={isActive ? "success" : "default"}
      bordered={false}
      className="m-0! rounded-full! px-3! py-1!"
    >
      <span className="inline-flex items-center gap-2">
        <span
          style={{
            backgroundColor: isActive
              ? token.colorSuccess
              : token.colorTextTertiary,
          }}
          className="size-2 rounded-full"
        />

        {isActive ? "Active" : "Hidden"}
      </span>
    </Tag>
  );
};
