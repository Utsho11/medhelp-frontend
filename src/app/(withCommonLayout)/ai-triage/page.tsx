"use client";

import React, { useState } from "react";
import {
  BrainCircuit,
  AlertTriangle,
  CheckCircle2,
  PhoneCall,
  Sparkles,
  Loader2,
  ShieldAlert,
  ArrowRight,
} from "lucide-react";
import { useTriageSymptomsMutation } from "@/src/redux/api/aiApi";
import { IAITriageResult } from "@/src/types";
import { toast } from "sonner";

export default function AITriagePage() {
  const [symptoms, setSymptoms] = useState("");
  const [patientAge, setPatientAge] = useState<number | "">("");
  const [gender, setGender] = useState<"Male" | "Female" | "Other">("Male");
  const [isConscious, setIsConscious] = useState(true);
  const [isBreathingNormally, setIsBreathingNormally] = useState(true);

  const [triageSymptoms, { isLoading }] = useTriageSymptomsMutation();
  const [assessment, setAssessment] = useState<IAITriageResult | null>(null);

  const handleTriage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!symptoms.trim()) {
      toast.error("Please describe the patient's symptoms or emergency");
      return;
    }

    try {
      const res = await triageSymptoms({
        symptoms,
        patientAge: patientAge ? Number(patientAge) : undefined,
        gender,
        isConscious,
        isBreathingNormally,
      }).unwrap();

      setAssessment(res);
      toast.success("AI Triage Analysis Complete!");
    } catch (err: any) {
      toast.error(err?.message || "Failed to generate AI triage assessment");
    }
  };

  const getSeverityBadge = (level: number) => {
    switch (level) {
      case 1:
        return {
          bg: "bg-rose-100 text-rose-800 border-rose-300",
          label: "ESI-1: Resuscitation / Immediate Life-Threat",
        };
      case 2:
        return {
          bg: "bg-amber-100 text-amber-800 border-amber-300",
          label: "ESI-2: Emergent / High Risk",
        };
      case 3:
        return {
          bg: "bg-yellow-100 text-yellow-800 border-yellow-300",
          label: "ESI-3: Urgent",
        };
      default:
        return {
          bg: "bg-teal-100 text-teal-800 border-teal-300",
          label: "ESI-4/5: Semi-Urgent / Non-Urgent",
        };
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1 bg-teal-50 border border-teal-200 rounded-full text-xs font-semibold text-teal-700">
          <BrainCircuit className="w-4 h-4 text-teal-600" />
          <span>Google Gemini Emergency Triage Engine</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          AI Symptom Triage & First-Aid Assistant
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto">
          Describe the situation to instantly evaluate life-threatening severity levels and receive immediate step-by-step first-aid protocols.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Triage Input Form */}
        <div className="lg:col-span-6 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-5">
          <h2 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-teal-600" />
            <span>Emergency Input</span>
          </h2>

          <form onSubmit={handleTriage} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Describe Symptoms / Observations *
              </label>
              <textarea
                value={symptoms}
                onChange={(e) => setSymptoms(e.target.value)}
                placeholder="e.g., 55 year old male collapsed, severe chest tightness radiating to left arm, sweating heavily, difficulty breathing..."
                rows={4}
                required
                className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Patient Age
                </label>
                <input
                  type="number"
                  value={patientAge}
                  onChange={(e) => setPatientAge(e.target.value === "" ? "" : Number(e.target.value))}
                  placeholder="e.g. 45"
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Gender
                </label>
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value as any)}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:outline-none bg-white"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            {/* Quick Status Toggles */}
            <div className="space-y-2 pt-2 border-t border-slate-100">
              <label className="flex items-center justify-between text-xs font-medium text-slate-700 p-2.5 rounded-xl bg-slate-50 border border-slate-100 cursor-pointer">
                <span>Is the patient conscious?</span>
                <input
                  type="checkbox"
                  checked={isConscious}
                  onChange={(e) => setIsConscious(e.target.checked)}
                  className="w-4 h-4 text-teal-600 rounded"
                />
              </label>

              <label className="flex items-center justify-between text-xs font-medium text-slate-700 p-2.5 rounded-xl bg-slate-50 border border-slate-100 cursor-pointer">
                <span>Is the patient breathing normally?</span>
                <input
                  type="checkbox"
                  checked={isBreathingNormally}
                  onChange={(e) => setIsBreathingNormally(e.target.checked)}
                  className="w-4 h-4 text-teal-600 rounded"
                />
              </label>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 bg-teal-600 hover:bg-teal-700 active:scale-[0.99] text-white font-bold rounded-xl transition shadow-md shadow-teal-600/20 flex items-center justify-center space-x-2 text-sm"
            >
              {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  <BrainCircuit className="w-5 h-5" />
                  <span>ANALYZE SEVERITY & GET FIRST-AID</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Assessment Output Display */}
        <div className="lg:col-span-6 space-y-4">
          {assessment ? (
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-5 animate-in fade-in">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <span
                  className={`text-xs font-extrabold px-3 py-1.5 rounded-xl border ${
                    getSeverityBadge(assessment.severityLevel).bg
                  }`}
                >
                  {getSeverityBadge(assessment.severityLevel).label}
                </span>

                {assessment.requiresAmbulance && (
                  <span className="text-xs font-bold text-rose-600 flex items-center space-x-1">
                    <PhoneCall className="w-3.5 h-3.5" />
                    <span>Ambulance Required</span>
                  </span>
                )}
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Clinical Assessment
                </h3>
                <p className="text-sm font-semibold text-slate-800 mt-1">
                  {assessment.summary}
                </p>
              </div>

              {/* Immediate Steps Checklist */}
              <div className="space-y-2 pt-2 border-t border-slate-100">
                <h4 className="text-xs font-bold uppercase tracking-wider text-teal-700">
                  Immediate Bystander Actions:
                </h4>
                <ul className="space-y-2">
                  {assessment.immediateFirstAidSteps.map((step, idx) => (
                    <li
                      key={idx}
                      className="text-xs text-slate-700 flex items-start space-x-2 bg-teal-50/50 p-2.5 rounded-xl border border-teal-100/60"
                    >
                      <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Responder Notes */}
              {assessment.responderNotes?.length > 0 && (
                <div className="space-y-2 pt-2 border-t border-slate-100">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-rose-700">
                    First-Responder Preparation:
                  </h4>
                  <ul className="space-y-1 text-xs text-slate-600">
                    {assessment.responderNotes.map((note, idx) => (
                      <li key={idx} className="flex items-center space-x-1.5">
                        <AlertTriangle className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ) : (
            <div className="bg-white p-8 rounded-3xl border border-slate-200/80 text-center space-y-4 py-16">
              <div className="w-14 h-14 bg-teal-50 text-teal-600 rounded-2xl flex items-center justify-center mx-auto">
                <BrainCircuit className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-slate-800">Awaiting Emergency Details</h3>
              <p className="text-xs text-slate-500 max-w-xs mx-auto leading-relaxed">
                Fill in the form on the left to receive immediate AI clinical evaluation and first-aid instructions.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
