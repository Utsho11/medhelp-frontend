"use client";

import React, { useState, useEffect } from "react";
import { MapPin, Navigation, Compass, ShieldCheck } from "lucide-react";
import { getSocket } from "@/src/services/socket.services";

interface LiveTrackerMapProps {
  helpId: string;
  patientLat: number;
  patientLon: number;
  initialVolunteerLat?: number;
  initialVolunteerLon?: number;
}

export default function LiveTrackerMap({
  helpId,
  patientLat,
  patientLon,
  initialVolunteerLat,
  initialVolunteerLon,
}: LiveTrackerMapProps) {
  const [volLat, setVolLat] = useState<number | null>(initialVolunteerLat || null);
  const [volLon, setVolLon] = useState<number | null>(initialVolunteerLon || null);

  useEffect(() => {
    const socket = getSocket();

    socket.emit("emergency:join_room", { helpId });

    const handleLocationUpdate = (payload: any) => {
      if (payload.helpId === helpId && payload.latitude && payload.longitude) {
        setVolLat(payload.latitude);
        setVolLon(payload.longitude);
      }
    };

    socket.on("emergency:volunteer_location", handleLocationUpdate);

    return () => {
      socket.off("emergency:volunteer_location", handleLocationUpdate);
    };
  }, [helpId]);

  // OpenStreetMap embed URL centered around patient coordinates
  const mapEmbedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${patientLon - 0.03}%2C${patientLat - 0.03}%2C${patientLon + 0.03}%2C${patientLat + 0.03}&layer=mapnik&marker=${patientLat}%2C${patientLon}`;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden space-y-3 p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Navigation className="w-4 h-4 text-teal-600 animate-spin" />
          <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wide">
            Live GPS Dispatch Coordinates
          </h4>
        </div>
        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
          GPS Live
        </span>
      </div>

      {/* Map Canvas */}
      <div className="relative rounded-xl overflow-hidden h-60 border border-slate-200 bg-slate-100">
        <iframe
          title="Emergency Location Map"
          width="100%"
          height="100%"
          src={mapEmbedUrl}
          className="border-0 filter saturate-150"
        />
        <div className="absolute bottom-2 left-2 bg-white/90 backdrop-blur-sm p-2 rounded-lg text-[10px] font-mono text-slate-700 shadow-sm border border-slate-200 space-y-0.5">
          <p>
            <span className="font-bold text-rose-600">Patient:</span> {patientLat.toFixed(4)}, {patientLon.toFixed(4)}
          </p>
          {volLat && volLon && (
            <p>
              <span className="font-bold text-teal-600">Volunteer:</span> {volLat.toFixed(4)}, {volLon.toFixed(4)}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
