// src/pages/Home.jsx
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import TripCard from "../components/TripCard";
import tripService from "../services/tripService";
import { getDestinationImage } from "../services/imageService";  // ✅ NEW

export default function Home() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [trips, setTrips] = useState([]);
  const [topDestinations, setTopDestinations] = useState([]);

  // stores destination → image URL
  const [destinationImages, setDestinationImages] = useState({});  // ✅ NEW

  // -------------------- LOAD DATA --------------------
  useEffect(() => {
    tripService.getUnflaggedTrips().then(setTrips).catch(() => {});

    tripService
      .getTopDestinations()
      .then((res) => setTopDestinations(res.slice(0, 4)))
      .catch(() => {});
  }, []);

  // -------------------- LOAD DESTINATION IMAGES (MINIMAL FIX) --------------------
  useEffect(() => {
    if (topDestinations.length === 0) return;

    async function loadImages() {
      const imgMap = {};

      for (const d of topDestinations) {
        const url = await getDestinationImage(d.destination);
        imgMap[d.destination] = url;
      }

      setDestinationImages(imgMap);
    }

    loadImages();
  }, [topDestinations]);

  // -------------------- SEARCH --------------------
  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/search?q=${encodeURIComponent(search)}`);
    }
  };

  return (
    <div className="w-full">

      {/* HERO SECTION */}
      <div className="relative w-full h-[70vh] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=1500&q=80"
          alt="Hero"
          className="w-full h-full object-cover brightness-[0.75]"
        />

        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-transparent"></div>

        {/* HERO CONTENT */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <h1 className="text-3xl md:text-5xl font-extrabold text-white drop-shadow mb-3 leading-tight max-w-2xl">
            Where Will Your Next Adventure Take You?
          </h1>

          <p className="text-white/90 max-w-xl text-base md:text-lg mb-6 drop-shadow">
            Plan, explore, and experience unforgettable trips with TravelPlanner.
          </p>

          {/* SEARCH BAR */}
          <form
            onSubmit={handleSearch}
            className="flex bg-white/95 backdrop-blur-lg rounded-full shadow-lg overflow-hidden w-[90%] max-w-xl border border-gray-200"
          >
            <input
              type="text"
              className="flex-grow px-5 py-3 outline-none text-gray-700 text-sm"
              placeholder="Search destinations, trips, or experiences..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button className="px-6 bg-primary text-white font-semibold text-sm hover:bg-primary/90 transition rounded-r-full">
              Search
            </button>
          </form>
        </div>
      </div>

      {/* -------------------- TOP DESTINATIONS -------------------- */}
      <div className="container mx-auto px-4 py-14">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">Top Destinations</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {topDestinations.map((d, i) => (
            <div
              key={i}
              onClick={() => navigate(`/search?q=${encodeURIComponent(d.destination)}`)}
              className="relative h-52 rounded-2xl overflow-hidden shadow hover:scale-[1.02] transition cursor-pointer"
            >
              <img
                src={
                  destinationImages[d.destination] ||
                  "https://picsum.photos/800/600"
                }
                alt={d.destination}
                className="w-full h-full object-cover"
              />

              <div className="absolute inset-0 bg-black/40 flex items-end p-4">
                <h3 className="text-white text-xl font-semibold">
                  {d.destination} ({d.count})
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* -------------------- FEATURED TRIPS -------------------- */}
      <div className="container mx-auto px-4 py-10">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Featured Trips</h2>
            <p className="text-gray-500">Explore top trips shared by the community.</p>
          </div>

          <Link
            to="/create"
            className="px-6 py-2 bg-primary text-white rounded-full shadow hover:bg-primary/90 transition"
          >
            + Create Trip
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {trips.map((trip, i) => (
            <div
              key={trip.tripId}
              className="animate-fadeInUp"
              style={{ animationDelay: `${i * 120}ms` }}
            >
              <TripCard trip={trip} />
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
