import { tagTypes } from "../tag-types";
import { baseApi } from "./baseApi";
import { IHelpRequest } from "@/src/types";

export const helpApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    seekHelp: build.mutation({
      query: (helpData) => ({
        url: "/help/post-for-help",
        method: "POST",
        data: helpData,
      }),
      invalidatesTags: [tagTypes.help, tagTypes.stats],
    }),
    getHelpForVolunteer: build.query<IHelpRequest[], void>({
      query: () => ({
        url: "/help/help-for-volunteer",
        method: "GET",
      }),
      providesTags: [tagTypes.help],
    }),
    updateHelpStatus: build.mutation({
      query: (data: { helpId: string }) => ({
        url: "/help/update-help-status",
        method: "PUT",
        data,
      }),
      invalidatesTags: [tagTypes.help, tagTypes.stats, tagTypes.user],
    }),
    completeHelp: build.mutation({
      query: (data: { helpId: string }) => ({
        url: "/help/complete-help",
        method: "PUT",
        data,
      }),
      invalidatesTags: [tagTypes.help, tagTypes.stats, tagTypes.user],
    }),
    getHelpById: build.query<IHelpRequest, string>({
      query: (helpId) => ({
        url: `/help/${helpId}`,
        method: "GET",
      }),
      providesTags: [tagTypes.help],
    }),
    getRunningServices: build.query<IHelpRequest[], void>({
      query: () => ({
        url: "/help/get-running-services",
        method: "GET",
      }),
      providesTags: [tagTypes.help],
    }),
    getVolunteerServiceHistory: build.query<IHelpRequest[], void>({
      query: () => ({
        url: "/help/services/history",
        method: "GET",
      }),
      providesTags: [tagTypes.help],
    }),
    getPatientHelpHistory: build.query<IHelpRequest[], void>({
      query: () => ({
        url: "/help/patient/history",
        method: "GET",
      }),
      providesTags: [tagTypes.help],
    }),
    getAllHelps: build.query<IHelpRequest[], void>({
      query: () => ({
        url: "/help/admin/all-helps",
        method: "GET",
      }),
      providesTags: [tagTypes.help],
    }),
  }),
});

export const {
  useSeekHelpMutation,
  useGetHelpForVolunteerQuery,
  useUpdateHelpStatusMutation,
  useCompleteHelpMutation,
  useGetHelpByIdQuery,
  useGetRunningServicesQuery,
  useGetVolunteerServiceHistoryQuery,
  useGetPatientHelpHistoryQuery,
  useGetAllHelpsQuery,
} = helpApi;
