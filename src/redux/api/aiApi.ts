import { baseApi } from "./baseApi";
import { IAITriageResult, IFirstAidGuide } from "@/src/types";

export const aiApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    triageSymptoms: build.mutation<IAITriageResult, {
      symptoms: string;
      patientAge?: number;
      gender?: string;
      isConscious?: boolean;
      isBreathingNormally?: boolean;
    }>({
      query: (triageData) => ({
        url: "/ai/triage",
        method: "POST",
        data: triageData,
      }),
    }),
    getFirstAidGuide: build.query<IFirstAidGuide, string>({
      query: (topic) => ({
        url: `/ai/first-aid-guide?topic=${encodeURIComponent(topic)}`,
        method: "GET",
      }),
    }),
  }),
});

export const { useTriageSymptomsMutation, useGetFirstAidGuideQuery } = aiApi;
