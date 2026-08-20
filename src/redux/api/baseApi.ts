import { createApi } from "@reduxjs/toolkit/query/react";
import { axiosBaseQuery } from "@/src/helpers/axios/axiosBaseQuery";
import { BASE_API_URL } from "@/src/constants/constants";
import { tagTypesList } from "../tag-types";

export const baseApi = createApi({
  reducerPath: "api",
  baseQuery: axiosBaseQuery({ baseUrl: BASE_API_URL }),
  endpoints: () => ({}),
  tagTypes: tagTypesList,
});
