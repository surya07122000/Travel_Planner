// src/pages/AdminLanding.jsx
import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { ShieldCheck, Users, Map, Flag, BarChart3 } from "lucide-react";

export default function AdminLanding() {
  const auth = useSelector(s => s.auth);
  const isAdmin = auth?.user?.roles?.includes("ROLE_ADMIN");

  if (!isAdmin) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="bg-white p-6 rounded shadow max-w-md text-center">
          <h2 className="text-xl font-semibold mb-2">Unauthorized</h2>
          <p className="text-gray-600 mb-4">
            You do not have permission to access Admin Portal.
          </p>
          <Link to="/" className="px-4 py-2 bg-primary text-white rounded">
            Go Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-6 py-12 max-w-4xl">

      <div className="text-center mb-12">
        <ShieldCheck size={50} className="mx-auto text-primary" />
        <h1 className="text-3xl font-bold mt-4">Admin Control Center</h1>
        <p className="text-gray-600 mt-2">
          Manage users, trips, visibility, and system analytics.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">

        <Link
          to="/admin/users"
          className="bg-white p-6 rounded-xl shadow hover:shadow-md transition border flex flex-col items-center text-center"
        >
          <Users size={40} className="text-indigo-600" />
          <h3 className="text-xl font-semibold mt-4">User Management</h3>
          <p className="text-gray-500 mt-2">
            Activate, deactivate, or delete users.
          </p>
        </Link>

        <Link
          to="/admin/trips"
          className="bg-white p-6 rounded-xl shadow hover:shadow-md transition border flex flex-col items-center text-center"
        >
          <Map size={40} className="text-green-600" />
          <h3 className="text-xl font-semibold mt-4">Trip Management</h3>
          <p className="text-gray-500 mt-2">
            View, flag, unflag, or remove trips.
          </p>
        </Link>

        <Link
          to="/admin/public-trips"
          className="bg-white p-6 rounded-xl shadow hover:shadow-md transition border flex flex-col items-center text-center"
        >
          <Flag size={40} className="text-yellow-600" />
          <h3 className="text-xl font-semibold mt-4">Public Trips</h3>
          <p className="text-gray-500 mt-2">
            View only the trips that are publicly visible (flagged).
          </p>
        </Link>

        <Link
          to="/admin/dashboard"
          className="bg-white p-6 rounded-xl shadow hover:shadow-md transition border flex flex-col items-center text-center"
        >
          <BarChart3 size={40} className="text-red-600" />
          <h3 className="text-xl font-semibold mt-4">Analytics Dashboard</h3>
          <p className="text-gray-500 mt-2">
            View admin insights & system stats.
          </p>
        </Link>

      </div>
    </div>
  );
}
