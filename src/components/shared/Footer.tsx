import React from "react";
import Link from "next/link";
import { HeartPulse, Phone, Mail, ShieldAlert, HeartHandshake } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4 md:col-span-1">
            <Link href="/" className="flex items-center space-x-2.5">
              <div className="w-9 h-9 rounded-xl bg-teal-500 flex items-center justify-center text-white">
                <HeartPulse className="w-5 h-5" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">
                Med<span className="text-teal-400">Help</span>
              </span>
            </Link>
            <p className="text-xs text-slate-400 leading-relaxed">
              Decentralized first-responder emergency network connecting patients in crisis with certified local volunteers, powered by real-time GPS and AI triage.
            </p>
            <div className="flex items-center space-x-3 text-xs text-slate-300">
              <span className="flex items-center space-x-1">
                <ShieldAlert className="w-4 h-4 text-rose-500" />
                <span>24/7 First Response</span>
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Emergency Network
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/ai-triage" className="hover:text-teal-400 transition">
                  AI Symptom Triage
                </Link>
              </li>
              <li>
                <Link href="/first-aid" className="hover:text-teal-400 transition">
                  First-Aid Guide Library
                </Link>
              </li>
              <li>
                <Link href="/courses" className="hover:text-teal-400 transition">
                  Certified Courses
                </Link>
              </li>
              <li>
                <Link href="/verify-certificate" className="hover:text-teal-400 transition">
                  Verify Credentials
                </Link>
              </li>
            </ul>
          </div>

          {/* Roles */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Join & Learn
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/register?role=volunteer" className="hover:text-teal-400 transition flex items-center space-x-1.5">
                  <HeartHandshake className="w-4 h-4 text-teal-500" />
                  <span>Become a Volunteer</span>
                </Link>
              </li>
              <li>
                <Link href="/register?role=patient" className="hover:text-teal-400 transition">
                  Patient Registration
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-teal-400 transition">
                  Responder Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact / Emergency Hotline */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Emergency Hotline
            </h4>
            <div className="p-4 bg-slate-800/60 rounded-xl border border-slate-700/60 space-y-2">
              <div className="flex items-center space-x-2 text-rose-400 font-bold text-base">
                <Phone className="w-4 h-4" />
                <span>999 / 911 Direct</span>
              </div>
              <div className="flex items-center space-x-2 text-xs text-slate-300">
                <Mail className="w-3.5 h-3.5" />
                <span>dispatch@medhelp.org</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500">
          <p>© {new Date().getFullYear()} MedHelp Emergency Dispatch. All rights reserved.</p>
          <p className="mt-2 md:mt-0">Enterprise First-Responder Telemedicine & Dispatch Platform</p>
        </div>
      </div>
    </footer>
  );
}
