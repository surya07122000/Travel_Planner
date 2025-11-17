// src/pages/CreateTrip.jsx
import React from 'react';
import TripForm from '../components/TripForm';
import tripService from '../services/tripService';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import toast from "react-hot-toast";

export default function CreateTrip() {
  const nav = useNavigate();
  const auth = useSelector((s) => s.auth);

  const validate = (data) => {
    if (!data.title || !data.title.toString().trim()) return "Title is required";
    if (!data.destination || !data.destination.toString().trim()) return "Destination is required";
    if (!data.startDate) return "Start date is required";
    if (!data.endDate) return "End date is required";

    const start = new Date(data.startDate);
    const end = new Date(data.endDate);

    if (end < start) return "End date must be after or equal to start date";

    if (data.budget == null || data.budget === "" || Number(data.budget) <= 0)
      return "Budget must be greater than 0";

    return null;
  };

  const submit = async (data) => {
    const v = validate(data);
    if (v) {
      toast.error(v);
      return;
    }

    try {
      const payload = {
        ...data,
        budget: Number(data.budget || 0),
        userId: auth.user.userId
      };

      const created = await tripService.createTrip(payload);
      const id = created.tripId || created.id;

      if (data.image) {
        const formData = new FormData();
        formData.append("file", data.image);
        try {
          await tripService.uploadTripImage(id, data.destination, formData);
        } catch {
          toast.error("Trip created but image upload failed");
        }
      }

      nav(`/trips/${id}`);
    } catch (err) {
      const backendMsg = err?.response?.data?.message || err?.message || "Failed to create trip";
      toast.error(backendMsg);
    }
  };

  return (
    <div className="container mx-auto px-4 py-12 relative">

      {/* 🎨 BACKDROP (non-blurry, high-contrast gradient) */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#e4e8ff] via-[#eef1ff] to-[#ffffff]"></div>

      {/* DECORATIVE SHAPES */}
      <div className="absolute top-10 left-0 w-48 h-48 bg-indigo-200/40 rounded-full blur-xl -z-10"></div>
      <div className="absolute bottom-10 right-0 w-40 h-40 bg-blue-200/30 rounded-full blur-xl -z-10"></div>

      {/* PAGE HEADER */}
      <div className="mb-10">
        <h2 className="text-4xl font-extrabold text-gray-900 tracking-tight drop-shadow-sm">
          Create a New Trip ✈️
        </h2>
        <p className="text-gray-600 mt-2 text-sm sm:text-base">
          Fill in the trip details to start planning your next adventure.
        </p>
      </div>

      {/* FORM CONTAINER */}
      <div className="bg-white rounded-3xl shadow-xl border border-gray-200 p-6 sm:p-8 max-w-3xl mx-auto transition-all hover:shadow-2xl hover:-translate-y-1">
        <TripForm onSubmit={submit} includeBudget={true} />
      </div>
    </div>
  );
}
