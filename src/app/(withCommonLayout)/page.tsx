"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  BrainCircuit,
  MapPin,
  ShieldCheck,
  Users,
  GraduationCap,
  Sparkles,
  ArrowRight,
  PhoneCall,
  Clock,
  HeartPulse,
} from "lucide-react";
import SOSModal from "@/src/components/shared/SOSModal";
import { useGetDashboardStatsQuery } from "@/src/redux/api/authApi";
import { useGetCoursesQuery } from "@/src/redux/api/courseApi";

export default function HomePage() {
  const [isSOSOpen, setIsSOSOpen] = useState(false);
  const { data: stats } = useGetDashboardStatsQuery();
  const { data: courses } = useGetCoursesQuery();

  const emergencyFeatures = [
    {
      icon: MapPin,
      title: "Real-Time GPS Dispatch",
      description:
        "Sub-second volunteer matching within 10 km radius using native spatial database calculations.",
      badge: "Socket.IO Live",
      color: "bg-rose-50 text-rose-600 border-rose-100",
    },
    {
      icon: BrainCircuit,
      title: "AI Emergency Triage",
      description:
        "Instant clinical symptom analysis, Emergency Severity Index (ESI) rating, and immediate bystander first-aid steps.",
      badge: "Google Gemini",
      color: "bg-teal-50 text-teal-600 border-teal-100",
    },
    {
      icon: GraduationCap,
      title: "Certified Training Network",
      description:
        "Accredited CPR, BLS, and Trauma courses taught by certified medical trainers with verifiable QR certificates.",
      badge: "QR Verified",
      color: "bg-sky-50 text-sky-600 border-sky-100",
    },
  ];

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-teal-50/70 via-white to-slate-50 pt-16 pb-24 border-b border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto space-y-6">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 bg-rose-50 border border-rose-200/80 rounded-full text-xs font-semibold text-rose-700 animate-pulse">
              <span className="w-2 h-2 rounded-full bg-rose-600" />
              <span>Rapid First-Responder Network Active</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-black text-slate-900 tracking-tight leading-tight">
              Instant Medical Help <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-cyan-600">
                When Seconds Count
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Connect immediately with nearby certified volunteers, track responding medics live on a map, and get instant AI-guided emergency first-aid while help is en route.
            </p>

            {/* Main Action Area: Big SOS Button & AI Triage CTA */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <button
                onClick={() => setIsSOSOpen(true)}
                className="w-full sm:w-auto px-8 py-4 bg-rose-600 hover:bg-rose-700 active:scale-[0.98] text-white font-extrabold text-lg rounded-2xl transition shadow-xl shadow-rose-600/30 flex items-center justify-center space-x-3 emergency-pulse"
              >
                <AlertCircle className="w-6 h-6 animate-bounce" />
                <span>DISPATCH EMERGENCY SOS</span>
              </button>

              <Link
                href="/ai-triage"
                className="w-full sm:w-auto px-7 py-4 bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 font-bold text-base rounded-2xl transition shadow-sm flex items-center justify-center space-x-2.5"
              >
                <Sparkles className="w-5 h-5 text-teal-600" />
                <span>AI Symptom Triage</span>
              </Link>
            </div>

            <div className="flex items-center justify-center space-x-6 text-xs font-medium text-slate-500 pt-2">
              <span className="flex items-center space-x-1">
                <Clock className="w-4 h-4 text-teal-600" />
                <span>Avg. Response: &lt; 4 Mins</span>
              </span>
              <span className="flex items-center space-x-1">
                <ShieldCheck className="w-4 h-4 text-teal-600" />
                <span>100% Free Public Service</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Real-time Network Metrics */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100">
          <div className="text-center p-4 border-r border-slate-100 last:border-0">
            <p className="text-3xl sm:text-4xl font-extrabold text-teal-600">
              {stats?.totalActiveVolunteers || 14}+
            </p>
            <p className="text-xs sm:text-sm font-medium text-slate-500 mt-1">Active Responders</p>
          </div>
          <div className="text-center p-4 border-r border-slate-100 last:border-0">
            <p className="text-3xl sm:text-4xl font-extrabold text-slate-900">
              {stats?.totalHelps || 89}+
            </p>
            <p className="text-xs sm:text-sm font-medium text-slate-500 mt-1">Emergencies Resolved</p>
          </div>
          <div className="text-center p-4 border-r border-slate-100 last:border-0">
            <p className="text-3xl sm:text-4xl font-extrabold text-cyan-600">
              {stats?.totalCourses || 6}+
            </p>
            <p className="text-xs sm:text-sm font-medium text-slate-500 mt-1">Training Courses</p>
          </div>
          <div className="text-center p-4">
            <p className="text-3xl sm:text-4xl font-extrabold text-rose-600">99.8%</p>
            <p className="text-xs sm:text-sm font-medium text-slate-500 mt-1">Uptime & Dispatch</p>
          </div>
        </div>
      </section>

      {/* Core Feature Pillars */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-extrabold text-slate-900">Enterprise Emergency Capabilities</h2>
          <p className="text-sm text-slate-600 max-w-xl mx-auto">
            Engineered with modern fullstack architecture to handle high-concurrency medical dispatches.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {emergencyFeatures.map((feat, idx) => (
            <div
              key={idx}
              className="p-8 bg-white rounded-3xl border border-slate-200/80 shadow-sm hover:shadow-md transition space-y-4 relative"
            >
              <div className="flex items-center justify-between">
                <div className={`w-12 h-12 rounded-2xl ${feat.color} border flex items-center justify-center`}>
                  <feat.icon className="w-6 h-6" />
                </div>
                <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700">
                  {feat.badge}
                </span>
              </div>
              <h3 className="text-xl font-bold text-slate-900">{feat.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{feat.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* AI Triage Teaser Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-teal-900 via-slate-900 to-cyan-950 rounded-3xl p-8 sm:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl">
          <div className="space-y-4 max-w-xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1 bg-teal-500/20 text-teal-300 rounded-lg text-xs font-semibold">
              <Sparkles className="w-4 h-4 text-teal-400" />
              <span>Powered by Google Gemini</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-black">
              Unsure what to do? Get AI Emergency Clinical Guidance
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Describe symptoms in plain text to evaluate life-threatening danger levels (ESI 1–5) and receive step-by-step first-aid protocols while emergency units travel.
            </p>
          </div>
          <Link
            href="/ai-triage"
            className="px-6 py-3.5 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold rounded-xl transition shadow-lg shrink-0 flex items-center space-x-2 text-sm"
          >
            <span>Start Free AI Triage</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Featured First-Aid Training Courses */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Accredited First-Aid Courses</h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Get certified and join our active emergency response roster
            </p>
          </div>
          <Link
            href="/courses"
            className="text-sm font-semibold text-teal-600 hover:text-teal-700 flex items-center space-x-1"
          >
            <span>View all courses</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {(courses || []).slice(0, 3).map((course: any) => (
            <div
              key={course.courseId || course.id}
              className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4 hover:border-teal-300 transition"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold px-2.5 py-1 bg-teal-50 text-teal-700 rounded-md">
                  {course.duration} Months Duration
                </span>
                <span className="text-xs text-slate-400 font-mono">
                  {course.startDate ? new Date(course.startDate).toLocaleDateString() : "Rolling"}
                </span>
              </div>
              <h4 className="text-lg font-bold text-slate-900 line-clamp-1">{course.courseName}</h4>
              <p className="text-xs text-slate-500">Lead Trainer: <span className="font-semibold text-slate-700">{course.trainerName || "Certified Instructor"}</span></p>
              <Link
                href="/courses"
                className="block w-full text-center py-2.5 bg-slate-50 hover:bg-teal-50 text-teal-700 font-semibold rounded-xl text-xs transition border border-slate-200/80"
              >
                Enroll in Course
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* SOS Modal Trigger Component */}
      <SOSModal isOpen={isSOSOpen} onClose={() => setIsSOSOpen(false)} />
    </div>
  );
}
