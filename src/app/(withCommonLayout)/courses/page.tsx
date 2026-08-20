"use client";

import React from "react";
import { GraduationCap, Calendar, Clock, Award, CheckCircle, UserCheck, Loader2 } from "lucide-react";
import { useGetCoursesQuery, useEnrollCourseMutation } from "@/src/redux/api/courseApi";
import { getUserInfo } from "@/src/services/auth.services";
import { toast } from "sonner";
import Link from "next/link";

export default function CoursesPage() {
  const { data: courses, isLoading } = useGetCoursesQuery();
  const [enrollCourse, { isLoading: isEnrolling }] = useEnrollCourseMutation();
  const user = getUserInfo();

  const handleEnroll = async (courseId: string, courseName: string) => {
    if (!user) {
      toast.error("Please login to enroll in courses");
      return;
    }
    if (user.role !== "volunteer") {
      toast.error("Only registered volunteers can enroll in certified training courses");
      return;
    }

    try {
      await enrollCourse({ courseId }).unwrap();
      toast.success(`Successfully enrolled in ${courseName}!`);
    } catch (err: any) {
      toast.error(err?.message || "Enrollment failed or already enrolled");
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1 bg-teal-50 border border-teal-200 rounded-full text-xs font-semibold text-teal-700">
          <GraduationCap className="w-4 h-4 text-teal-600" />
          <span>Accredited Medical Responder Certifications</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Training & Certification Courses
        </h1>
        <p className="text-sm text-slate-600">
          Enhance your life-saving capabilities with certified instructors and receive verifiable QR certificates.
        </p>
      </div>

      {isLoading ? (
        <div className="py-20 text-center text-slate-400 text-sm flex items-center justify-center space-x-2">
          <Loader2 className="w-5 h-5 animate-spin text-teal-600" />
          <span>Loading certified training courses...</span>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {(courses || []).map((course: any) => (
            <div
              key={course.courseId || course.id}
              className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden flex flex-col justify-between hover:shadow-md hover:border-teal-300 transition"
            >
              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold px-3 py-1 bg-teal-50 text-teal-700 rounded-lg">
                    {course.duration} Months Program
                  </span>
                  <div className="flex items-center space-x-1 text-xs text-slate-500">
                    <Calendar className="w-3.5 h-3.5 text-teal-600" />
                    <span>{course.startDate ? new Date(course.startDate).toLocaleDateString() : "Open"}</span>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-slate-900 line-clamp-2">
                  {course.courseName}
                </h3>

                <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-100 space-y-1.5">
                  <p className="text-xs font-bold text-slate-700 flex items-center space-x-1.5">
                    <UserCheck className="w-4 h-4 text-teal-600" />
                    <span>Trainer: {course.trainerName || "Senior Medical Instructor"}</span>
                  </p>
                  <p className="text-[11px] text-slate-500">{course.trainerEmail || "medical.trainer@medhelp.org"}</p>
                </div>

                <ul className="space-y-1.5 text-xs text-slate-600 pt-1">
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-3.5 h-3.5 text-teal-600" />
                    <span>Clinical Hands-on Simulation</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Award className="w-3.5 h-3.5 text-teal-600" />
                    <span>Verifiable PDF Certificate with QR</span>
                  </li>
                </ul>
              </div>

              <div className="p-6 pt-0">
                {user?.role === "volunteer" ? (
                  <button
                    onClick={() => handleEnroll(course.courseId || course.id, course.courseName)}
                    disabled={isEnrolling}
                    className="w-full py-3 bg-teal-600 hover:bg-teal-700 active:scale-[0.99] text-white font-bold rounded-xl text-xs transition shadow-sm"
                  >
                    Enroll Now (Free)
                  </button>
                ) : user ? (
                  <div className="text-center py-2 text-xs text-slate-400 bg-slate-50 rounded-xl">
                    Volunteers only
                  </div>
                ) : (
                  <Link
                    href="/register?role=volunteer"
                    className="block w-full text-center py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-xs transition shadow-sm"
                  >
                    Join as Volunteer to Enroll
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
