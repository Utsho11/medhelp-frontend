# 🚑 MedHelp Frontend - Real-Time Emergency First-Responder Portal

[![Frontend CI / Build Check](https://github.com/Utsho11/medhelp-frontend/actions/workflows/ci.yml/badge.svg)](https://github.com/Utsho11/medhelp-frontend/actions/workflows/ci.yml)
[![Next.js 15](https://img.shields.io/badge/Next.js-15.5-black.svg)](https://nextjs.org)
[![Redux Toolkit](https://img.shields.io/badge/Redux%20Toolkit-RTK%20Query-purple.svg)](https://redux-toolkit.js.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3.4-38B2AC.svg)](https://tailwindcss.com)

**MedHelp Frontend** is a Next.js 15 application built with Redux Toolkit Query, Axios JWT interceptors, Socket.io real-time streaming, and Next.js Edge route protection. It provides specialized mission portals for **Emergency Callers (Patients)**, **Certified Volunteers**, and **System Administrators**.

---

## 🌟 Key Capabilities

* **🚨 1-Click SOS Dispatch Modal:** Auto-detects GPS coordinates and broadcasts immediate emergency help requests to online first-responders.
* **🗺️ Live GPS Radar & OpenStreetMap Tracking (`LiveTrackerMap.tsx`):** Real-time visual tracking of responding volunteers traveling toward patients.
* **💬 Real-Time In-App Emergency Chat (`ResponderChat.tsx`):** Two-way communication channel between responder and caller during active rescues.
* **🤖 AI Symptom Triage (`/ai-triage`):** Powered by Google Gemini. Evaluates patient conditions, outputs ESI severity rating (1–5), immediate first-aid checklist, and responder equipment advice.
* **📚 First-Aid Protocol Search Library (`/first-aid`):** Searchable step-by-step guides for choking, cardiac arrest CPR, burns, fractures, and trauma.
* **📜 Course Enrollment & Verifiable PDF Certificates (`/verify-certificate`):** Browse certified training courses, enroll in one-click, and download PDF certificates with embedded QR codes.
* **🛡️ Next.js Edge Middleware (`src/middleware.ts`):** Server-side route protection enforcing role permissions (`Admin`, `Volunteer`, `Patient`).

---

## 🏛️ Application Architecture

```
src/
├── app/
│   ├── (withCommonLayout)/      # Public pages: Home, AI Triage, First-Aid, Courses, Verify Cert
│   ├── (withDashboardLayout)/   # Role-based portals: Admin, Volunteer, Patient, Profile
│   ├── login/ & register/       # Auth pages with role selector & demo accounts
│   ├── layout.tsx & globals.css # Root providers & theme styles
│   └── middleware.ts            # Edge route protection & cookie session validation
├── components/
│   ├── shared/                  # Navbar, Footer, Sidebar, Header, SOSModal
│   └── emergency/               # LiveTrackerMap, ResponderChat
├── redux/
│   ├── api/                     # RTK Query slices (authApi, userApi, helpApi, courseApi, etc.)
│   └── store.ts                 # Redux store & rootReducer
├── helpers/axios/               # Axios instance with Bearer JWT interceptor & axiosBaseQuery
└── services/                    # Auth session helpers & Socket.io client
```

---

## 🚀 Quick Start

### 1. Clone & Install
```bash
git clone https://github.com/Utsho11/medhelp-frontend.git
cd medhelp-frontend
npm install
```

### 2. Configure Environment Variables
Create `.env.local`:
```env
NEXT_PUBLIC_BASE_API=http://localhost:5000/api
NEXT_PUBLIC_SOCKET_URL=http://localhost:5000
```

### 3. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the portal.

### 4. Build for Production
```bash
npm run build
npm start
```

---

## 👥 Role Access Demo

| Role | Access URL | Capabilities |
| :--- | :--- | :--- |
| **Admin** | `/dashboard/admin` | System stats, user management, course/trainer creation, help logs |
| **Volunteer** | `/dashboard/volunteer` | On-Duty GPS switch, 10 km SOS radar, active rescue map, certificates |
| **Patient** | `/dashboard/patient` | 1-Click SOS trigger, responder live tracker, emergency history |

---

## 📜 License
MIT License. Open-source medical first-responder platform.
