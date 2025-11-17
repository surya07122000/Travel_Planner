import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function TripCard({ trip }) {
    const API = process.env.REACT_APP_API_URL || "http://localhost:8084";

    const [imgSrc, setImgSrc] = useState(
        `${API}/trip-images/${trip.destination?.toLowerCase()}/${trip.tripId || trip.id}.jpg`
    );


    return (
        <Link to={`/trips/${trip.tripId || trip.id}`} className="text-primary text-sm">
        <div className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition">
            <div className="h-40 bg-gray-100">
                <img
                    src={imgSrc}
                    alt={trip.destination}
                    className="w-full h-full object-cover"
                    onError={() => setImgSrc('/default-dest.jpg')}
                />

            </div>
            <div className="p-4">
                <h3 className="font-semibold text-lg">{trip.title}</h3>
                <p className="text-sm text-gray-500">
                    {trip.destination} • {trip.startDate} → {trip.endDate}
                </p>
                <p className="mt-2 text-sm text-gray-700 truncate">{trip.description}</p>
                <div className="mt-3 flex justify-between items-center">
                    <Link to={`/trips/${trip.tripId || trip.id}`} className="text-primary text-sm">
                        View
                    </Link>
                    <div className="text-sm text-gray-600">Budget: {trip.budget || '—'}</div>
                </div>
            </div>
        </div>
        </Link>
    );
}
