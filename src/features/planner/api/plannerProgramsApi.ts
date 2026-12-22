import { plannerApi } from "./planner.api";
import type { PlannerList } from "../types/planner-advanced.types";
import type {
  TrainingProgram,
  TrainingProgramQuery,
  SaveTrainingProgramPayload,
  TrainingEnrollment,
} from "../types/planner-program.types";

export const plannerProgramsApi = plannerApi.injectEndpoints({
  endpoints: (builder) => ({
    getTrainingPrograms: builder.query<
      PlannerList<TrainingProgram>,
      TrainingProgramQuery | void
    >({
      query: (params) => ({
        url: "/planner/programs",
        params: params ?? undefined,
      }),
      providesTags: ["PlannerPrograms"],
    }),
    getTrainingEnrollments: builder.query<
      PlannerList<TrainingEnrollment>,
      void
    >({
      query: () => "/planner/program-enrollments",
      providesTags: ["PlannerEnrollments"],
    }),
    createTrainingProgram: builder.mutation<
      TrainingProgram,
      SaveTrainingProgramPayload
    >({
      query: (body) => ({ url: "/planner/programs", method: "POST", body }),
      invalidatesTags: [
        "PlannerPrograms",
        "PlannerEnrollments",
        "PlannerTasks",
        "PlannerStatistics",
        "PlannerMuscleLoad",
        "PlannerRecovery",
        "PlannerInsights",
        "PlannerEnrollments",
        "PlannerReminders",
      ],
    }),
    getTrainingProgram: builder.query<TrainingProgram, string>({
      query: (id) => `/planner/programs/${id}`,
      providesTags: ["PlannerPrograms"],
    }),
    getTrainingEnrollment: builder.query<TrainingEnrollment, string>({
      query: (id) => `/planner/program-enrollments/${id}`,
      providesTags: ["PlannerEnrollments"],
    }),
    updateTrainingProgram: builder.mutation<
      TrainingProgram,
      { id: string; data: SaveTrainingProgramPayload }
    >({
      query: ({ id, data }) => ({
        url: `/planner/programs/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: [
        "PlannerPrograms",
        "PlannerEnrollments",
        "PlannerTasks",
        "PlannerStatistics",
        "PlannerMuscleLoad",
        "PlannerRecovery",
        "PlannerInsights",
        "PlannerEnrollments",
        "PlannerReminders",
      ],
    }),
    publishTrainingProgram: builder.mutation<TrainingProgram, string>({
      query: (id) => ({
        url: `/planner/programs/${id}/publish`,
        method: "POST",
      }),
      invalidatesTags: [
        "PlannerPrograms",
        "PlannerEnrollments",
        "PlannerTasks",
        "PlannerStatistics",
        "PlannerMuscleLoad",
        "PlannerRecovery",
        "PlannerInsights",
        "PlannerEnrollments",
        "PlannerReminders",
      ],
    }),
    archiveTrainingProgram: builder.mutation<TrainingProgram, string>({
      query: (id) => ({
        url: `/planner/programs/${id}/archive`,
        method: "POST",
      }),
      invalidatesTags: [
        "PlannerPrograms",
        "PlannerEnrollments",
        "PlannerTasks",
        "PlannerStatistics",
        "PlannerMuscleLoad",
        "PlannerRecovery",
        "PlannerInsights",
        "PlannerEnrollments",
        "PlannerReminders",
      ],
    }),
    duplicateTrainingProgram: builder.mutation<
      TrainingProgram,
      { id: string; data: { name?: string } }
    >({
      query: ({ id, data }) => ({
        url: `/planner/programs/${id}/duplicate`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: [
        "PlannerPrograms",
        "PlannerEnrollments",
        "PlannerTasks",
        "PlannerStatistics",
        "PlannerMuscleLoad",
        "PlannerRecovery",
        "PlannerInsights",
        "PlannerEnrollments",
        "PlannerReminders",
      ],
    }),
    enrollTrainingProgram: builder.mutation<
      TrainingEnrollment,
      { id: string; data: { startDate: string; timezone?: string } }
    >({
      query: ({ id, data }) => ({
        url: `/planner/programs/${id}/enroll`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: [
        "PlannerPrograms",
        "PlannerEnrollments",
        "PlannerTasks",
        "PlannerStatistics",
        "PlannerMuscleLoad",
        "PlannerRecovery",
        "PlannerInsights",
        "PlannerEnrollments",
        "PlannerReminders",
      ],
    }),
    deleteTrainingProgram: builder.mutation<{ deleted: boolean }, string>({
      query: (id) => ({ url: `/planner/programs/${id}`, method: "DELETE" }),
      invalidatesTags: [
        "PlannerPrograms",
        "PlannerEnrollments",
        "PlannerTasks",
        "PlannerStatistics",
        "PlannerMuscleLoad",
        "PlannerRecovery",
        "PlannerInsights",
        "PlannerEnrollments",
        "PlannerReminders",
      ],
    }),
    pauseTrainingEnrollment: builder.mutation<TrainingEnrollment, string>({
      query: (id) => ({
        url: `/planner/program-enrollments/${id}/pause`,
        method: "POST",
      }),
      invalidatesTags: [
        "PlannerPrograms",
        "PlannerEnrollments",
        "PlannerTasks",
        "PlannerStatistics",
        "PlannerMuscleLoad",
        "PlannerRecovery",
        "PlannerInsights",
        "PlannerEnrollments",
        "PlannerReminders",
      ],
    }),
    resumeTrainingEnrollment: builder.mutation<TrainingEnrollment, string>({
      query: (id) => ({
        url: `/planner/program-enrollments/${id}/resume`,
        method: "POST",
      }),
      invalidatesTags: [
        "PlannerPrograms",
        "PlannerEnrollments",
        "PlannerTasks",
        "PlannerStatistics",
        "PlannerMuscleLoad",
        "PlannerRecovery",
        "PlannerInsights",
        "PlannerEnrollments",
        "PlannerReminders",
      ],
    }),
    cancelTrainingEnrollment: builder.mutation<TrainingEnrollment, string>({
      query: (id) => ({
        url: `/planner/program-enrollments/${id}/cancel`,
        method: "POST",
      }),
      invalidatesTags: [
        "PlannerPrograms",
        "PlannerEnrollments",
        "PlannerTasks",
        "PlannerStatistics",
        "PlannerMuscleLoad",
        "PlannerRecovery",
        "PlannerInsights",
        "PlannerEnrollments",
        "PlannerReminders",
      ],
    }),
    completeTrainingEnrollment: builder.mutation<TrainingEnrollment, string>({
      query: (id) => ({
        url: `/planner/program-enrollments/${id}/complete`,
        method: "POST",
      }),
      invalidatesTags: [
        "PlannerPrograms",
        "PlannerEnrollments",
        "PlannerTasks",
        "PlannerStatistics",
        "PlannerMuscleLoad",
        "PlannerRecovery",
        "PlannerInsights",
        "PlannerEnrollments",
        "PlannerReminders",
      ],
    }),
  }),
});

export const {
  useGetTrainingProgramsQuery,
  useGetTrainingEnrollmentsQuery,
  useCreateTrainingProgramMutation,
  useGetTrainingProgramQuery,
  useGetTrainingEnrollmentQuery,
  useUpdateTrainingProgramMutation,
  usePublishTrainingProgramMutation,
  useArchiveTrainingProgramMutation,
  useDuplicateTrainingProgramMutation,
  useEnrollTrainingProgramMutation,
  useDeleteTrainingProgramMutation,
  usePauseTrainingEnrollmentMutation,
  useResumeTrainingEnrollmentMutation,
  useCancelTrainingEnrollmentMutation,
  useCompleteTrainingEnrollmentMutation,
} = plannerProgramsApi;
