import React, { useState, useEffect } from "react";

export default function TripForm({ onSubmit, initial = {}, includeBudget = false }) {
  const today = new Date().toISOString().split("T")[0];

  const [form, setForm] = useState({
    title: initial.title || "",
    destination: initial.destination || "",
    startDate: initial.startDate || "",
    endDate: initial.endDate || "",
    description: initial.description || "",
    budget: initial.budget || "",
    image: null
  });

  const [errors, setErrors] = useState({});

  const change = (key, value) => {
    setForm((f) => ({ ...f, [key]: value }));
  };

  const validate = () => {
    let e = {};

    if (!form.title.trim()) e.title = "Title is required";
    if (!form.destination.trim()) e.destination = "Destination is required";

    if (!form.startDate) e.startDate = "Start date is required";
    if (!form.endDate) e.endDate = "End date is required";

    if (form.startDate < today)
      e.startDate = "Start date cannot be in the past";

    if (form.endDate < form.startDate)
      e.endDate = "End date must be after start date";

    if (includeBudget) {
      if (form.budget === "" || form.budget === null)
        e.budget = "Budget is required";
      if (Number(form.budget) < 0)
        e.budget = "Budget must be a positive number";
    }

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submitForm = (e) => {
    e.preventDefault();
    if (!validate()) return;

    onSubmit(form);
  };

  return (
    <form
      onSubmit={submitForm}
      className="bg-white p-6 rounded shadow space-y-4 max-w-xl"
    >
      {/* Title */}
      <div>
        <label className="font-semibold block mb-1">Title</label>
        <input
          className="w-full border p-2 rounded"
          value={form.title}
          onChange={(e) => change("title", e.target.value)}
        />
        {errors.title && <p className="text-red-600 text-sm">{errors.title}</p>}
      </div>

      {/* Destination */}
      <div>
        <label className="font-semibold block mb-1">Destination</label>
        <input
          className="w-full border p-2 rounded"
          value={form.destination}
          onChange={(e) => change("destination", e.target.value)}
        />
        {errors.destination && (
          <p className="text-red-600 text-sm">{errors.destination}</p>
        )}
      </div>

      {/* Dates */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="font-semibold block mb-1">Start Date</label>
          <input
            type="date"
            min={today}
            className="w-full border p-2 rounded"
            value={form.startDate}
            onChange={(e) => change("startDate", e.target.value)}
          />
          {errors.startDate && (
            <p className="text-red-600 text-sm">{errors.startDate}</p>
          )}
        </div>

        <div>
          <label className="font-semibold block mb-1">End Date</label>
          <input
            type="date"
            min={form.startDate || today}
            className="w-full border p-2 rounded"
            value={form.endDate}
            onChange={(e) => change("endDate", e.target.value)}
          />
          {errors.endDate && (
            <p className="text-red-600 text-sm">{errors.endDate}</p>
          )}
        </div>
      </div>

      {/* Description */}
      <div>
        <label className="font-semibold block mb-1">Description</label>
        <textarea
          className="w-full border p-2 rounded"
          rows={3}
          value={form.description}
          onChange={(e) => change("description", e.target.value)}
        />
      </div>

      {/* Budget (Optional) */}
      {includeBudget && (
        <div>
          <label className="font-semibold block mb-1">Budget (₹)</label>
          <input
            type="number"
            min="0"
            className="w-full border p-2 rounded"
            value={form.budget}
            onChange={(e) => change("budget", e.target.value)}
          />
          {errors.budget && (
            <p className="text-red-600 text-sm">{errors.budget}</p>
          )}
        </div>
      )}

      {/* Image Upload */}
      <div>
        <label className="font-semibold block mb-1">Trip Image</label>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => change("image", e.target.files?.[0])}
        />
        <p className="text-gray-500 text-sm mt-1">
          (Optional — upload an image for your trip)
        </p>
      </div>

      {/* Submit Button */}
      <div className="pt-3">
        <button className="px-4 py-2 bg-primary text-white rounded shadow hover:bg-primary/90">
          Save Trip
        </button>
      </div>
    </form>
  );
}
