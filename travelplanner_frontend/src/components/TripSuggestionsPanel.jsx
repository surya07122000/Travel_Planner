import React, { useEffect, useState } from "react";
import suggestionService from "../services/suggestionService";
import activityService from "../services/activityService";
import { FiPlusCircle } from "react-icons/fi";

export default function TripSuggestionsPanel({ trip }) {
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false); // ⭐ Toggle state

  const tripId = trip.tripId || trip.id;

  const togglePanel = () => {
    // On first open → fetch suggestions
    if (!open && suggestions.length === 0) {
      fetchSuggestions();
    }
    setOpen(!open);
  };

  const fetchSuggestions = async () => {
    setLoading(true);
    try {
      const days = trip.days || 0;
      const data = await suggestionService.getSuggestions(tripId, days);
      setSuggestions(data.activities || []);
    } catch (err) {
      console.error("Error fetching suggestions:", err);
    } finally {
      setLoading(false);
    }
  };

  const addActivity = async (s) => {
    const activity = {
      tripId: tripId,
      title: s.title,
      description: s.description,
      location: s.location || "",
      activityDate: trip.startDate,
      startTime: s.startTime || null,
      endTime: s.endTime || null
    };

    try {
      await activityService.addActivity(tripId, activity);

      // Remove from list
      setSuggestions((prev) => prev.filter((a) => a.title !== s.title));

      alert("Activity added to trip!");
    } catch (err) {
      console.error(err);
      alert("Failed to add activity");
    }
  };

  return (
    <div className="mb-6">
      {/* === Toggle Button === */}
      <button
        onClick={togglePanel}
        className="px-5 py-2 rounded-lg bg-indigo-600 text-white font-medium shadow hover:bg-indigo-700 transition"
      >
        {open ? "Hide Suggested Activities" : "Show Suggested Activities"}
      </button>

      {/* === Panel Content === */}
      {open && (
        <div className="mt-6">
          {loading && <p>Loading suggestions...</p>}

          {!loading && suggestions.length === 0 && (
            <p className="text-gray-500 italic mt-3">
              No suggestions available.
            </p>
          )}

          {!loading && suggestions.length > 0 && (
            <>
              <h3 className="text-2xl font-semibold mb-4">Suggested Activities</h3>

              <div className="space-y-4">
                {suggestions.map((s, idx) => (
                  <div
                    key={idx}
                    className="p-4 border rounded-xl bg-gray-50 shadow-sm"
                  >
                    <h4 className="font-bold text-lg">{s.title}</h4>
                    <p className="text-gray-600">{s.description}</p>

                    <button
                      onClick={() => addActivity(s)}
                      className="mt-3 px-4 py-2 bg-green-600 text-white rounded flex items-center gap-2 hover:bg-green-700"
                    >
                      <FiPlusCircle /> Add to Trip
                    </button>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
