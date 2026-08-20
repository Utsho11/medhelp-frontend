import { tagTypes } from "../tag-types";
import { baseApi } from "./baseApi";
import { ITrainer } from "@/src/types";

export const trainerApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getTrainers: build.query<ITrainer[], void>({
      query: () => ({
        url: "/trainers",
        method: "GET",
      }),
      providesTags: [tagTypes.trainer],
    }),
    createTrainer: build.mutation({
      query: (trainerData) => ({
        url: "/trainers",
        method: "POST",
        data: trainerData,
      }),
      invalidatesTags: [tagTypes.trainer, tagTypes.stats],
    }),
    editTrainer: build.mutation({
      query: ({ id, data }) => ({
        url: `/trainers/${id}`,
        method: "PUT",
        data,
      }),
      invalidatesTags: [tagTypes.trainer],
    }),
    deleteTrainer: build.mutation({
      query: (id: string) => ({
        url: `/trainers/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [tagTypes.trainer, tagTypes.stats],
    }),
  }),
});

export const {
  useGetTrainersQuery,
  useCreateTrainerMutation,
  useEditTrainerMutation,
  useDeleteTrainerMutation,
} = trainerApi;
