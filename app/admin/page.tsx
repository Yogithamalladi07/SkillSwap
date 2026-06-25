"use client";

import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";

interface Report {
  id: string;
  type: string;
  time: string;
  reason: string;
  status: "pending" | "resolved";
}

interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: string;
  status: "Active" | "Warned" | "Banned";
  swaps: number;
}

export default function AdminPage() {
  const [userSearchQuery, setUserSearchQuery] = useState("");
  const [reports, setReports] = useState<Report[]>([
    {
      id: "r1",
      type: "Inappropriate Content",
      time: "2h ago",
      reason: "User reported for using unprofessional language during a coding swap session.",
      status: "pending",
    },
    {
      id: "r2",
      type: "No Show",
      time: "5h ago",
      reason: "Student did not attend scheduled Spanish language exchange.",
      status: "pending",
    },
  ]);

  const [users, setUsers] = useState<User[]>([
    {
      id: "u1",
      name: "Elena Rodriguez",
      email: "elena.r@university.edu",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBAPAfU4GWd0apqX2YKs4_No0KuhWKVaX4_n1JH357zDmpxl72vUzBOnMZNLivJJqB1EJXOVjRx7mN3kH_mMv9lG6daiK7HT2NbmtEukaMQ7rHqIamhfGbNTjNa5x7arVguiWmC5AMnXjhMSRUcNJCKS3xBs9w53EeoxSx61FflsmvpNOyHE07Cgf-bPXddbfq-vQCDcjcXyxoT71-bc4W2UeHRP3KlrFCv-HnlH2806NwxXXGZ9Ml1haKuJFMM6vzzvBhrdl4BPOQ",
      role: "Student",
      status: "Active",
      swaps: 42,
    },
    {
      id: "u2",
      name: "Marcus Chen",
      email: "m.chen@alumni.edu",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuD_OXFh-iV10vxYuPtr7rK9KKGfsv725d5kfEOTMoveNn3STRDRtCBQDoccbQFo64YXOvEIl1IM4KhQJ8uxjYUrdeOp8co75PknzFZhx3G8llvtv7URnFqYLjUcODm45EpO0e8kcD65a57_DZUTN8tGJkns6bPjqJXyZnx5h7ssp9xg7UCbDIR3kelPtYDXwPLI85FFy0ZKNFdlMNPtl1Aa3GRHj4pcZJQxlBGRQB7Zmg4Hy-gVwZvwFy7YaktdBJScvNAxnEAU5OI",
      role: "Alumni",
      status: "Warned",
      swaps: 18,
    },
  ]);

  const handleResolveReport = (id: string) => {
    setReports(reports.filter((r) => r.id !== id));
  };

  const handleToggleUserStatus = (id: string, newStatus: "Active" | "Warned" | "Banned") => {
    setUsers(users.map((u) => (u.id === id ? { ...u, status: newStatus } : u)));
  };

  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(userSearchQuery.toLowerCase()) ||
      u.email.toLowerCase().includes(userSearchQuery.toLowerCase())
  );

  const activeReportsCount = reports.length + 45; // baseline stats in mock was 47

  return (
    <DashboardLayout>
      <div className="flex-1 overflow-y-auto px-1 py-1 md:py-2 text-left mt-4 pb-20">
        
        {/* Page Title & Actions */}
        <div className="mb-stack-lg flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div>
            <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg font-bold text-on-surface">Platform Overview</h2>
            <p className="font-body-md text-body-md text-on-surface-variant mt-1">Real-time metrics and moderation tools.</p>
          </div>
          <div className="flex gap-3">
            <button className="px-4 py-2 bg-slate-100 text-on-surface font-label-md text-label-md rounded-lg flex items-center gap-2 hover:bg-slate-200 transition-colors border border-slate-200 cursor-pointer">
              <span className="material-symbols-outlined text-sm">download</span> Export Data
            </button>
          </div>
        </div>

        {/* KPI Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter mb-stack-lg">
          {/* Card 1 */}
          <div className="glass-panel bg-white rounded-xl p-stack-md flex flex-col justify-between hover:-translate-y-1 transition-transform duration-300 shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 bg-primary-container/20 rounded-lg text-primary">
                <span className="material-symbols-outlined block">group</span>
              </div>
              <span className="text-xs font-semibold text-green-600 bg-green-100 px-2 py-1 rounded-full flex items-center gap-1">
                <span className="material-symbols-outlined text-[10px]">trending_up</span> +12%
              </span>
            </div>
            <div>
              <h3 className="font-caption text-caption text-on-surface-variant mb-1">Total Users</h3>
              <p className="font-headline-md text-headline-md font-bold text-on-surface">24,592</p>
            </div>
          </div>
          
          {/* Card 2 */}
          <div className="glass-panel bg-white rounded-xl p-stack-md flex flex-col justify-between hover:-translate-y-1 transition-transform duration-300 shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 bg-secondary-container/20 rounded-lg text-secondary">
                <span className="material-symbols-outlined block">sync_alt</span>
              </div>
              <span className="text-xs font-semibold text-green-600 bg-green-100 px-2 py-1 rounded-full flex items-center gap-1">
                <span className="material-symbols-outlined text-[10px]">trending_up</span> +8%
              </span>
            </div>
            <div>
              <h3 className="font-caption text-caption text-on-surface-variant mb-1">Swaps Completed</h3>
              <p className="font-headline-md text-headline-md font-bold text-on-surface">18,204</p>
            </div>
          </div>
          
          {/* Card 3 */}
          <div className="glass-panel bg-white rounded-xl p-stack-md flex flex-col justify-between hover:-translate-y-1 transition-transform duration-300 border-l-4 border-l-error shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 bg-error-container/20 rounded-lg text-error">
                <span className="material-symbols-outlined block">report</span>
              </div>
              <span className="text-xs font-semibold text-error bg-error-container px-2 py-1 rounded-full">
                Needs Review
              </span>
            </div>
            <div>
              <h3 className="font-caption text-caption text-on-surface-variant mb-1">Active Reports</h3>
              <p className="font-headline-md text-headline-md font-bold text-on-surface">{activeReportsCount}</p>
            </div>
          </div>
        </div>

        {/* Main Dashboard Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter mb-stack-lg">
          {/* Analytics Chart Area */}
          <div className="glass-panel bg-white rounded-xl p-stack-md lg:col-span-2 flex flex-col shadow-sm">
            <div className="flex justify-between items-center mb-stack-md">
              <h3 className="font-headline-md text-headline-md font-semibold text-on-surface text-lg">Platform Analytics</h3>
              <select className="bg-slate-100 border border-slate-200 rounded-lg text-sm text-on-surface-variant py-1 px-3 focus:ring-primary">
                <option>Last 30 Days</option>
                <option>This Quarter</option>
                <option>Year to Date</option>
              </select>
            </div>
            <div className="flex-grow bg-slate-50 rounded-lg border border-slate-200 flex items-end justify-center min-h-[300px] relative overflow-hidden p-4 gap-2">
              <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ background: "repeating-linear-gradient(0deg, transparent, transparent 19px, #c4c5d9 20px)" }}></div>
              
              <div className="w-1/12 bg-primary/40 rounded-t-sm h-[30%] z-10"></div>
              <div className="w-1/12 bg-primary/50 rounded-t-sm h-[45%] z-10"></div>
              <div className="w-1/12 bg-primary/60 rounded-t-sm h-[40%] z-10"></div>
              <div className="w-1/12 bg-primary/70 rounded-t-sm h-[60%] z-10"></div>
              <div className="w-1/12 bg-primary/80 rounded-t-sm h-[55%] z-10"></div>
              <div className="w-1/12 bg-primary/90 rounded-t-sm h-[75%] z-10"></div>
              <div className="w-1/12 bg-secondary/80 rounded-t-sm h-[85%] z-10"></div>
              <div className="w-1/12 bg-secondary/90 rounded-t-sm h-[70%] z-10"></div>
              <div className="w-1/12 bg-secondary rounded-t-sm h-[95%] z-10"></div>
            </div>
          </div>
          
          {/* Recent Reports */}
          <div className="glass-panel bg-white rounded-xl p-stack-md flex flex-col shadow-sm">
            <div className="flex justify-between items-center mb-stack-md">
              <h3 className="font-headline-md text-headline-md font-semibold text-on-surface text-lg">Recent Reports</h3>
              <span className="text-primary text-sm font-semibold hover:underline cursor-pointer">View All</span>
            </div>
            
            <div className="flex flex-col gap-3 flex-1 overflow-y-auto">
              {reports.length > 0 ? (
                reports.map((report) => (
                  <div key={report.id} className="p-3 bg-slate-50 rounded-lg border border-slate-200 shadow-sm text-left">
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-xs font-semibold px-2 py-0.5 rounded bg-error-container text-error">
                        {report.type}
                      </span>
                      <span className="text-[10px] text-on-surface-variant">{report.time}</span>
                    </div>
                    <p className="font-caption text-caption text-on-surface mb-3 line-clamp-2">{report.reason}</p>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleResolveReport(report.id)}
                        className="flex-1 py-1.5 bg-error/10 text-error rounded-md text-xs font-semibold hover:bg-error/20 transition-colors cursor-pointer"
                      >
                        Dismiss
                      </button>
                      <button
                        onClick={() => handleResolveReport(report.id)}
                        className="flex-1 py-1.5 bg-primary text-on-primary rounded-md text-xs font-semibold hover:opacity-90 transition-colors shadow-sm cursor-pointer"
                      >
                        Action
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="flex flex-col items-center justify-center flex-grow py-12 text-slate-400">
                  <span className="material-symbols-outlined text-4xl mb-1">done_all</span>
                  <p className="text-xs font-semibold">All reports resolved!</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Manage Users Table */}
        <div className="glass-panel bg-white rounded-xl p-stack-md mb-stack-lg overflow-x-auto shadow-sm">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-stack-md gap-4">
            <h3 className="font-headline-md text-headline-md font-semibold text-on-surface text-lg">Manage Users</h3>
            <div className="relative w-full sm:w-64">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-sm">search</span>
              <input
                className="w-full pl-9 pr-4 py-2 bg-slate-100 border-none rounded-lg text-sm text-on-surface focus:ring-1 focus:ring-primary transition-shadow outline-none"
                placeholder="Search users..."
                type="text"
                value={userSearchQuery}
                onChange={(e) => setUserSearchQuery(e.target.value)}
              />
            </div>
          </div>
          
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="border-b border-slate-200 text-xs uppercase tracking-wider text-on-surface-variant font-label-md">
                <th className="py-3 px-4 font-semibold">User</th>
                <th className="py-3 px-4 font-semibold">Role</th>
                <th className="py-3 px-4 font-semibold">Status</th>
                <th className="py-3 px-4 font-semibold">Swaps</th>
                <th className="py-3 px-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="font-body-md text-body-md text-sm">
              {filteredUsers.map((user) => (
                <tr key={user.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <img className="w-8 h-8 rounded-full object-cover shrink-0" src={user.avatar} />
                      <div>
                        <p className="font-semibold text-on-surface">{user.name}</p>
                        <p className="text-xs text-on-surface-variant">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-on-surface">{user.role}</td>
                  <td className="py-3 px-4">
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold ${
                        user.status === "Active"
                          ? "bg-green-100 text-green-700"
                          : user.status === "Warned"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          user.status === "Active" ? "bg-green-600" : user.status === "Warned" ? "bg-yellow-600" : "bg-red-600"
                        }`}
                      ></span>
                      {user.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-on-surface">{user.swaps}</td>
                  <td className="py-3 px-4 text-right">
                    <button
                      onClick={() => handleToggleUserStatus(user.id, user.status === "Active" ? "Warned" : "Active")}
                      className="text-on-surface-variant hover:text-primary transition-colors p-1 cursor-pointer"
                      title="Toggle Warn Status"
                    >
                      <span className="material-symbols-outlined text-sm">edit</span>
                    </button>
                    <button
                      onClick={() => handleToggleUserStatus(user.id, user.status === "Banned" ? "Active" : "Banned")}
                      className="text-on-surface-variant hover:text-error transition-colors p-1 ml-1 cursor-pointer"
                      title={user.status === "Banned" ? "Unban User" : "Ban User"}
                    >
                      <span className="material-symbols-outlined text-sm">block</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
}
