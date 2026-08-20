import { tagTypes } from "../tag-types";
import { baseApi } from "./baseApi";
import { IDashboardStats, IVolunteerStats } from "@/src/types";

export const authApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    loginUser: build.mutation({
      query: (loginData) => ({
        url: "/auth/login",
        method: "POST",
        data: loginData,
      }),
      invalidatesTags: [tagTypes.auth, tagTypes.user],
    }),
    getDashboardStats: build.query<IDashboardStats, void>({
      query: () => ({
        url: "/auth/dashboard-stats",
        method: "GET",
      }),
      providesTags: [tagTypes.stats, tagTypes.help, tagTypes.user],
    }),
    getVolunteerDashboardStats: build.query<IVolunteerStats[], void>({
      query: () => ({
        url: "/auth/volunteer-dashboard-stats",
        method: "GET",
      }),
      providesTags: [tagTypes.stats, tagTypes.help],
    }),
  }),
});

export const {
  useLoginUserMutation,
  useGetDashboardStatsQuery,
  useGetVolunteerDashboardStatsQuery,
} = authApi;
