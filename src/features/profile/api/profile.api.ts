import { api } from "@/services/api";

import type {
  UserProfile,
  ProfileMetrics,
  UpdateAccountInfo,
  PersonalInfo,
  FitnessGoalInfo,
  ActivityInfo,
  WorkoutPreferences,
  NutritionPreferences,
  HealthInfo,
} from "../types/profile.types";

const PROFILE_URL = "/users/profile";

const profileBaseApi = api.enhanceEndpoints({
  addTagTypes: ["Profile", "ProfileMetrics"],
});

export const profileApi = profileBaseApi.injectEndpoints({
  endpoints: (builder) => ({
    getProfile: builder.query<UserProfile, void>({
      query: () => PROFILE_URL,
      providesTags: ["Profile"],
    }),

    getProfileMetrics: builder.query<ProfileMetrics, void>({
      query: () => `${PROFILE_URL}/metrics`,
      providesTags: ["ProfileMetrics"],
    }),

    updateAccountInfo: builder.mutation<UserProfile, UpdateAccountInfo>({
      query: (body) => ({
        url: `${PROFILE_URL}/account-info`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: ["Profile"],
    }),

    updatePersonalInfo: builder.mutation<UserProfile, Partial<PersonalInfo>>({
      query: (body) => ({
        url: `${PROFILE_URL}/personal-info`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: ["Profile", "ProfileMetrics"],
    }),

    updateFitnessGoal: builder.mutation<UserProfile, Partial<FitnessGoalInfo>>({
      query: (body) => ({
        url: `${PROFILE_URL}/fitness-goal`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: ["Profile", "ProfileMetrics"],
    }),

    updateActivity: builder.mutation<UserProfile, Partial<ActivityInfo>>({
      query: (body) => ({
        url: `${PROFILE_URL}/activity`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: ["Profile", "ProfileMetrics"],
    }),

    updateWorkoutPreferences: builder.mutation<
      UserProfile,
      Partial<WorkoutPreferences>
    >({
      query: (body) => ({
        url: `${PROFILE_URL}/workout-preferences`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: ["Profile", "ProfileMetrics"],
    }),

    updateNutritionPreferences: builder.mutation<
      UserProfile,
      Partial<NutritionPreferences>
    >({
      query: (body) => ({
        url: `${PROFILE_URL}/nutrition-preferences`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: ["Profile", "ProfileMetrics"],
    }),

    updateHealth: builder.mutation<UserProfile, Partial<HealthInfo>>({
      query: (body) => ({
        url: `${PROFILE_URL}/health`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: ["Profile", "ProfileMetrics"],
    }),
  }),
});

export const {
  useGetProfileQuery,
  useGetProfileMetricsQuery,
  useUpdateAccountInfoMutation,
  useUpdatePersonalInfoMutation,
  useUpdateFitnessGoalMutation,
  useUpdateActivityMutation,
  useUpdateWorkoutPreferencesMutation,
  useUpdateNutritionPreferencesMutation,
  useUpdateHealthMutation,
} = profileApi;
