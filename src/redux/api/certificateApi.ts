import { tagTypes } from "../tag-types";
import { baseApi } from "./baseApi";

export const certificateApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    verifyCertificate: build.query({
      query: (enrollmentId: string) => ({
        url: `/certificates/verify/${enrollmentId}`,
        method: "GET",
      }),
      providesTags: [tagTypes.certificate],
    }),
  }),
});

export const { useVerifyCertificateQuery } = certificateApi;
