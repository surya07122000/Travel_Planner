// src/pages/SearchResults.jsx
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { searchTrips } from "../redux/tripsSlice";
import TripCard from "../components/TripCard";
import { useSearchParams } from "react-router-dom";

export default function SearchResults() {
  const [searchParams] = useSearchParams();
  const dispatch = useDispatch();

  const trips = useSelector((s) => s.trips.list);

  const [q, setQ] = useState(searchParams.get("q") || "");

  // ⭐ Auto-run search from URL query
  useEffect(() => {
    const query = searchParams.get("q");
    if (query) {
      dispatch(searchTrips(query));
    }
  }, [searchParams, dispatch]);

  // ⭐ Handle Redux data: array OR paginated
  const results = Array.isArray(trips)
    ? trips
    : trips?.content || [];

  const doSearch = (e) => {
    e.preventDefault();
    if (q.trim()) {
      dispatch(searchTrips(q));
    }
  };

  return (
    <div className="container mx-auto px-4 py-6">
      <form onSubmit={doSearch} className="flex gap-2 mb-6">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search destination"
          className="flex-1 p-3 border rounded-xl"
        />
        <button
          className="px-4 py-2 bg-primary text-white rounded-xl"
        >
          Search
        </button>
      </form>

      <h2 className="text-xl font-semibold mb-4">
        Showing results for: <span className="text-primary">{q}</span>
      </h2>

      {/* === Results Grid === */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {results.map((t) => (
          <TripCard key={t.tripId || t.id} trip={t} />
        ))}
      </div>

      {results.length === 0 && (
        <div className="text-gray-600 text-center mt-10">
          No trips found for "<b>{q}</b>"
        </div>
      )}
    </div>
  );
}
