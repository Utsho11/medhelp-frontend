import axios from "axios";
import { authKey, BASE_API_URL } from "@/src/constants/constants";
import { getFromLocalStorage } from "@/src/utils/local-storage";
import { IGenericErrorResponse } from "@/src/types";

const instance = axios.create({
  baseURL: BASE_API_URL,
  timeout: 75000, // 75s timeout to handle free cloud cold starts gracefully
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

// Request Interceptor: Attach JWT Bearer token
instance.interceptors.request.use(
  (config) => {
    const accessToken = getFromLocalStorage(authKey);
    if (accessToken) {
      config.headers.Authorization = accessToken;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor: Format responses & handle errors
instance.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    const errorResponse: IGenericErrorResponse = {
      statusCode: error?.response?.status || 500,
      message:
        error?.response?.data?.message ||
        error?.message ||
        "An unexpected error occurred",
      errorMessages: error?.response?.data?.errorSources || [],
    };
    return Promise.reject(errorResponse);
  }
);

export { instance };
