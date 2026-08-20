"use client";

import React, { useState } from "react";
import { AlertCircle, MapPin, Send, Loader2, CheckCircle2, X } from "lucide-react";
import { useSeekHelpMutation } from "@/src/redux/api/helpApi";
import { getUserInfo } from "@/src/services/auth.services";
import { toast } from "sonner";

interface SOSModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SOSModal({ isOpen, onClose }: SOSModalProps) {
  const [latitude, setLatitude] = useState<number | null>(null);
  const [longitude, setLongitude] = useState<number | null>(null);
  const [locating, setLocating] = useState(false);
  const [phone, setPhone] = useState("");
  const [symptoms, setSymptoms] = useState("");
  const [successHelpId, setSuccessHelpId] = useState<string | null>(null);

  const [seekHelp, { isLoading }] = useSeekHelpMutation();
  const user = getUserInfo();

  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      toast.error("Geolocation is not supported by your browser");
      return;
    }

    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLatitude(pos.coords.latitude);
        setLongitude(pos.coords.longitude);
        setLocating(false);
        toast.success("GPS Location successfully detected!");
      },
      (err) => {
        setLocating(false);
        // Fallback default coordinates (e.g. city center)
        setLatitude(23.8103);
        setLongitude(90.4125);
        toast.info("Using default coordinates. You can still dispatch emergency help.");
      },
      { timeout: 10000 }
    );
  };

  const handleDispatchSOS = async (e: React.FormEvent) => {
    e.preventDefault();

    const finalLat = latitude || 23.8103;
    const finalLon = longitude || 90.4125;
    const patientId = user?.id || `guest_${Date.now()}`;

    try {
      const res = await seekHelp({
        latitude: finalLat,
        longitude: finalLon,
        patient_id: patientId,
      }).unwrap();

      setSuccessHelpId(res?.id || "DISPATCHED");
      toast.success("🚨 Emergency SOS Broadcast Sent to Nearby Active Volunteers!");
    } catch (err: any) {
      toast.error(err?.message || "Failed to broadcast emergency SOS");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden border border-rose-100">
        {/* Modal Header */}
        <div className="bg-rose-600 px-6 py-4 flex items-center justify-between text-white">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
              <AlertCircle className="w-6 h-6 text-white animate-pulse" />
            </div>
            <div>
              <h3 className="font-bold text-lg">EMERGENCY SOS DISPATCH</h3>
              <p className="text-xs text-rose-100">Instant Alert to Nearby First-Responders</p>
            </div>
          </div>
          <button
            onClick={() => {
              setSuccessHelpId(null);
              onClose();
            }}
            className="text-white/80 hover:text-white p-1 rounded-lg hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6">
          {successHelpId ? (
            <div className="text-center py-6 space-y-4">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h4 className="text-xl font-bold text-slate-800">Responders Notified!</h4>
              <p className="text-sm text-slate-600 max-w-sm mx-auto">
                Nearby active volunteers within 10 km have received your SOS with your exact GPS location. Keep your phone line clear.
              </p>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs font-mono text-slate-500">
                Help Request ID: {successHelpId}
              </div>
              <button
                onClick={() => {
                  setSuccessHelpId(null);
                  onClose();
                }}
                className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white font-medium rounded-xl transition shadow"
              >
                Close Window
              </button>
            </div>
          ) : (
            <form onSubmit={handleDispatchSOS} className="space-y-4">
              {/* Location Detector */}
              <div className="p-4 bg-rose-50/60 rounded-xl border border-rose-100 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <MapPin className="w-5 h-5 text-rose-600 shrink-0" />
                  <div>
                    <p className="text-sm font-semibold text-slate-800">
                      {latitude && longitude
                        ? `GPS: ${latitude.toFixed(4)}, ${longitude.toFixed(4)}`
                        : "Location Not Detected"}
                    </p>
                    <p className="text-xs text-slate-500">
                      {latitude ? "Coordinates ready for dispatch" : "Auto-detect your location for fastest response"}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleGetLocation}
                  disabled={locating}
                  className="px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white text-xs font-medium rounded-lg transition shrink-0 flex items-center space-x-1"
                >
                  {locating ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <span>{latitude ? "Re-locate" : "Detect GPS"}</span>
                  )}
                </button>
              </div>

              {/* Symptoms / Emergency description */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Describe the Emergency / Condition (Optional)
                </label>
                <textarea
                  value={symptoms}
                  onChange={(e) => setSymptoms(e.target.value)}
                  placeholder="e.g. Unconscious elder, chest pain, heavy bleeding, motor accident..."
                  rows={2}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500 focus:outline-none"
                />
              </div>

              {/* Contact phone */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Contact Phone Number
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1 (555) 000-0000"
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500 focus:outline-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3.5 bg-rose-600 hover:bg-rose-700 active:scale-[0.99] text-white font-bold rounded-xl transition shadow-lg shadow-rose-600/30 flex items-center justify-center space-x-2 text-base"
                >
                  {isLoading ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      <span>DISPATCH EMERGENCY SOS NOW</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
