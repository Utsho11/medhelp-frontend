import type { Metadata } from "next";
import "./globals.css";
import Providers from "../lib/Providers";

export const metadata: Metadata = {
  title: "MedHelp | Rapid First-Responder Emergency Network",
  description:
    "Instant emergency medical dispatch, live volunteer tracking, AI symptom triage, and certified first-aid training.",
  icons: {
    icon: "/icon",
    apple: "/apple-icon",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen bg-slate-50 text-slate-900">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
