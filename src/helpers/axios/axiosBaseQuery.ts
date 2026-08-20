import { BaseQueryFn } from "@reduxjs/toolkit/query";
import type { AxiosRequestConfig, AxiosError } from "axios";
import { instance as axiosInstance } from "./axiosInstance";
import { IGenericErrorResponse } from "@/src/types";

export const axiosBaseQuery =
  (
    { baseUrl }: { baseUrl: string } = { baseUrl: "" }
  ): BaseQueryFn<
    {
      url: string;
      method?: AxiosRequestConfig["method"];
      data?: AxiosRequestConfig["data"];
      params?: AxiosRequestConfig["params"];
      headers?: AxiosRequestConfig["headers"];
      contentType?: string;
    },
    unknown,
    IGenericErrorResponse
  > =>
  async ({ url, method = "GET", data, params, headers, contentType }) => {
    try {
      const result = await axiosInstance({
        url: baseUrl ? `${baseUrl}${url}` : url,
        method,
        data,
        params,
        headers: {
          "Content-Type": contentType || "application/json",
          ...headers,
        },
      });
      return { data: result?.data !== undefined ? result.data : result };
    } catch (axiosError) {
      const err = axiosError as IGenericErrorResponse;
      return {
        error: {
          statusCode: err.statusCode || 500,
          message: err.message || "Failed to execute request",
          errorMessages: err.errorMessages,
        },
      };
    }
  };
