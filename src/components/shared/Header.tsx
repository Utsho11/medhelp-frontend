"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogOut, Home, Bell, Radio } from "lucide-react";
import { getUserInfo, removeUser } from "@/src/services/auth.services";

export default function Header() {
  const user = getUserInfo();
  const router = useRouter();

  const handleLogout = () => {
    removeUser();
    router.push("/login");
  };

  return (
    <header className="h-16 bg-white border-b border-slate-200/80 px-6 flex items-center justify-between sticky top-0 z-30">
      <div className="flex items-center space-x-3">
        <span className="inline-flex items-center space-x-1.5 px-2.5 py-1 bg-emerald-50 text-emerald-700 rounded-lg text-xs font-semibold border border-emerald-200/60">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>Real-Time Dispatch Engine Connected</span>
        </span>
      </div>

      <div className="flex items-center space-x-4">
        <Link
          href="/"
          className="text-xs font-semibold text-slate-600 hover:text-teal-600 flex items-center space-x-1.5 p-2 rounded-lg hover:bg-slate-50 transition"
        >
          <Home className="w-4 h-4" />
          <span className="hidden sm:inline">Main Website</span>
        </Link>

        <button
          onClick={handleLogout}
          className="text-xs font-semibold text-rose-600 hover:text-rose-700 flex items-center space-x-1.5 p-2 rounded-lg hover:bg-rose-50 transition"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </button>
      </div>
    </header>
  );
}
