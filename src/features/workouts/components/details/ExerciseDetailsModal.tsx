import {
  Alert,
  Button,
  Card,
  Divider,
  Modal,
  Skeleton,
  Tag,
  Typography,
} from "antd";

import { skipToken } from "@reduxjs/toolkit/query";

import { useLanguage } from "@/features/language/hooks/useLanguage";
import { useGetExerciseByIdQuery } from "@/features/exercises/api/exercisesApi";
import { ExercisePreview } from "@/features/exercises/components/details/ExercisePreview";
import { ExerciseDetailsTabs } from "@/features/exercises/components/analytics/ExerciseDetailsTabs";

interface ExerciseDetailsModalProps {
  exerciseId: string | null;
  onClose: () => void;
}

interface ExerciseTextSectionProps {
  title: string;
  items?: string[] | null;
}

const ExerciseTextSection = ({ title, items }: ExerciseTextSectionProps) => {
  if (!items?.length) return null;

  return (
    <section>
      <Typography.Title level={5}>{title}</Typography.Title>

      <ol className="flex list-decimal flex-col gap-2 pl-5">
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ol>
    </section>
  );
};

export const ExerciseDetailsModal = ({
  exerciseId,
  onClose,
}: ExerciseDetailsModalProps) => {
  const { language } = useLanguage();

  const {
    currentData: exercise,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useGetExerciseByIdQuery(
    exerciseId ? { id: exerciseId, language } : skipToken,
  );

  const primaryMuscles =
    exercise?.muscles.filter(({ role }) => role === "PRIMARY") ?? [];

  const secondaryMuscles =
    exercise?.muscles.filter(({ role }) => role === "SECONDARY") ?? [];

  return (
    <Modal
      open={Boolean(exerciseId)}
      title={exercise?.name ?? "Exercise details"}
      onCancel={onClose}
      width={900}
      centered
      destroyOnHidden
      footer={<Button onClick={onClose}>Close</Button>}
    >
      {isLoading || (isFetching && !exercise) ? (
        <Skeleton active paragraph={{ rows: 10 }} />
      ) : isError || !exercise ? (
        <Alert
          type="error"
          showIcon
          title="Unable to load exercise"
          action={
            <Button size="small" onClick={() => refetch()}>
              Retry
            </Button>
          }
        />
      ) : (
        <div className="max-h-[70vh] overflow-y-auto pr-2">
          <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            <div className="md:sticky md:top-0">
              <ExercisePreview
                name={exercise.name}
                media={exercise.media}
                muscle={primaryMuscles[0]?.name}
                category={exercise.category?.name}
              />
            </div>

            <div className="flex min-w-0 flex-col gap-4">
              <div>
                <Typography.Title level={4} className="!mb-2">
                  {exercise.name}
                </Typography.Title>

                <div className="flex flex-wrap gap-2">
                  <Tag>{exercise.difficulty}</Tag>

                  {exercise.category && <Tag>{exercise.category.name}</Tag>}

                  {exercise.isCustom && <Tag color="blue">Custom</Tag>}
                </div>
              </div>

              {exercise.description && (
                <Typography.Paragraph className="!mb-0 whitespace-pre-wrap">
                  {exercise.description}
                </Typography.Paragraph>
              )}

              <Card size="small">
                <div className="flex flex-col gap-4">
                  {primaryMuscles.length > 0 && (
                    <div>
                      <Typography.Text strong>Primary muscles</Typography.Text>

                      <div className="mt-2 flex flex-wrap gap-1">
                        {primaryMuscles.map((muscle) => (
                          <Tag key={muscle.slug} color="volcano">
                            {muscle.name}
                          </Tag>
                        ))}
                      </div>
                    </div>
                  )}

                  {secondaryMuscles.length > 0 && (
                    <div>
                      <Typography.Text strong>
                        Secondary muscles
                      </Typography.Text>

                      <div className="mt-2 flex flex-wrap gap-1">
                        {secondaryMuscles.map((muscle) => (
                          <Tag key={muscle.slug}>{muscle.name}</Tag>
                        ))}
                      </div>
                    </div>
                  )}

                  {exercise.equipment.length > 0 && (
                    <div>
                      <Typography.Text strong>Equipment</Typography.Text>

                      <div className="mt-2 flex flex-wrap gap-1">
                        {exercise.equipment.map((equipment) => (
                          <Tag key={equipment.slug}>{equipment.name}</Tag>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </Card>

              <Divider className="!my-1" />
              <ExerciseDetailsTabs
                exerciseId={exercise.id}
                overview={
                  <div className="min-w-0 space-y-4">
                    {" "}
                    <ExerciseTextSection
                      title="Instructions"
                      items={exercise.instructions}
                    />
                    <ExerciseTextSection title="Tips" items={exercise.tips} />
                    <ExerciseTextSection
                      title="Common mistakes"
                      items={exercise.commonMistakes}
                    />
                    <ExerciseTextSection
                      title="Safety notes"
                      items={exercise.safetyNotes}
                    />
                  </div>
                }
              />
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
};
