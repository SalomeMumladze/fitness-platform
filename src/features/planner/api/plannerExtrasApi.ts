import { plannerApi } from "./planner.api";
import type { PlannerDateRange } from "../types/planner.types";
import type {
  PlannerSettings,
  PlannerNote,
  PlannerNoteKey,
  PlannerNotePayload,
  PlannerList,
  PlannerBulkPayload,
  PlannerBulkResponse,
  PlannerReminders,
  PlannerInsights,
  PlannerExportOptions,
} from "../types/planner-advanced.types";

export const plannerExtrasApi = plannerApi.injectEndpoints({
  endpoints: (builder) => ({
    getPlannerSettings: builder.query<PlannerSettings, void>({
      query: () => "/planner/settings",
      providesTags: ["PlannerSettings"],
    }),
    updatePlannerSettings: builder.mutation<
      PlannerSettings,
      Partial<PlannerSettings>
    >({
      query: (body) => ({ url: "/planner/settings", method: "PATCH", body }),
      invalidatesTags: [
        "PlannerTasks",
        "PlannerStatistics",
        "PlannerRecurrences",
        "PlannerMuscleLoad",
        "PlannerRecovery",
        "PlannerReadiness",
        "PlannerPrograms",
        "PlannerEnrollments",
        "PlannerInsights",
        "PlannerSettings",
        "PlannerNotes",
        "PlannerReminders",
      ],
    }),
    resetPlannerSettings: builder.mutation<PlannerSettings, void>({
      query: () => ({ url: "/planner/settings/reset", method: "POST" }),
      invalidatesTags: [
        "PlannerTasks",
        "PlannerStatistics",
        "PlannerRecurrences",
        "PlannerMuscleLoad",
        "PlannerRecovery",
        "PlannerReadiness",
        "PlannerPrograms",
        "PlannerEnrollments",
        "PlannerInsights",
        "PlannerSettings",
        "PlannerNotes",
        "PlannerReminders",
      ],
    }),
    getPlannerNotes: builder.query<PlannerList<PlannerNote>, PlannerDateRange>({
      query: (params) => ({ url: "/planner/notes", params }),
      providesTags: ["PlannerNotes"],
    }),
    getPlannerNote: builder.query<PlannerNote | null, PlannerNoteKey>({
      query: (params) => ({ url: "/planner/notes/entry", params }),
      providesTags: ["PlannerNotes"],
    }),
    savePlannerNote: builder.mutation<PlannerNote, PlannerNotePayload>({
      query: (body) => ({ url: "/planner/notes", method: "PUT", body }),
      invalidatesTags: ["PlannerNotes"],
    }),
    deletePlannerNote: builder.mutation<{ deleted: boolean }, PlannerNoteKey>({
      query: (params) => ({ url: "/planner/notes", method: "DELETE", params }),
      invalidatesTags: ["PlannerNotes"],
    }),
    executePlannerBulk: builder.mutation<
      PlannerBulkResponse,
      PlannerBulkPayload
    >({
      query: (body) => ({ url: "/planner/bulk", method: "POST", body }),
      invalidatesTags: [
        "PlannerTasks",
        "PlannerStatistics",
        "PlannerMuscleLoad",
        "PlannerRecovery",
        "PlannerInsights",
        "PlannerEnrollments",
        "PlannerReminders",
      ],
    }),
    getPlannerReminders: builder.query<
      PlannerReminders,
      { unreadOnly?: boolean } | void
    >({
      query: (params) => ({
        url: "/planner/reminders",
        params: params ?? undefined,
      }),
      providesTags: ["PlannerReminders"],
    }),
    markPlannerReminderRead: builder.mutation<
      { id: string; isRead: boolean },
      string
    >({
      query: (id) => ({
        url: `/planner/reminders/${id}/read`,
        method: "PATCH",
      }),
      invalidatesTags: ["PlannerReminders"],
    }),
    markAllPlannerRemindersRead: builder.mutation<
      { updatedCount: number },
      void
    >({
      query: () => ({ url: "/planner/reminders/read-all", method: "PATCH" }),
      invalidatesTags: ["PlannerReminders"],
    }),
    getPlannerInsights: builder.query<PlannerInsights, PlannerDateRange>({
      query: (params) => ({ url: "/planner/insights", params }),
      providesTags: ["PlannerInsights"],
    }),
    exportPlannerCalendar: builder.mutation<Blob, PlannerExportOptions>({
      query: (params) => ({
        url: "/planner/export/calendar",
        params,
        responseHandler: (response) =>
          response.ok ? response.blob() : response.text(),
      }),
      invalidatesTags: [],
    }),
  }),
});

export const {
  useGetPlannerSettingsQuery,
  useUpdatePlannerSettingsMutation,
  useResetPlannerSettingsMutation,
  useGetPlannerNotesQuery,
  useGetPlannerNoteQuery,
  useSavePlannerNoteMutation,
  useDeletePlannerNoteMutation,
  useExecutePlannerBulkMutation,
  useGetPlannerRemindersQuery,
  useMarkPlannerReminderReadMutation,
  useMarkAllPlannerRemindersReadMutation,
  useGetPlannerInsightsQuery,
  useExportPlannerCalendarMutation,
} = plannerExtrasApi;
