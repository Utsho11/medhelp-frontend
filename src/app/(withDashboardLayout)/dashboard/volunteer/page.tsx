"use client";

import React, { useState } from "react";
import {
  Radio,
  MapPin,
  CheckCircle2,
  AlertCircle,
  Phone,
  Clock,
  Award,
  Download,
  Loader2,
  Navigation,
  ShieldAlert,
} from "lucide-react";
import {
  useGetHelpForVolunteerQuery,
  useGetRunningServicesQuery,
  useGetVolunteerServiceHistoryQuery,
  useUpdateHelpStatusMutation,
  useCompleteHelpMutation,
} from "@/src/redux/api/helpApi";
import {
  useGetVolunteerAvailabilityQuery,
  useUpdateVolunteerAvailabilityMutation,
} from "@/src/redux/api/userApi";
import { useGetVolunteerEnrollmentsQuery } from "@/src/redux/api/courseApi";
import { BASE_API_URL } from "@/src/constants/constants";
import ResponderChat from "@/src/components/emergency/ResponderChat";
import LiveTrackerMap from "@/src/components/emergency/LiveTrackerMap";
import { toast } from "sonner";

export default function VolunteerDashboard() {
  const { data: availabilityData, refetch: refetchAvail } = useGetVolunteerAvailabilityQuery(undefined);
  const [updateAvailability, { isLoading: isUpdatingAvail }] = useUpdateVolunteerAvailabilityMutation();

  const { data: nearbyHelps, isLoading: isHelpsLoading, refetch: refetchNearby } = useGetHelpForVolunteerQuery();
  const { data: runningServices, refetch: refetchRunning } = useGetRunningServicesQuery();
  const { data: serviceHistory } = useGetVolunteerServiceHistoryQuery();
  const { data: enrollments } = useGetVolunteerEnrollmentsQuery();

  const [updateHelpStatus, { isLoading: isAccepting }] = useUpdateHelpStatusMutation();
  const [completeHelp, { isLoading: isCompleting }] = useCompleteHelpMutation();

  const currentStatus = availabilityData?.is_available || "notAvailable";

  const handleStatusToggle = (newStatus: "available" | "notAvailable" | "inService") => {
    if (!navigator.geolocation) {
      toast.error("Geolocation is required to update availability");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          await updateAvailability({
            isAvailable: newStatus,
            latitude: pos.coords.latitude,
            longitude: pos.coords.longitude,
          }).unwrap();
          toast.success(`Status updated to: ${newStatus}`);
          refetchAvail();
          refetchNearby();
        } catch (err: any) {
          toast.error(err?.message || "Failed to update availability");
        }
      },
      async () => {
        try {
          await updateAvailability({
            isAvailable: newStatus,
            latitude: 23.8103,
            longitude: 90.4125,
          }).unwrap();
          toast.success(`Status updated to: ${newStatus} (Default location)`);
          refetchAvail();
          refetchNearby();
        } catch (err: any) {
          toast.error("Failed to update status");
        }
      }
    );
  };

  const handleAcceptHelp = async (helpId: string) => {
    try {
      await updateHelpStatus({ helpId }).unwrap();
      toast.success("🚨 Emergency Accepted! En route to patient.");
      refetchNearby();
      refetchRunning();
      refetchAvail();
    } catch (err: any) {
      toast.error(err?.message || "Failed to accept emergency request");
    }
  };

  const handleCompleteHelp = async (helpId: string) => {
    try {
      await completeHelp({ helpId }).unwrap();
      toast.success("✅ Emergency mission completed!");
      refetchRunning();
      refetchAvail();
    } catch (err: any) {
      toast.error(err?.message || "Failed to complete emergency");
    }
  };

  return (
    <div className="space-y-8">
      {/* Top Banner: Availability Controller */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-1 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start space-x-2">
            <Radio className="w-5 h-5 text-teal-600 animate-pulse" />
            <h1 className="text-2xl font-bold text-slate-900">Volunteer Mission Center</h1>
          </div>
          <p className="text-xs text-slate-500">
            Current Status: <span className="font-bold text-slate-800 capitalize">{currentStatus}</span>
          </p>
        </div>

        <div className="flex items-center gap-2 p-1.5 bg-slate-100 rounded-2xl">
          <button
            onClick={() => handleStatusToggle("available")}
            disabled={isUpdatingAvail}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
              currentStatus === "available"
                ? "bg-emerald-600 text-white shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            🟢 Available / On-Duty
          </button>
          <button
            onClick={() => handleStatusToggle("notAvailable")}
            disabled={isUpdatingAvail}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
              currentStatus === "notAvailable"
                ? "bg-slate-700 text-white shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            ⚪ Off-Duty
          </button>
        </div>
      </div>

      {/* Active Mission Workspace (If inService) */}
      {runningServices && runningServices.length > 0 && (
        <div className="bg-rose-50 border-2 border-rose-500 rounded-3xl p-6 sm:p-8 shadow-lg space-y-6 animate-in fade-in">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <ShieldAlert className="w-6 h-6 text-rose-600 animate-bounce" />
              <h2 className="text-lg font-bold text-rose-900 uppercase tracking-wide">
                ACTIVE RESCUE MISSION IN PROGRESS
              </h2>
            </div>
            <span className="text-xs font-bold px-3 py-1 bg-rose-600 text-white rounded-lg">
              Status: En Route
            </span>
          </div>

          {runningServices.map((service: any) => (
            <div key={service.id} className="space-y-6">
              <div className="bg-white p-5 rounded-2xl border border-rose-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-base font-bold text-slate-900">
                    Patient: {service.patientName || "Emergency Caller"}
                  </p>
                  <div className="flex items-center space-x-4 text-xs text-slate-600">
                    <span className="flex items-center space-x-1">
                      <Phone className="w-3.5 h-3.5 text-rose-600" />
                      <span>{service.patientPhone || "Phone line active"}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <MapPin className="w-3.5 h-3.5 text-rose-600" />
                      <span>{service.patientAddress || "GPS pinpointed"}</span>
                    </span>
                  </div>
                </div>

                <div className="flex items-center space-x-3 w-full sm:w-auto">
                  <button
                    onClick={() => handleCompleteHelp(service.id)}
                    disabled={isCompleting}
                    className="w-full sm:w-auto px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition shadow-md"
                  >
                    Mark Mission Complete
                  </button>
                </div>
              </div>

              {/* Real-time Map and In-App Responder Chat Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <LiveTrackerMap
                  helpId={service.id}
                  patientLat={Number(service.latitude) || 23.8103}
                  patientLon={Number(service.longitude) || 90.4125}
                  initialVolunteerLat={availabilityData?.latitude}
                  initialVolunteerLon={availabilityData?.longitude}
                />
                <ResponderChat helpId={service.id} />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Nearby Emergency Radar (Within 10 km) */}
      <div id="radar" className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center space-x-2">
            <Navigation className="w-5 h-5 text-teal-600" />
            <h2 className="text-lg font-bold text-slate-900">Nearby SOS Radar (Within 10 km)</h2>
          </div>
          <span className="text-xs font-bold px-2.5 py-1 bg-teal-50 text-teal-700 rounded-lg">
            Live Database Geospatial Proximity
          </span>
        </div>

        {isHelpsLoading ? (
          <div className="py-12 text-center text-slate-400 text-sm flex items-center justify-center space-x-2">
            <Loader2 className="w-4 h-4 animate-spin text-teal-600" />
            <span>Scanning for local emergency broadcasts...</span>
          </div>
        ) : !nearbyHelps || nearbyHelps.length === 0 ? (
          <div className="py-12 text-center text-slate-400 text-sm space-y-2">
            <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto" />
            <p className="font-semibold text-slate-700">No Pending Emergency Calls in Your Area</p>
            <p className="text-xs">Your radio is listening for new SOS broadcasts in real time.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {nearbyHelps.map((help: any) => (
              <div
                key={help.id}
                className="p-5 rounded-2xl border border-rose-200 bg-rose-50/40 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold px-2.5 py-1 bg-rose-600 text-white rounded-md">
                      {help.distance_km ? `${help.distance_km} km away` : "Nearby"}
                    </span>
                    <span className="text-[11px] text-slate-400 font-mono">
                      {help.created_at ? new Date(help.created_at).toLocaleTimeString() : "Just now"}
                    </span>
                  </div>
                  <h4 className="font-bold text-slate-900 text-base">
                    Patient: {help.patientName || "Emergency Caller"}
                  </h4>
                  <p className="text-xs text-slate-600 flex items-center space-x-1">
                    <MapPin className="w-3.5 h-3.5 text-rose-600" />
                    <span>{help.patientAddress || "Coordinates broadcasted"}</span>
                  </p>
                </div>

                <button
                  onClick={() => handleAcceptHelp(help.id)}
                  disabled={isAccepting || currentStatus === "inService"}
                  className="w-full py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl text-xs transition shadow-sm"
                >
                  Accept & Dispatch Response
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Enrolled Courses & Downloadable PDF Certificates */}
      <div id="certificates" className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center space-x-2">
            <Award className="w-5 h-5 text-teal-600" />
            <h2 className="text-lg font-bold text-slate-900">My Training & Verified Certificates</h2>
          </div>
        </div>

        {!enrollments || enrollments.length === 0 ? (
          <p className="text-xs text-slate-500">You are not yet enrolled in any training courses.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {enrollments.map((enr: any) => (
              <div
                key={enr.enrollmentId || enr.courseName}
                className="p-5 bg-slate-50 rounded-2xl border border-slate-200 flex items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <h4 className="font-bold text-slate-900 text-sm">{enr.courseName}</h4>
                  <p className="text-xs text-slate-500">Trainer: {enr.trainerName}</p>
                </div>
                {enr.enrollmentId && (
                  <a
                    href={`${BASE_API_URL}/certificates/download/${enr.enrollmentId}`}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3.5 py-2 bg-teal-600 hover:bg-teal-700 text-white font-semibold text-xs rounded-xl transition flex items-center space-x-1.5 shrink-0"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download PDF</span>
                  </a>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
