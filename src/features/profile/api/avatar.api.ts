import { profileApi } from "./profile.api";

interface AvatarResponse {
  avatarUrl: string | null;
}

export const avatarApi = profileApi.injectEndpoints({
  endpoints: (builder) => ({
    uploadAvatar: builder.mutation<AvatarResponse, File>({
      query: (file) => {
        const body = new FormData();

        body.append("avatar", file);

        return {
          url: "/users/profile/avatar",
          method: "POST",
          body,
        };
      },
      invalidatesTags: ["Profile"],
    }),

    removeAvatar: builder.mutation<AvatarResponse, void>({
      query: () => ({
        url: "/users/profile/avatar",
        method: "DELETE",
      }),
      invalidatesTags: ["Profile"],
    }),
  }),
});

export const { useUploadAvatarMutation, useRemoveAvatarMutation } = avatarApi;
