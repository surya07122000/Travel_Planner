// src/pages/AdminDashboard.jsx
import React, { useEffect, useState } from "react";
import adminService from "../services/adminService";
import {
  PieChart, Pie, Cell, Tooltip, Legend,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  LineChart, Line
} from "recharts";

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [trips, setTrips] = useState([]);
  const [refresh, setRefresh] = useState(false);
  const [autoRefresh, setAutoRefresh] = useState(true);

  // Load analytics
  const loadData = async () => {
    try {
      const u = await adminService.getUsers();
      const t = await adminService.getAllTrips();
      setUsers(u);
      setTrips(t);
    } catch (e) {
      console.error("Admin analytics error:", e);
    }
  };

  // Initial + refresh
  useEffect(() => {
    loadData();
  }, [refresh]);

  // Auto refresh
  useEffect(() => {
    if (!autoRefresh) return;
    const id = setInterval(() => setRefresh(r => !r), 30000);
    return () => clearInterval(id);
  }, [autoRefresh]);

  // ---------- ANALYTICS ----------
  const activeUsers = users.filter(u => u.active).length;
  const inactiveUsers = users.length - activeUsers;

  const flaggedTrips = trips.filter(t => t.flagged).length;
  const unflaggedTrips = trips.length - flaggedTrips;

  const destinationCounts = trips.reduce((acc, t) => {
    const d = t.destination || "Unknown";
    acc[d] = (acc[d] || 0) + 1;
    return acc;
  }, {});
  const destinationData = Object.keys(destinationCounts).map(k => ({
    name: k,
    value: destinationCounts[k]
  }));

  const suspiciousAlert = flaggedTrips > 0;

  const monthlyUsers = users.reduce((acc, u) => {
    if (!u.createdAt) return acc;
    const month = new Date(u.createdAt).toLocaleString("default", { month: "short" });
    acc[month] = (acc[month] || 0) + 1;
    return acc;
  }, {});
  const monthlyUserData = Object.keys(monthlyUsers).map(m => ({
    month: m,
    count: monthlyUsers[m]
  }));

  // 🎨 Light Theme Colors
  const COLORS = [
    "#4C8BF5", // blue
    "#34D399", // emerald
    "#FB7185", // coral
    "#FBBF24", // amber
    "#A78BFA", // purple
  ];

  return (
    <div className="container mx-auto px-6 py-8 bg-gray-100 text-gray-900">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold">Admin Analytics Dashboard</h2>

        <div className="flex items-center gap-3">

          {/* Auto Refresh */}
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={autoRefresh}
              onChange={(e) => setAutoRefresh(e.target.checked)}
            />
            Auto-refresh
          </label>

          {/* Refresh Button */}
          <button
            onClick={() => setRefresh(r => !r)}
            className="px-3 py-1 bg-blue-600 text-white rounded shadow hover:bg-blue-700"
          >
            Refresh Now
          </button>
        </div>
      </div>

      {/* ALERT */}
      {suspiciousAlert && (
        <div className="mb-6 p-4 bg-red-200 text-red-800 rounded shadow">
          ⚠️ <b>Warning:</b> {flaggedTrips} trips are flagged as suspicious!
        </div>
      )}

      {/* SUMMARY CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <SummaryCard title="Total Users" value={users.length} />
        <SummaryCard title="Active Users" value={activeUsers} />
        <SummaryCard title="Inactive Users" value={inactiveUsers} />
        <SummaryCard title="Total Trips" value={trips.length} />
        <SummaryCard title="Flagged Trips" value={flaggedTrips} />
        <SummaryCard title="Unflagged Trips" value={unflaggedTrips} />
      </div>

      {/* CHART GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

        {/* USER STATUS PIE */}
        <ChartCard title="User Status Distribution">
          <PieChart width={350} height={280}>
            <Pie
              data={[
                { name: "Active", value: activeUsers },
                { name: "Inactive", value: inactiveUsers },
              ]}
              cx="50%"
              cy="50%"
              outerRadius={100}
              dataKey="value"
              label
            >
              {[0, 1].map((i) => (
                <Cell key={i} fill={COLORS[i]} />
              ))}
            </Pie>
            <Legend />
            <Tooltip />
          </PieChart>
        </ChartCard>

        {/* TRIPS BAR */}
        <ChartCard title="Trips (Flagged vs Unflagged)">
          <BarChart width={400} height={280} data={[
            { name: "Trips", flagged: flaggedTrips, ok: unflaggedTrips }
          ]}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="flagged" fill="#FB7185" />
            <Bar dataKey="ok" fill="#34D399" />
          </BarChart>
        </ChartCard>

        {/* DESTINATION POPULARITY */}
        <ChartCard title="Destination Popularity">
          <BarChart width={400} height={300} data={destinationData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" angle={-30} textAnchor="end" height={60} />
            <YAxis />
            <Tooltip />
            <Bar dataKey="value" fill="#4C8BF5" />
          </BarChart>
        </ChartCard>

        {/* USER REGISTRATION TRENDS */}
        <ChartCard title="User Registrations Per Month">
          <LineChart width={400} height={300} data={monthlyUserData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="count"
              stroke="#A78BFA"
              strokeWidth={3}
            />
          </LineChart>
        </ChartCard>
      </div>
    </div>
  );
}

/* SUMMARY CARD */
function SummaryCard({ title, value }) {
  const [disp, setDisp] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = value;
    if (start === end) return;
    const step = Math.ceil(end / 30);

    const timer = setInterval(() => {
      start += step;
      if (start >= end) {
        setDisp(end);
        clearInterval(timer);
      } else {
        setDisp(start);
      }
    }, 30);

    return () => clearInterval(timer);
  }, [value]);

  return (
    <div className="p-5 bg-white rounded shadow text-center">
      <h3 className="text-sm text-gray-600">{title}</h3>
      <p className="text-3xl font-bold mt-2">{disp}</p>
    </div>
  );
}

/* CHART CARD */
function ChartCard({ title, children }) {
  return (
    <div className="bg-white p-6 rounded shadow flex flex-col items-center">
      <h3 className="text-lg font-semibold mb-4">{title}</h3>
      {children}
    </div>
  );
}
