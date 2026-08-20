"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { getUserInfo } from "@/src/services/auth.services";

export default function DashboardRedirectPage() {
  const router = useRouter();

  useEffect(() => {
    const user = getUserInfo();
    if (!user) {
      router.push("/login");
      return;
    }

    if (user.role === "admin") {
      router.push("/dashboard/admin");
    } else if (user.role === "volunteer") {
      router.push("/dashboard/volunteer");
    } else {
      router.push("/dashboard/patient");
    }
  }, [router]);

  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="animate-pulse text-sm text-slate-500 font-medium">
        Redirecting to your role workspace...
      </div>
    </div>
  );
}
