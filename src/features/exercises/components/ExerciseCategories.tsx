import { Alert, Button, Skeleton } from "antd";

import { useGetExerciseCategoriesQuery } from "../api/exercisesApi";
import type { Language } from "../types/exercise.types";

interface ExerciseCategoriesProps {
  language: Language;
  selectedCategory: string | null;
  onChange: (category: string | null) => void;
}

export const ExerciseCategories = ({
  language,
  selectedCategory,
  onChange,
}: ExerciseCategoriesProps) => {
  const {
    currentData: categories = [],
    isFetching,
    isError,
  } = useGetExerciseCategoriesQuery(language);

  if (isFetching) {
    return <Skeleton active paragraph={{ rows: 1 }} />;
  }

  if (isError) {
    return <Alert type="error" message="Failed to load categories." showIcon />;
  }

  return (
    <div className="flex flex-wrap gap-2">
      <Button
        type={selectedCategory === null ? "primary" : "default"}
        onClick={() => onChange(null)}
      >
        {language === "KA" ? "ყველა" : "All"}
      </Button>

      {categories.map((category) => (
        <Button
          key={category.id}
          type={selectedCategory === category.slug ? "primary" : "default"}
          onClick={() => onChange(category.slug)}
        >
          {category.name}
        </Button>
      ))}
    </div>
  );
};
