import { useState } from "react";
import { App, Form } from "antd";
import {
  useGetTrainingProgramsQuery,
  useGetTrainingEnrollmentsQuery,
  useGetTrainingProgramQuery,
  useCreateTrainingProgramMutation,
  useUpdateTrainingProgramMutation,
  usePublishTrainingProgramMutation,
  useArchiveTrainingProgramMutation,
  useDuplicateTrainingProgramMutation,
  useDeleteTrainingProgramMutation,
  useEnrollTrainingProgramMutation,
  usePauseTrainingEnrollmentMutation,
  useResumeTrainingEnrollmentMutation,
  useCancelTrainingEnrollmentMutation,
  useCompleteTrainingEnrollmentMutation,
} from "../api/plannerProgramsApi";
import type {
  SaveTrainingProgramPayload,
  TrainingProgram,
  TrainingProgramStatus,
} from "../types/planner-program.types";
import { initial } from "../constants/planner-program.constants";
export function useTrainingPrograms(today: string) {
  const { message, modal } = App.useApp();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<TrainingProgramStatus>();
  const [editor, setEditor] = useState<TrainingProgram | "new" | null>(null);
  const [detail, setDetail] = useState<string | null>(null);
  const [start, setStart] = useState(today);
  const [busy, setBusy] = useState(false);
  const [form] = Form.useForm<SaveTrainingProgramPayload>();
  const programs = useGetTrainingProgramsQuery({
    search: search.trim() || undefined,
    status,
  });
  const enrollments = useGetTrainingEnrollmentsQuery();
  const details = useGetTrainingProgramQuery(detail ?? "", { skip: !detail });
  const [create] = useCreateTrainingProgramMutation();
  const [update] = useUpdateTrainingProgramMutation();
  const [publish] = usePublishTrainingProgramMutation();
  const [archive] = useArchiveTrainingProgramMutation();
  const [duplicate] = useDuplicateTrainingProgramMutation();
  const [remove] = useDeleteTrainingProgramMutation();
  const [enroll] = useEnrollTrainingProgramMutation();
  const [pause] = usePauseTrainingEnrollmentMutation();
  const [resume] = useResumeTrainingEnrollmentMutation();
  const [cancel] = useCancelTrainingEnrollmentMutation();
  const [complete] = useCompleteTrainingEnrollmentMutation();
  const duration = Form.useWatch("durationWeeks", form) ?? 4;
  const run = async (action: () => Promise<unknown>, success: string) => {
    setBusy(true);
    try {
      await action();
      message.success(success);
      return true;
    } catch (e) {
      const err = e as { data?: { message?: string | string[] } };
      const msg = err.data?.message;
      message.error(
        Array.isArray(msg)
          ? msg.join("; ")
          : msg || "Unable to complete action",
      );
      return false;
    } finally {
      setBusy(false);
    }
  };
  const confirm = (title: string, action: () => Promise<unknown>) =>
    modal.confirm({
      title,
      onOk: async () => {
        if (!(await run(action, "Program updated")))
          throw new Error("Action failed");
      },
    });
  const openEditor = (p: TrainingProgram | "new") => {
    form.resetFields();
    form.setFieldsValue(
      p === "new"
        ? initial
        : {
            name: p.name,
            description: p.description,
            difficulty: p.difficulty,
            durationWeeks: p.durationWeeks,
            goal: p.goal,
            isTemplate: p.isTemplate,
            phases: p.phases.map(
              ({ name, description, startWeek, endWeek, isDeload }) => ({
                name,
                description,
                startWeek,
                endWeek,
                isDeload,
              }),
            ),
            workouts: p.workouts.map(
              ({
                type,
                routineId,
                title,
                description,
                weekNumber,
                weekday,
                sortOrder,
                scheduledTime,
                estimatedDurationMinutes,
                reminderMinutes,
              }) => ({
                type,
                routineId,
                title,
                description,
                weekNumber,
                weekday,
                sortOrder,
                scheduledTime,
                estimatedDurationMinutes,
                reminderMinutes,
              }),
            ),
          },
    );
    setEditor(p);
  };
  const save = async (values: SaveTrainingProgramPayload) => {
    const payload = {
      ...values,
      phases: values.phases ?? [],
      workouts: (values.workouts ?? []).map((w) =>
        w.type === "REST_DAY"
          ? {
              ...w,
              routineId: null,
              scheduledTime: null,
              estimatedDurationMinutes: null,
              reminderMinutes: [],
            }
          : w,
      ),
    };
    if (
      payload.phases.some(
        (p) => p.startWeek > p.endWeek || p.endWeek > payload.durationWeeks,
      ) ||
      payload.workouts.some(
        (w) =>
          w.weekNumber > payload.durationWeeks ||
          (w.type === "WORKOUT" && !w.routineId),
      )
    ) {
      message.error("Check phase ranges and workout routines");
      return;
    }
    if (
      await run(
        () =>
          editor === "new"
            ? create(payload).unwrap()
            : editor
              ? update({ id: editor.id, data: payload }).unwrap()
              : Promise.reject(),
        "Program saved",
      )
    )
      setEditor(null);
  };

  return {
    search,
    setSearch,
    status,
    setStatus,
    editor,
    setEditor,
    detail,
    setDetail,
    start,
    setStart,
    busy,
    form,
    programs,
    enrollments,
    details,
    publish,
    archive,
    duplicate,
    remove,
    enroll,
    pause,
    resume,
    cancel,
    complete,
    duration,
    run,
    confirm,
    openEditor,
    save,
  };
}
export type TrainingProgramsController = ReturnType<typeof useTrainingPrograms>;
