import { tagTypes } from "../tag-types";
import { baseApi } from "./baseApi";
import { IUser } from "@/src/types";

export const userApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    registerUser: build.mutation({
      query: (userData) => ({
        url: "/users",
        method: "POST",
        data: userData,
      }),
      invalidatesTags: [tagTypes.user, tagTypes.stats],
    }),
    getUsersByRole: build.query<IUser[], string>({
      query: (role) => ({
        url: `/users?role=${role}`,
        method: "GET",
      }),
      providesTags: [tagTypes.user],
    }),
    toggleUserStatus: build.mutation({
      query: (id: string) => ({
        url: `/users/toggleStatus/${id}`,
        method: "PATCH",
      }),
      invalidatesTags: [tagTypes.user, tagTypes.stats],
    }),
    deleteUser: build.mutation({
      query: (id: string) => ({
        url: `/users/delete/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [tagTypes.user, tagTypes.stats],
    }),
    updateVolunteerAvailability: build.mutation({
      query: (availabilityData) => ({
        url: "/users/availability",
        method: "POST",
        data: availabilityData,
      }),
      invalidatesTags: [tagTypes.user, tagTypes.stats],
    }),
    getVolunteerAvailability: build.query({
      query: () => ({
        url: "/users/availability",
        method: "GET",
      }),
      providesTags: [tagTypes.user],
    }),
  }),
});

export const {
  useRegisterUserMutation,
  useGetUsersByRoleQuery,
  useToggleUserStatusMutation,
  useDeleteUserMutation,
  useUpdateVolunteerAvailabilityMutation,
  useGetVolunteerAvailabilityQuery,
} = userApi;
