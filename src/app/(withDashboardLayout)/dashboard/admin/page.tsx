"use client";

import React, { useState } from "react";
import {
  Users,
  ShieldCheck,
  GraduationCap,
  HeartHandshake,
  UserX,
  UserCheck,
  Plus,
  Trash2,
  Lock,
  Unlock,
  ShieldAlert,
  Loader2,
} from "lucide-react";
import { useGetDashboardStatsQuery } from "@/src/redux/api/authApi";
import {
  useGetUsersByRoleQuery,
  useToggleUserStatusMutation,
  useDeleteUserMutation,
} from "@/src/redux/api/userApi";
import {
  useGetCoursesQuery,
  useCreateCourseMutation,
  useDeleteCourseMutation,
} from "@/src/redux/api/courseApi";
import {
  useGetTrainersQuery,
  useCreateTrainerMutation,
  useDeleteTrainerMutation,
} from "@/src/redux/api/trainerApi";
import { useGetAllHelpsQuery } from "@/src/redux/api/helpApi";
import { toast } from "sonner";

export default function AdminDashboard() {
  const { data: stats } = useGetDashboardStatsQuery();
  const [activeUserTab, setActiveUserTab] = useState<"volunteer" | "patient">("volunteer");

  const { data: users, refetch: refetchUsers } = useGetUsersByRoleQuery(activeUserTab);
  const [toggleUserStatus] = useToggleUserStatusMutation();
  const [deleteUser] = useDeleteUserMutation();

  const { data: courses, refetch: refetchCourses } = useGetCoursesQuery();
  const [createCourse, { isLoading: isCreatingCourse }] = useCreateCourseMutation();
  const [deleteCourse] = useDeleteCourseMutation();

  const { data: trainers, refetch: refetchTrainers } = useGetTrainersQuery();
  const [createTrainer, { isLoading: isCreatingTrainer }] = useCreateTrainerMutation();
  const [deleteTrainer] = useDeleteTrainerMutation();

  const { data: allHelps } = useGetAllHelpsQuery();

  // Create Course State
  const [courseName, setCourseName] = useState("");
  const [selectedTrainer, setSelectedTrainer] = useState("");
  const [startDate, setStartDate] = useState("");
  const [duration, setDuration] = useState(3);

  // Create Trainer State
  const [trainerForm, setTrainerForm] = useState({
    fullname: "",
    age: 32,
    qualifications: "Paramedic, BLS / CPR Instructor",
    bloodType: "O+",
    address: "Central Hospital",
    email: "",
    phoneNo: "",
  });

  const handleToggleStatus = async (id: string) => {
    try {
      await toggleUserStatus(id).unwrap();
      toast.success("User block status updated");
      refetchUsers();
    } catch (err: any) {
      toast.error(err?.message || "Failed to update user status");
    }
  };

  const handleDeleteUser = async (id: string) => {
    if (!confirm("Are you sure you want to permanently delete this user?")) return;
    try {
      await deleteUser(id).unwrap();
      toast.success("User deleted successfully");
      refetchUsers();
    } catch (err: any) {
      toast.error(err?.message || "Failed to delete user");
    }
  };

  const handleCreateCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTrainer) {
      toast.error("Please select a certified trainer");
      return;
    }
    try {
      await createCourse({
        courseName,
        trainer: selectedTrainer,
        startDate,
        duration: Number(duration),
      }).unwrap();
      toast.success("New course created successfully!");
      setCourseName("");
      refetchCourses();
    } catch (err: any) {
      toast.error(err?.message || "Failed to create course");
    }
  };

  const handleCreateTrainer = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createTrainer(trainerForm).unwrap();
      toast.success("Trainer profile created successfully!");
      setTrainerForm({
        fullname: "",
        age: 32,
        qualifications: "Paramedic, BLS / CPR Instructor",
        bloodType: "O+",
        address: "Central Hospital",
        email: "",
        phoneNo: "",
      });
      refetchTrainers();
    } catch (err: any) {
      toast.error(err?.message || "Failed to create trainer");
    }
  };

  return (
    <div className="space-y-10">
      {/* Metrics Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm space-y-1">
          <span className="text-xs font-semibold text-slate-400">Total Users</span>
          <p className="text-2xl sm:text-3xl font-extrabold text-slate-900">{stats?.totalUsers || 0}</p>
          <p className="text-[11px] text-teal-600 font-semibold">{stats?.totalVolunteers || 0} Volunteers</p>
        </div>
        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm space-y-1">
          <span className="text-xs font-semibold text-slate-400">Active Duty Volunteers</span>
          <p className="text-2xl sm:text-3xl font-extrabold text-emerald-600">
            {stats?.totalActiveVolunteers || 0}
          </p>
          <p className="text-[11px] text-slate-500 font-semibold">Broadcasting GPS</p>
        </div>
        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm space-y-1">
          <span className="text-xs font-semibold text-slate-400">Resolved Emergencies</span>
          <p className="text-2xl sm:text-3xl font-extrabold text-rose-600">{stats?.totalHelps || 0}</p>
          <p className="text-[11px] text-slate-500 font-semibold">Missions Closed</p>
        </div>
        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm space-y-1">
          <span className="text-xs font-semibold text-slate-400">Active Courses</span>
          <p className="text-2xl sm:text-3xl font-extrabold text-cyan-600">{stats?.totalCourses || 0}</p>
          <p className="text-[11px] text-slate-500 font-semibold">{stats?.totalTrainers || 0} Certified Trainers</p>
        </div>
      </div>

      {/* User Management Section */}
      <div id="users" className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="flex items-center space-x-2">
            <Users className="w-5 h-5 text-teal-600" />
            <h2 className="text-lg font-bold text-slate-900">User Management</h2>
          </div>

          <div className="flex items-center p-1 bg-slate-100 rounded-xl">
            <button
              onClick={() => setActiveUserTab("volunteer")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                activeUserTab === "volunteer" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500"
              }`}
            >
              Volunteers
            </button>
            <button
              onClick={() => setActiveUserTab("patient")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                activeUserTab === "patient" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500"
              }`}
            >
              Patients
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold border-b border-slate-200">
              <tr>
                <th className="p-3">Name</th>
                <th className="p-3">Email</th>
                <th className="p-3">Phone</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {(users || []).map((u: any) => (
                <tr key={u.id} className="hover:bg-slate-50/80">
                  <td className="p-3 font-semibold text-slate-900">{u.firstName} {u.lastName}</td>
                  <td className="p-3">{u.email}</td>
                  <td className="p-3 font-mono">{u.phone}</td>
                  <td className="p-3">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        u.isBlocked ? "bg-rose-100 text-rose-800" : "bg-emerald-100 text-emerald-800"
                      }`}
                    >
                      {u.isBlocked ? "Blocked" : "Active"}
                    </span>
                  </td>
                  <td className="p-3 text-right space-x-2">
                    <button
                      onClick={() => handleToggleStatus(u.id)}
                      className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded text-[11px] transition"
                    >
                      {u.isBlocked ? "Unblock" : "Block"}
                    </button>
                    <button
                      onClick={() => handleDeleteUser(u.id)}
                      className="p-1 text-slate-400 hover:text-rose-600 rounded transition"
                    >
                      <Trash2 className="w-3.5 h-3.5 inline" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Courses & Trainers Manager */}
      <div id="courses" className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Create Course Form */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4">
          <h3 className="text-base font-bold text-slate-900 flex items-center space-x-2">
            <GraduationCap className="w-5 h-5 text-teal-600" />
            <span>Create New Training Course</span>
          </h3>

          <form onSubmit={handleCreateCourse} className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Course Name</label>
              <input
                type="text"
                required
                value={courseName}
                onChange={(e) => setCourseName(e.target.value)}
                placeholder="e.g. Advanced Pediatric First-Aid & CPR"
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Trainer</label>
                <select
                  required
                  value={selectedTrainer}
                  onChange={(e) => setSelectedTrainer(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:outline-none bg-white"
                >
                  <option value="">Select Trainer</option>
                  {(trainers || []).map((t: any) => (
                    <option key={t.id} value={t.id}>
                      {t.fullname}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Duration (Months)</label>
                <input
                  type="number"
                  min={1}
                  required
                  value={duration}
                  onChange={(e) => setDuration(Number(e.target.value))}
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Start Date</label>
              <input
                type="date"
                required
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={isCreatingCourse}
              className="w-full py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-xl text-xs transition flex items-center justify-center space-x-1.5 shadow-sm"
            >
              {isCreatingCourse ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
              <span>Add Course to Registry</span>
            </button>
          </form>
        </div>

        {/* Create Trainer Form */}
        <div id="trainers" className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4">
          <h3 className="text-base font-bold text-slate-900 flex items-center space-x-2">
            <HeartHandshake className="w-5 h-5 text-teal-600" />
            <span>Register Certified Trainer</span>
          </h3>

          <form onSubmit={handleCreateTrainer} className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Trainer Full Name</label>
              <input
                type="text"
                required
                value={trainerForm.fullname}
                onChange={(e) => setTrainerForm({ ...trainerForm, fullname: e.target.value })}
                placeholder="Dr. Sarah Jenkins, MD"
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Email</label>
                <input
                  type="email"
                  required
                  value={trainerForm.email}
                  onChange={(e) => setTrainerForm({ ...trainerForm, email: e.target.value })}
                  placeholder="sarah@hospital.org"
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Phone</label>
                <input
                  type="tel"
                  required
                  value={trainerForm.phoneNo}
                  onChange={(e) => setTrainerForm({ ...trainerForm, phoneNo: e.target.value })}
                  placeholder="+1 555-0100"
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Qualifications</label>
              <input
                type="text"
                required
                value={trainerForm.qualifications}
                onChange={(e) => setTrainerForm({ ...trainerForm, qualifications: e.target.value })}
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={isCreatingTrainer}
              className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-xs transition flex items-center justify-center space-x-1.5 shadow-sm"
            >
              {isCreatingTrainer ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
              <span>Register Trainer</span>
            </button>
          </form>
        </div>
      </div>

      {/* Emergency Help Logs Audit Table */}
      <div id="helps" className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
        <div className="flex items-center space-x-2 border-b border-slate-100 pb-4">
          <ShieldAlert className="w-5 h-5 text-rose-600" />
          <h2 className="text-lg font-bold text-slate-900">All Emergency Dispatch Audit Logs</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold border-b border-slate-200">
              <tr>
                <th className="p-3">ID</th>
                <th className="p-3">Status</th>
                <th className="p-3">Patient</th>
                <th className="p-3">Volunteer</th>
                <th className="p-3">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {(allHelps || []).slice(0, 10).map((h: any) => (
                <tr key={h.id} className="hover:bg-slate-50/80">
                  <td className="p-3 font-mono text-[10px] text-slate-400">{h.id}</td>
                  <td className="p-3">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        h.status === "completed"
                          ? "bg-emerald-100 text-emerald-800"
                          : h.status === "assigned"
                          ? "bg-sky-100 text-sky-800"
                          : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {h.status}
                    </span>
                  </td>
                  <td className="p-3 font-semibold">{h.patientName || "Caller"}</td>
                  <td className="p-3">{h.volunteerName || "Pending responder"}</td>
                  <td className="p-3 text-slate-500">
                    {h.created_at ? new Date(h.created_at).toLocaleString() : "-"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
