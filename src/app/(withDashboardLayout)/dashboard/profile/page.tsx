"use client";

import React, { useState } from "react";
import { User, Mail, Phone, MapPin, Shield, Calendar, HeartPulse } from "lucide-react";
import { getUserInfo } from "@/src/services/auth.services";

export default function ProfilePage() {
  const user = getUserInfo();

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6 border-b border-slate-100 pb-6">
          <div className="w-20 h-20 rounded-3xl bg-teal-600 text-white font-extrabold text-2xl flex items-center justify-center shadow-lg shadow-teal-600/20">
            {user?.name?.charAt(0) || "U"}
          </div>
          <div className="text-center sm:text-left space-y-1">
            <h1 className="text-2xl font-bold text-slate-900">{user?.name || "MedHelp User"}</h1>
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <span className="px-3 py-1 bg-teal-50 text-teal-700 font-bold text-xs rounded-full border border-teal-200/60 uppercase">
                {user?.role || "Patient"}
              </span>
              <span className="text-xs text-slate-400 font-mono">ID: {user?.id}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-center space-x-3">
            <Mail className="w-5 h-5 text-teal-600 shrink-0" />
            <div>
              <span className="text-[11px] font-semibold text-slate-400 block">Email Address</span>
              <span className="text-sm font-bold text-slate-800">{user?.email || "Not configured"}</span>
            </div>
          </div>

          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-center space-x-3">
            <Phone className="w-5 h-5 text-teal-600 shrink-0" />
            <div>
              <span className="text-[11px] font-semibold text-slate-400 block">Phone Number</span>
              <span className="text-sm font-bold text-slate-800">{user?.phone || "Not configured"}</span>
            </div>
          </div>

          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-center space-x-3 sm:col-span-2">
            <MapPin className="w-5 h-5 text-teal-600 shrink-0" />
            <div>
              <span className="text-[11px] font-semibold text-slate-400 block">Address</span>
              <span className="text-sm font-bold text-slate-800">{user?.address || "Not configured"}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
