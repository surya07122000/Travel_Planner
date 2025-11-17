// src/pages/AdminPublicTrips.jsx
import React, { useEffect, useState } from "react";
import adminService from "../services/adminService";
import TripCard from "../components/TripCard";

export default function AdminPublicTrips() {
  const [trips, setTrips] = useState([]);

  useEffect(() => {
    adminService.getAllTrips().then(all => {
      setTrips(all.filter(t => !t.flagged));
    });
  }, []);

  return (
    <div className="container mx-auto px-6 py-6">
      <h2 className="text-2xl font-semibold mb-4">Public Trips</h2>

      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {trips.map(t => (
          <div
            key={t.tripId}
            className="relative group"
          >
             <TripCard trip={t} />
          </div>
        ))}
      </div>
    </div>
  );
}
