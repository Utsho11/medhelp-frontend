"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  HeartPulse,
  AlertCircle,
  BrainCircuit,
  BookOpen,
  GraduationCap,
  Award,
  LogOut,
  User,
  LayoutDashboard,
  Menu,
  X,
} from "lucide-react";
import { getUserInfo, isLoggedIn, removeUser } from "@/src/services/auth.services";
import SOSModal from "./SOSModal";

export default function Navbar() {
  const [isSOSOpen, setIsSOSOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [user, setUser] = useState<any>(null);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    setUser(getUserInfo());
  }, [pathname]);

  const handleLogout = () => {
    removeUser();
    setUser(null);
    router.push("/login");
  };

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "AI Triage", href: "/ai-triage", icon: BrainCircuit },
    { name: "First-Aid Guides", href: "/first-aid", icon: BookOpen },
    { name: "Courses", href: "/courses", icon: GraduationCap },
    { name: "Verify Certificate", href: "/verify-certificate", icon: Award },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2.5">
              <div className="w-10 h-10 rounded-xl bg-teal-600 flex items-center justify-center text-white shadow-md shadow-teal-600/20">
                <HeartPulse className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xl font-black tracking-tight text-slate-900">
                  Med<span className="text-teal-600">Help</span>
                </span>
                <span className="block text-[10px] font-semibold text-rose-600 -mt-1 tracking-wider uppercase">
                  Emergency Network
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center space-x-1">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`px-3.5 py-2 rounded-lg text-sm font-medium transition flex items-center space-x-1.5 ${
                      isActive
                        ? "bg-teal-50 text-teal-700 font-semibold"
                        : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                    }`}
                  >
                    {link.icon && <link.icon className="w-4 h-4 text-teal-600" />}
                    <span>{link.name}</span>
                  </Link>
                );
              })}
            </nav>

            {/* Right Action Area */}
            <div className="hidden md:flex items-center space-x-3">
              {/* Instant SOS Button */}
              <button
                onClick={() => setIsSOSOpen(true)}
                className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white text-sm font-bold rounded-xl transition shadow-md shadow-rose-600/25 flex items-center space-x-2 emergency-pulse"
              >
                <AlertCircle className="w-4 h-4 animate-bounce" />
                <span>REQUEST SOS</span>
              </button>

              {user ? (
                <div className="flex items-center space-x-2">
                  <Link
                    href={`/dashboard/${user.role || "patient"}`}
                    className="px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 rounded-xl transition flex items-center space-x-1.5 border border-slate-200"
                  >
                    <LayoutDashboard className="w-4 h-4 text-teal-600" />
                    <span>Dashboard</span>
                  </Link>
                  <button
                    onClick={handleLogout}
                    title="Logout"
                    className="p-2 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div className="flex items-center space-x-2">
                  <Link
                    href="/login"
                    className="px-3.5 py-2 text-sm font-medium text-slate-700 hover:text-teal-600 transition"
                  >
                    Login
                  </Link>
                  <Link
                    href="/register"
                    className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium rounded-xl transition shadow-sm"
                  >
                    Join Network
                  </Link>
                </div>
              )}
            </div>

            {/* Mobile menu button */}
            <div className="flex md:hidden items-center space-x-2">
              <button
                onClick={() => setIsSOSOpen(true)}
                className="px-3 py-1.5 bg-rose-600 text-white text-xs font-bold rounded-lg shadow-sm flex items-center space-x-1"
              >
                <AlertCircle className="w-3.5 h-3.5" />
                <span>SOS</span>
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg text-slate-600 hover:bg-slate-100"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-100 bg-white px-4 pt-2 pb-4 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-lg text-base font-medium text-slate-700 hover:bg-slate-50"
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-3 border-t border-slate-100 flex flex-col space-y-2">
              {user ? (
                <>
                  <Link
                    href={`/dashboard/${user.role || "patient"}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full py-2.5 text-center bg-teal-50 text-teal-700 font-semibold rounded-xl text-sm"
                  >
                    Go to Dashboard
                  </Link>
                  <button
                    onClick={() => {
                      handleLogout();
                      setMobileMenuOpen(false);
                    }}
                    className="w-full py-2 text-center text-rose-600 font-medium rounded-xl text-sm"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    href="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-2 text-center border border-slate-200 text-slate-700 rounded-xl text-sm font-medium"
                  >
                    Login
                  </Link>
                  <Link
                    href="/register"
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-2 text-center bg-teal-600 text-white rounded-xl text-sm font-medium"
                  >
                    Register
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </header>

      {/* SOS Modal Component */}
      <SOSModal isOpen={isSOSOpen} onClose={() => setIsSOSOpen(false)} />
    </>
  );
}
