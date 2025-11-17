// src/pages/AdminTrips.jsx
import React, { useEffect, useState } from "react";
import adminService from "../services/adminService";

export default function AdminTrips() {
  const [trips, setTrips] = useState([]);

  const load = () => {
    adminService.getAllTrips().then(setTrips);
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="container mx-auto px-6 py-6">
      <h2 className="text-2xl font-semibold mb-4">Trip Management</h2>

      <div className="bg-white rounded shadow p-4">
        {trips.map(t => (
          <div
            key={t.tripId}
            className="border-b py-3 flex justify-between items-center"
          >
            <div>
              <div className="font-semibold">{t.title}</div>
              <div className="text-gray-600 text-sm">{t.destination}</div>
            </div>

            <div className="flex gap-2">
              {!t.flagged ? (
                <button
                  className="px-2 py-1 bg-yellow-100 rounded"
                  onClick={() =>
                    adminService.flagTrip(t.tripId).then(load)
                  }
                >
                  Flag
                </button>
              ) : (
                <button
                  className="px-2 py-1 bg-green-100 rounded"
                  onClick={() =>
                    adminService.unflagTrip(t.tripId).then(load)
                  }
                >
                  Unflag
                </button>
              )}

              <button
                className="px-2 py-1 bg-red-100 rounded"
                onClick={() => adminService.deleteTrip(t.tripId).then(load)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
