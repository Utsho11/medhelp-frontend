"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { HeartPulse, Lock, Mail, Loader2, ArrowRight } from "lucide-react";
import { useLoginUserMutation } from "@/src/redux/api/authApi";
import { storeUserInfo } from "@/src/services/auth.services";
import { decodedToken } from "@/src/utils/jwt";
import { toast } from "sonner";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginUser, { isLoading }] = useLoginUserMutation();
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await loginUser({ email, password }).unwrap();
      const accessToken = res?.accessToken || res?.data?.accessToken;

      if (accessToken) {
        storeUserInfo(accessToken);
        const decoded = decodedToken(accessToken);
        toast.success("Welcome back! Login successful");

        if (decoded?.role === "admin") {
          router.push("/dashboard/admin");
        } else if (decoded?.role === "volunteer") {
          router.push("/dashboard/volunteer");
        } else {
          router.push("/dashboard/patient");
        }
      }
    } catch (err: any) {
      toast.error(err?.message || "Invalid email or password");
    }
  };

  const handleQuickDemo = (role: string) => {
    if (role === "admin") {
      setEmail("admin@medhelp.com");
      setPassword("Admin@123456");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-slate-50 to-teal-50/40 p-4">
      <div className="w-full max-w-md bg-white rounded-3xl border border-slate-200/80 shadow-xl p-8 space-y-6">
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <Link href="/" className="inline-flex items-center space-x-2">
            <div className="w-10 h-10 rounded-xl bg-teal-600 flex items-center justify-center text-white">
              <HeartPulse className="w-6 h-6" />
            </div>
            <span className="text-2xl font-black text-slate-900 tracking-tight">
              Med<span className="text-teal-600">Help</span>
            </span>
          </Link>
          <h2 className="text-xl font-bold text-slate-900 pt-2">Sign in to your account</h2>
          <p className="text-xs text-slate-500">
            Access responder tools, emergency status, and dashboards
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Email Address
            </label>
            <div className="relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                required
                className="w-full pl-10 pr-3 py-2.5 text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:outline-none"
              />
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Password
            </label>
            <div className="relative">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full pl-10 pr-3 py-2.5 text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:outline-none"
              />
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 bg-teal-600 hover:bg-teal-700 active:scale-[0.99] text-white font-bold rounded-xl text-sm transition shadow-md shadow-teal-600/20 flex items-center justify-center space-x-2"
          >
            {isLoading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <>
                <span>Sign In</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Demo Account Filler */}
        <div className="pt-2 border-t border-slate-100 space-y-2">
          <p className="text-[11px] text-slate-400 text-center font-medium">
            Quick fill demo credential:
          </p>
          <button
            type="button"
            onClick={() => handleQuickDemo("admin")}
            className="w-full py-1.5 bg-slate-50 hover:bg-slate-100 text-slate-700 font-medium rounded-lg text-xs transition border border-slate-200"
          >
            Fill Admin Credentials (admin@medhelp.com)
          </button>
        </div>

        <p className="text-center text-xs text-slate-600">
          Don&apos;t have an account?{" "}
          <Link href="/register" className="font-bold text-teal-600 hover:underline">
            Register now
          </Link>
        </p>
      </div>
    </div>
  );
}
