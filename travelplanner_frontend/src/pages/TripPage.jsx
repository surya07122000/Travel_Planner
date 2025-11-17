import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import tripService from "../services/tripService";
import ActivityList from "../components/ActivityList";
import ExpenseList from "../components/ExpenseList";
import { useSelector } from "react-redux";
import { FiEdit2, FiPlusCircle, FiDollarSign } from "react-icons/fi";
import TripSuggestionsPanel from "../components/TripSuggestionsPanel";


export default function TripPage() {
  const { id } = useParams();
  const [trip, setTrip] = useState(null);
  const auth = useSelector((s) => s.auth);
 const [imgSrc, setImgSrc] = useState();


  const API = process.env.REACT_APP_API_URL;


  useEffect(() => {
    if (id) {
      tripService.getTrip(id).then(setTrip).catch(() => {});
    }
  }, [id]);

  useEffect(() => {
  if (trip) {
    const destination = trip.destination?.toLowerCase() || "default";
    const img = `${API}/trip-images/${destination}/${trip.tripId || trip.id}.jpg`;
    setImgSrc(img);
  }
}, [trip, API]);


  if (!trip) {
    return (
      <div className="container mx-auto px-4 py-10">
        <div className="text-gray-500 text-center text-lg">Loading trip...</div>
      </div>
    );
  }

  const tripId = trip.tripId || trip.id;
  const tripOwnerId = trip.userId;
  const loggedUserId = auth?.user?.userId;
  const isAdmin = auth?.user?.roles?.includes("ROLE_ADMIN");

  const canEdit = loggedUserId === tripOwnerId && !isAdmin;


  // ⭐️ FIX for infinite image reload loop
 
  
  return (
    <div className="container mx-auto px-4 py-10">

      {/* === Trip Header === */}
      <div className="bg-white shadow rounded-2xl overflow-hidden border border-gray-100">
        
        {/* Image */}
        <div className="h-72 w-full overflow-hidden">
          <img
            src={imgSrc}
            alt="trip"
            loading="lazy"
            onError={() => setImgSrc("/default-trip.jpg")}
            className="w-full h-full object-cover transition duration-500 hover:scale-105"
          />
        </div>

        {/* Details */}
        <div className="p-6">
          <h2 className="text-4xl font-bold text-gray-900">
            {trip.title}
          </h2>

          <p className="text-gray-600 mt-2 text-lg">
            {trip.destination} — {trip.startDate} to {trip.endDate}
          </p>

          <p className="mt-4 text-gray-700 text-lg leading-relaxed">
            {trip.description}
          </p>

          {/* Action Buttons */}
          {canEdit && (
            <div className="flex gap-3 mt-6">

              <Link
                to={`/trips/${tripId}/edit`}
                className="px-5 py-2 rounded-lg bg-blue-600 text-white font-medium shadow hover:bg-blue-700 transition flex items-center gap-2"
              >
                <FiEdit2 /> Edit Trip
              </Link>

              <Link
                to={`/trips/${tripId}/activities/new`}
                className="px-5 py-2 rounded-lg bg-green-600 text-white font-medium shadow hover:bg-green-700 transition flex items-center gap-2"
              >
                <FiPlusCircle /> Add Activity
              </Link>

              <Link
                to={`/trips/${tripId}/expenses/new`}
                className="px-5 py-2 rounded-lg bg-indigo-600 text-white font-medium shadow hover:bg-indigo-700 transition flex items-center gap-2"
              >
                <FiDollarSign /> Add Expense
              </Link>

            </div>
          )}
        </div>
      </div>

{/* === AI Suggestions Box === */}
'{canEdit && 
<div className="mt-10 bg-white shadow border border-gray-100 rounded-2xl p-6">
  <TripSuggestionsPanel trip={trip} />
</div>
}


      {/* === Activities & Expenses === */}
      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-10">
        
        <div className="bg-white shadow border border-gray-100 rounded-2xl p-6">
          <ActivityList
            tripId={tripId}
            tripOwnerId={tripOwnerId}
            loggedUserId={loggedUserId}
            isAdmin={isAdmin}
          />
        </div>

        <div className="bg-white shadow border border-gray-100 rounded-2xl p-6">
          <ExpenseList
            tripId={tripId}
            tripOwnerId={tripOwnerId}
            loggedUserId={loggedUserId}
            isAdmin={isAdmin}
          />
        </div>

      </div>
    </div>
  );
}
