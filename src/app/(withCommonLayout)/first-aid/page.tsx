"use client";

import React, { useState } from "react";
import { BookOpen, Search, Sparkles, CheckCircle2, AlertOctagon, AlertTriangle, ShieldCheck } from "lucide-react";
import { useGetFirstAidGuideQuery } from "@/src/redux/api/aiApi";

export default function FirstAidPage() {
  const [searchTopic, setSearchTopic] = useState("cardiac arrest CPR");
  const [inputVal, setInputVal] = useState("");

  const { data: guide, isFetching } = useGetFirstAidGuideQuery(searchTopic, {
    skip: !searchTopic,
  });

  const popularTopics = [
    "cardiac arrest CPR",
    "choking adult",
    "severe bleeding",
    "burns treatment",
    "snake bite",
    "heat stroke",
    "fracture stabilization",
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputVal.trim()) {
      setSearchTopic(inputVal.trim());
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="text-center space-y-3">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1 bg-teal-50 border border-teal-200 rounded-full text-xs font-semibold text-teal-700">
          <BookOpen className="w-4 h-4 text-teal-600" />
          <span>Accredited Clinical First-Aid Protocols</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          First-Aid Emergency Guide Library
        </h1>
        <p className="text-sm text-slate-600 max-w-lg mx-auto">
          Instant step-by-step guidance for life-threatening situations and home emergencies.
        </p>
      </div>

      {/* Search Bar */}
      <form onSubmit={handleSearch} className="max-w-xl mx-auto relative">
        <input
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          placeholder="Search emergency topic (e.g. choking, seizure, bleeding)..."
          className="w-full pl-11 pr-24 py-3.5 text-sm border border-slate-300 rounded-2xl focus:ring-2 focus:ring-teal-500 focus:outline-none shadow-sm"
        />
        <Search className="w-5 h-5 text-slate-400 absolute left-4 top-4" />
        <button
          type="submit"
          className="absolute right-2 top-2 px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white font-semibold text-xs rounded-xl transition"
        >
          Search
        </button>
      </form>

      {/* Quick Topic Chips */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {popularTopics.map((topic) => (
          <button
            key={topic}
            onClick={() => setSearchTopic(topic)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition border ${
              searchTopic.toLowerCase() === topic.toLowerCase()
                ? "bg-teal-600 text-white border-teal-600 shadow-sm"
                : "bg-white text-slate-700 border-slate-200 hover:border-teal-300"
            }`}
          >
            {topic}
          </button>
        ))}
      </div>

      {/* Guide Card */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-teal-600" />
            <h2 className="text-xl font-bold text-slate-900 capitalize">
              Protocol: {guide?.topic || searchTopic}
            </h2>
          </div>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-teal-50 text-teal-700">
            Emergency Standard
          </span>
        </div>

        {isFetching ? (
          <div className="py-16 text-center text-slate-400 text-sm animate-pulse">
            Generating clinical first-aid protocol with Gemini...
          </div>
        ) : (
          <div className="space-y-6">
            {/* Do List */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-teal-700 flex items-center space-x-1.5">
                <CheckCircle2 className="w-4 h-4" />
                <span>Immediate Actions (Do This)</span>
              </h3>
              <ul className="space-y-2.5">
                {(guide?.doList || guide?.steps || []).map((step, idx) => (
                  <li
                    key={idx}
                    className="p-3 bg-teal-50/50 rounded-xl border border-teal-100 text-sm text-slate-800 flex items-start space-x-3"
                  >
                    <span className="w-5 h-5 rounded-full bg-teal-600 text-white font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Do Not List */}
            {guide?.doNotList && guide.doNotList.length > 0 && (
              <div className="space-y-3 pt-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-rose-700 flex items-center space-x-1.5">
                  <AlertOctagon className="w-4 h-4" />
                  <span>Critical Mistakes (Do NOT Do This)</span>
                </h3>
                <ul className="space-y-2">
                  {guide.doNotList.map((item, idx) => (
                    <li
                      key={idx}
                      className="p-3 bg-rose-50/50 rounded-xl border border-rose-100 text-xs text-rose-900 flex items-start space-x-2.5"
                    >
                      <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {guide?.warning && (
              <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200 text-xs text-amber-900 flex items-center space-x-2">
                <ShieldCheck className="w-4 h-4 text-amber-700 shrink-0" />
                <span>{guide.warning}</span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
