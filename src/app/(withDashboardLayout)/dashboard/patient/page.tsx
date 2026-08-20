"use client";

import React, { useState } from "react";
import { AlertCircle, Clock, HeartPulse, History, Phone, ShieldCheck, UserCheck } from "lucide-react";
import { useGetPatientHelpHistoryQuery } from "@/src/redux/api/helpApi";
import SOSModal from "@/src/components/shared/SOSModal";

export default function PatientDashboard() {
  const [isSOSOpen, setIsSOSOpen] = useState(false);
  const { data: helpHistory, isLoading } = useGetPatientHelpHistoryQuery();

  return (
    <div className="space-y-8">
      {/* Quick Action SOS Banner */}
      <div className="bg-gradient-to-r from-rose-600 via-rose-700 to-rose-800 rounded-3xl p-8 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left">
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-white/20 rounded-full text-xs font-bold text-white">
            <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
            <span>24/7 First-Responder Network</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black">Need Immediate Medical Help?</h1>
          <p className="text-xs sm:text-sm text-rose-100 max-w-md">
            Trigger an instant SOS broadcast to alert certified nearby volunteers within a 10 km radius with your exact GPS location.
          </p>
        </div>

        <button
          onClick={() => setIsSOSOpen(true)}
          className="px-8 py-4 bg-white hover:bg-rose-50 active:scale-[0.98] text-rose-700 font-extrabold text-base rounded-2xl transition shadow-lg shrink-0 flex items-center space-x-3 emergency-pulse"
        >
          <AlertCircle className="w-6 h-6 text-rose-600 animate-bounce" />
          <span>BROADCAST EMERGENCY SOS</span>
        </button>
      </div>

      {/* Emergency History Table */}
      <div id="history" className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center space-x-2">
            <History className="w-5 h-5 text-teal-600" />
            <h2 className="text-lg font-bold text-slate-900">My Emergency Request History</h2>
          </div>
        </div>

        {isLoading ? (
          <div className="py-12 text-center text-slate-400 text-sm">
            Loading emergency records...
          </div>
        ) : !helpHistory || helpHistory.length === 0 ? (
          <div className="py-12 text-center text-slate-400 text-sm space-y-2">
            <ShieldCheck className="w-8 h-8 text-teal-500 mx-auto" />
            <p className="font-semibold text-slate-700">No Emergency History</p>
            <p className="text-xs">You have not triggered any emergency help requests.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 font-bold border-b border-slate-200">
                <tr>
                  <th className="p-3">Status</th>
                  <th className="p-3">Assigned Responder</th>
                  <th className="p-3">Responder Phone</th>
                  <th className="p-3">Request Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {helpHistory.map((row: any) => (
                  <tr key={row.id} className="hover:bg-slate-50/80">
                    <td className="p-3">
                      <span
                        className={`px-2.5 py-1 rounded-md font-bold text-[11px] ${
                          row.status === "completed"
                            ? "bg-emerald-100 text-emerald-800"
                            : row.status === "assigned"
                            ? "bg-sky-100 text-sky-800"
                            : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {row.status}
                      </span>
                    </td>
                    <td className="p-3 font-semibold">{row.volunteerName || "Seeking responder..."}</td>
                    <td className="p-3 font-mono">{row.volunteerPhone || "-"}</td>
                    <td className="p-3 text-slate-500">
                      {row.helpDate ? new Date(row.helpDate).toLocaleString() : "-"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <SOSModal isOpen={isSOSOpen} onClose={() => setIsSOSOpen(false)} />
    </div>
  );
}
