import { Select } from "antd";

import { useGetMuscleHierarchyQuery } from "@/features/exercises/api/exercisesApi";
import { EXERCISE_TRANSLATIONS } from "@/features/exercises/constants/exercise.translations";

import type { Language } from "@/features/exercises/types/exercise.types";

interface ExerciseMusclesProps {
  language: Language;
  level: "GROUP" | "ANATOMICAL";
  value: string[];
  onChange: (muscles: string[]) => void;
}

export const ExerciseMuscles = ({
  language,
  level,
  value,
  onChange,
}: ExerciseMusclesProps) => {
  const t = EXERCISE_TRANSLATIONS[language];

  const {
    currentData: groups = [],
    isFetching,
    isError,
  } = useGetMuscleHierarchyQuery(language);

  const anatomical = groups.flatMap(({ children }) => children);

  const isGroup = level === "GROUP";

  const muscles = isGroup ? groups : anatomical;

  const options = muscles.map(({ slug, name }) => ({
    label: name,
    value: slug,
  }));

  const selected = value.filter((slug) =>
    muscles.some((muscle) => muscle.slug === slug),
  );

  const handleChange = (values: string[]) => {
    const remaining = value.filter(
      (slug) => !muscles.some((muscle) => muscle.slug === slug),
    );

    const relatedSlugs = isGroup
      ? anatomical
          .filter(({ groupSlug }) => values.includes(groupSlug))
          .map(({ slug }) => slug)
      : anatomical
          .filter(({ slug }) => values.includes(slug))
          .map(({ groupSlug }) => groupSlug);

    onChange([
      ...new Set([
        ...remaining.filter((slug) => !relatedSlugs.includes(slug)),
        ...values,
      ]),
    ]);
  };

  const placeholder = isGroup
    ? language === "KA"
      ? "აირჩიეთ კუნთების ჯგუფები"
      : "Select muscle groups"
    : language === "KA"
      ? "აირჩიეთ კონკრეტული კუნთები"
      : "Select anatomical muscles";

  return (
    <Select<string[]>
      mode="multiple"
      className="w-full"
      aria-label={placeholder}
      placeholder={placeholder}
      value={selected}
      options={options}
      onChange={handleChange}
      loading={isFetching}
      disabled={isError}
      status={isError ? "error" : undefined}
      notFoundContent={isError ? t.common.loadError : t.common.noResults}
      showSearch={{ optionFilterProp: "label" }}
      maxTagCount="responsive"
      allowClear
    />
  );
};
