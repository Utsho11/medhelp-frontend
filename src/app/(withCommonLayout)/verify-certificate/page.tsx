"use client";

import React, { useState } from "react";
import { Award, CheckCircle2, Search, ShieldCheck, XCircle, Loader2, Download } from "lucide-react";
import { useVerifyCertificateQuery } from "@/src/redux/api/certificateApi";
import { BASE_API_URL } from "@/src/constants/constants";

export default function VerifyCertificatePage() {
  const [certId, setCertId] = useState("");
  const [queryId, setQueryId] = useState("");

  const { data: cert, isFetching, isError, error } = useVerifyCertificateQuery(queryId, {
    skip: !queryId,
  });

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (certId.trim()) {
      setQueryId(certId.trim());
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="text-center space-y-3">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1 bg-teal-50 border border-teal-200 rounded-full text-xs font-semibold text-teal-700">
          <Award className="w-4 h-4 text-teal-600" />
          <span>Official Public Credential Verification</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Verify First-Responder Certificate
        </h1>
        <p className="text-sm text-slate-600 max-w-md mx-auto">
          Enter the unique Certificate / Enrollment ID or scan the QR Code on the PDF to verify authenticity.
        </p>
      </div>

      {/* Search Bar */}
      <form onSubmit={handleVerify} className="relative max-w-xl mx-auto">
        <input
          type="text"
          value={certId}
          onChange={(e) => setCertId(e.target.value)}
          placeholder="Enter Certificate ID (e.g. 550e8400-e29b...)"
          className="w-full pl-11 pr-28 py-3.5 text-sm border border-slate-300 rounded-2xl focus:ring-2 focus:ring-teal-500 focus:outline-none shadow-sm font-mono"
        />
        <Search className="w-5 h-5 text-slate-400 absolute left-4 top-4" />
        <button
          type="submit"
          className="absolute right-2 top-2 px-5 py-2 bg-teal-600 hover:bg-teal-700 text-white font-semibold text-xs rounded-xl transition"
        >
          Verify
        </button>
      </form>

      {/* Verification Result Card */}
      {isFetching && (
        <div className="py-12 text-center text-slate-400 text-sm flex items-center justify-center space-x-2">
          <Loader2 className="w-5 h-5 animate-spin text-teal-600" />
          <span>Verifying certificate credentials with official registry...</span>
        </div>
      )}

      {cert && (
        <div className="bg-white rounded-3xl border border-emerald-200 p-6 sm:p-8 shadow-lg shadow-emerald-500/5 space-y-6 animate-in fade-in">
          <div className="flex items-center space-x-3 p-4 bg-emerald-50 rounded-2xl border border-emerald-200">
            <CheckCircle2 className="w-8 h-8 text-emerald-600 shrink-0" />
            <div>
              <h3 className="font-extrabold text-emerald-900 text-lg">
                Official Authentic Certificate
              </h3>
              <p className="text-xs text-emerald-700">
                This credential is valid, verified, and issued by MedHelp First-Responder Network.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-100">
              <span className="text-xs font-semibold text-slate-400 block">Recipient Name</span>
              <span className="font-bold text-slate-800 text-base">{cert.recipientName}</span>
            </div>
            <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-100">
              <span className="text-xs font-semibold text-slate-400 block">Course Name</span>
              <span className="font-bold text-slate-800 text-base">{cert.courseName}</span>
            </div>
            <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-100">
              <span className="text-xs font-semibold text-slate-400 block">Lead Certified Trainer</span>
              <span className="font-semibold text-slate-800">{cert.trainerName}</span>
            </div>
            <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-100">
              <span className="text-xs font-semibold text-slate-400 block">Issue Date</span>
              <span className="font-semibold text-slate-800">
                {cert.completionDate ? new Date(cert.completionDate).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }) : "N/A"}
              </span>
            </div>
          </div>

          <div className="pt-2 flex items-center justify-between border-t border-slate-100">
            <span className="text-xs text-slate-400 font-mono">ID: {cert.certificateId}</span>
            <a
              href={`${BASE_API_URL}/certificates/download/${cert.certificateId}`}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-xl transition flex items-center space-x-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Official PDF</span>
            </a>
          </div>
        </div>
      )}

      {isError && (
        <div className="bg-white rounded-3xl border border-rose-200 p-6 sm:p-8 text-center space-y-3">
          <XCircle className="w-10 h-10 text-rose-500 mx-auto" />
          <h3 className="text-lg font-bold text-slate-900">Certificate Not Found</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            No verified record exists with the provided ID. Please double-check the identifier and try again.
          </p>
        </div>
      )}
    </div>
  );
}
