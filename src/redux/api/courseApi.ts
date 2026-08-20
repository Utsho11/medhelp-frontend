import { tagTypes } from "../tag-types";
import { baseApi } from "./baseApi";
import { ICourse } from "@/src/types";

export const courseApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getCourses: build.query<ICourse[], void>({
      query: () => ({
        url: "/courses",
        method: "GET",
      }),
      providesTags: [tagTypes.course],
    }),
    createCourse: build.mutation({
      query: (courseData) => ({
        url: "/courses",
        method: "POST",
        data: courseData,
      }),
      invalidatesTags: [tagTypes.course, tagTypes.stats],
    }),
    updateCourse: build.mutation({
      query: ({ id, data }) => ({
        url: `/courses/${id}`,
        method: "PUT",
        data,
      }),
      invalidatesTags: [tagTypes.course],
    }),
    deleteCourse: build.mutation({
      query: (id: string) => ({
        url: `/courses/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [tagTypes.course, tagTypes.stats],
    }),
    enrollCourse: build.mutation({
      query: (data: { courseId: string }) => ({
        url: "/courses/enrollments",
        method: "POST",
        data,
      }),
      invalidatesTags: [tagTypes.course, tagTypes.certificate],
    }),
    getVolunteerEnrollments: build.query<any[], void>({
      query: () => ({
        url: "/courses/volunteer/enrollments",
        method: "GET",
      }),
      providesTags: [tagTypes.course, tagTypes.certificate],
    }),
    getAdminCourseEnrollments: build.query<any[], void>({
      query: () => ({
        url: "/courses/admin/enrollments",
        method: "GET",
      }),
      providesTags: [tagTypes.course],
    }),
  }),
});

export const {
  useGetCoursesQuery,
  useCreateCourseMutation,
  useUpdateCourseMutation,
  useDeleteCourseMutation,
  useEnrollCourseMutation,
  useGetVolunteerEnrollmentsQuery,
  useGetAdminCourseEnrollmentsQuery,
} = courseApi;
