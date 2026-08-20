"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  HeartPulse,
  LayoutDashboard,
  Radio,
  MapPin,
  Users,
  GraduationCap,
  Award,
  History,
  ShieldAlert,
  UserCheck,
  FileText,
} from "lucide-react";
import { getUserInfo } from "@/src/services/auth.services";

export default function Sidebar() {
  const pathname = usePathname();
  const user = getUserInfo();
  const role = user?.role || "patient";

  const getLinks = () => {
    switch (role) {
      case "admin":
        return [
          { name: "System Analytics", href: "/dashboard/admin", icon: LayoutDashboard },
          { name: "User Management", href: "/dashboard/admin#users", icon: Users },
          { name: "Course Registry", href: "/dashboard/admin#courses", icon: GraduationCap },
          { name: "Trainer Registry", href: "/dashboard/admin#trainers", icon: UserCheck },
          { name: "All Emergency Logs", href: "/dashboard/admin#helps", icon: ShieldAlert },
        ];
      case "volunteer":
        return [
          { name: "Responder Mission Center", href: "/dashboard/volunteer", icon: Radio },
          { name: "Nearby SOS Radar", href: "/dashboard/volunteer#radar", icon: MapPin },
          { name: "My Training Courses", href: "/courses", icon: GraduationCap },
          { name: "My Certificates", href: "/dashboard/volunteer#certificates", icon: Award },
          { name: "Mission History", href: "/dashboard/volunteer#history", icon: History },
        ];
      default:
        return [
          { name: "Emergency Dispatch", href: "/dashboard/patient", icon: LayoutDashboard },
          { name: "AI Symptom Triage", href: "/ai-triage", icon: FileText },
          { name: "First-Aid Guides", href: "/first-aid", icon: FileText },
          { name: "My Help History", href: "/dashboard/patient#history", icon: History },
        ];
    }
  };

  const links = getLinks();

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col justify-between shrink-0 min-h-screen border-r border-slate-800">
      <div className="p-6 space-y-8">
        {/* Brand */}
        <Link href="/" className="flex items-center space-x-2.5">
          <div className="w-9 h-9 rounded-xl bg-teal-500 flex items-center justify-center text-white">
            <HeartPulse className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xl font-bold text-white tracking-tight">
              Med<span className="text-teal-400">Help</span>
            </span>
            <span className="block text-[9px] font-bold text-teal-400 uppercase tracking-widest -mt-0.5">
              {role} portal
            </span>
          </div>
        </Link>

        {/* Navigation */}
        <nav className="space-y-1.5">
          {links.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center space-x-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition ${
                  isActive
                    ? "bg-teal-600 text-white shadow-md shadow-teal-600/20"
                    : "text-slate-400 hover:text-white hover:bg-slate-800/60"
                }`}
              >
                <item.icon className="w-4 h-4" />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* User Info Footer Card */}
      <div className="p-4 m-4 bg-slate-800/60 rounded-2xl border border-slate-700/60">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-full bg-teal-500/20 text-teal-400 font-bold text-xs flex items-center justify-center border border-teal-500/30">
            {user?.name?.charAt(0) || "U"}
          </div>
          <div className="overflow-hidden">
            <p className="text-xs font-bold text-white truncate">{user?.name || "User"}</p>
            <p className="text-[10px] text-slate-400 truncate capitalize">{role}</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
