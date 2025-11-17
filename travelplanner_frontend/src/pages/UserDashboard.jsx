// src/pages/UserDashboard.jsx
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import tripService from "../services/tripService";
import TripCard from "../components/TripCard";
import { Link, useNavigate } from "react-router-dom";
import { FiPlus, FiEdit2, FiTrash2 } from "react-icons/fi";

export default function UserDashboard() {
  const auth = useSelector((s) => s.auth);
  const [trips, setTrips] = useState([]);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  const navigate = useNavigate();

  const loadTrips = async () => {
    if (!auth.user?.userId) return;

    try {
      const data = await tripService.userTrips(auth.user.userId, page, 10);
      setTrips(data?.content || []);
      setTotalPages(data?.totalPages || 1);
    } catch (e) {
      console.error("Failed fetching trips", e);
    }
  };

  useEffect(() => {
    loadTrips();
  }, [auth.user, page]);

  const deleteTrip = async (tripId) => {
    if (!window.confirm("Are you sure you want to delete this trip?")) return;
    try {
      await tripService.deleteTrip(tripId);
      setTrips((prev) => prev.filter((t) => (t.tripId || t.id) !== tripId));
    } catch (e) {
      alert("Failed to delete trip: " + (e?.response?.data?.message || e.message));
    }
  };

  return (
    <div className="container mx-auto px-4 py-12 relative">

      {/* CLEAN WHITE BACKGROUND */}
      <div className="absolute inset-0 -z-10 bg-white"></div>

      {/* Subtle decorative gradients */}
      <div className="absolute top-10 left-0 w-60 h-60 bg-gradient-to-br from-blue-200/20 to-gray-100/0 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-10 right-0 w-60 h-60 bg-gradient-to-br from-blue-300/20 to-gray-100/0 rounded-full blur-3xl -z-10"></div>

      {/* HEADER */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-10">
        <div className="space-y-1">
          <h2 className="text-2xl sm:text-3xl font-semibold text-blue-700 tracking-tight">
            Welcome, {auth.user?.username} 👋
          </h2>
          <p className="text-gray-500 text-xs sm:text-sm">
            Plan trips. Save memories. Explore the world.
          </p>
        </div>

        <Link
          to="/create"
          className="mt-5 sm:mt-0 flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700 hover:scale-[1.02] transition-all"
        >
          <FiPlus size={16} /> New Trip
        </Link>
      </div>

      {/* EMPTY STATE */}
      {trips.length === 0 ? (
        <div className="text-center py-24 bg-white rounded-3xl border border-gray-200 shadow-sm">
          <h3 className="text-2xl font-semibold text-gray-800">No Trips Yet</h3>
          <p className="text-gray-500 mt-2">Start your first travel experience.</p>

          <Link
            to="/create"
            className="mt-6 inline-block px-6 py-3 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700 transition"
          >
            Create your first trip
          </Link>
        </div>
      ) : (
        <>
          {/* TRIPS GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {trips.map((t) => {
              const id = t.tripId || t.id;

              return (
                <div
                  key={id}
                  className="relative group transition-all duration-300 hover:-translate-y-2"
                >
                  {/* Softer hover glow */}
                  <div className="absolute inset-0 bg-blue-100/30 rounded-2xl opacity-0 group-hover:opacity-100 transition -z-10"></div>

                  <TripCard trip={t} />

                  {/* ACTION BUTTONS */}
                  <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => navigate(`/trips/${id}/edit`)}
                      className="p-2 bg-blue-600 text-white rounded-full shadow hover:bg-blue-700 hover:scale-110 transition"
                    >
                      <FiEdit2 size={14} />
                    </button>

                    <button
                      onClick={() => deleteTrip(id)}
                      className="p-2 bg-red-600 text-white rounded-full shadow hover:bg-red-700 hover:scale-110 transition"
                    >
                      <FiTrash2 size={14} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* PAGINATION */}
          <div className="mt-14 flex justify-center items-center gap-6">
            <button
              disabled={page === 0}
              onClick={() => setPage((p) => p - 1)}
              className="px-5 py-2 bg-white border rounded-xl shadow-sm hover:bg-gray-50 disabled:opacity-40 transition"
            >
              Prev
            </button>

            <span className="text-gray-600 text-sm font-medium">
              Page {page + 1} of {totalPages}
            </span>

            <button
              disabled={page >= totalPages - 1}
              onClick={() => setPage((p) => p + 1)}
              className="px-5 py-2 bg-white border rounded-xl shadow-sm hover:bg-gray-50 disabled:opacity-40 transition"
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
}
