// src/pages/EditTrip.jsx
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import tripService from "../services/tripService";
import toast from "react-hot-toast";

export default function EditTrip() {
  const { tripId } = useParams();
  const navigate = useNavigate();

  const [trip, setTrip] = useState(null);
  const [form, setForm] = useState({
    title: "",
    destination: "",
    startDate: "",
    endDate: "",
    description: "",
    budget: "",
    image: null,
  });

  const [fieldErrors, setFieldErrors] = useState({});
  const [error, setError] = useState(null);

  const today = new Date().toISOString().split("T")[0];

  // Load existing trip
  useEffect(() => {
    if (tripId) {
      tripService
        .getTrip(tripId)
        .then((data) => {
          setTrip(data);
          setForm({
            title: data.title || "",
            destination: data.destination || "",
            startDate: data.startDate || "",
            endDate: data.endDate || "",
            description: data.description || "",
            budget: data.budget || "",
            image: null,
          });
        })
        .catch(() => {
          toast.error("Failed to load trip");
          setError("Failed to load trip");
        });
    }
  }, [tripId]);

  const change = (k, v) => {
    setForm((f) => ({ ...f, [k]: v }));
  };

  const validate = () => {
    const errs = {};

    if (!form.title.trim()) errs.title = "Title is required";
    if (!form.destination.trim()) errs.destination = "Destination is required";
    if (!form.startDate) errs.startDate = "Start date is required";
    if (!form.endDate) errs.endDate = "End date is required";

    if (form.startDate && form.endDate) {
      if (new Date(form.endDate) < new Date(form.startDate)) {
        errs.endDate = "End date must be after start date";
      }
    }

    // BUDGET VALIDATION
    if (form.budget === "") {
      errs.budget = "Budget is required";
    } else if (Number(form.budget) < 0) {
      errs.budget = "Budget must be a positive number";
    }

    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const submit = async (e) => {
    e.preventDefault();
    setError(null);

    if (!validate()) return;

    try {
      const payload = {
        title: form.title,
        destination: form.destination,
        startDate: form.startDate,
        endDate: form.endDate,
        description: form.description,
        budget: form.budget,
      };

      await tripService.updateTrip(tripId, payload);

      if (form.image) {
        const fd = new FormData();
        fd.append("file", form.image);

        await tripService.uploadTripImage(tripId, form.destination, fd);
      }

      navigate(`/trips/${tripId}`);
    } catch (err) {
      const msg = err?.response?.data?.message || "Failed to update trip";
      toast.error(msg);
      setError(msg);
    }
  };

  if (!trip)
    return (
      <div className="container mx-auto px-4 py-6 text-gray-600">
        Loading...
      </div>
    );

  return (
    <div className="container mx-auto px-4 py-10 max-w-2xl">
      <h2 className="text-3xl font-bold text-gray-800 mb-6 tracking-tight">
        Edit Trip
      </h2>

      {error && (
        <div className="mb-4 p-4 bg-red-100 text-red-700 border border-red-200 rounded-xl shadow-sm text-sm">
          {error}
        </div>
      )}

      <form
        onSubmit={submit}
        className="bg-white/90 backdrop-blur-xl border border-gray-200 shadow-xl rounded-2xl p-6 space-y-6"
      >
        {/* TITLE */}
        <div>
          <label className="font-medium text-gray-700 block mb-1">Title</label>
          <input
            className="w-full px-4 py-3 border rounded-xl bg-gray-50 focus:ring-2 focus:ring-primary/40 outline-none transition"
            value={form.title}
            onChange={(e) => change("title", e.target.value)}
          />
          {fieldErrors.title && (
            <p className="text-red-600 text-sm mt-1">{fieldErrors.title}</p>
          )}
        </div>

        {/* DESTINATION */}
        <div>
          <label className="font-medium text-gray-700 block mb-1">
            Destination
          </label>
          <input
            className="w-full px-4 py-3 border rounded-xl bg-gray-50 focus:ring-2 focus:ring-primary/40 outline-none transition"
            value={form.destination}
            onChange={(e) => change("destination", e.target.value)}
          />
          {fieldErrors.destination && (
            <p className="text-red-600 text-sm mt-1">
              {fieldErrors.destination}
            </p>
          )}
        </div>

        {/* START & END DATES */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="font-medium text-gray-700 block mb-1">
              Start Date
            </label>
            <input
              type="date"
              min={today}
              className="w-full px-4 py-3 border rounded-xl bg-gray-50 focus:ring-2 focus:ring-primary/40 outline-none transition"
              value={form.startDate}
              onChange={(e) => change("startDate", e.target.value)}
            />
            {fieldErrors.startDate && (
              <p className="text-red-600 text-sm mt-1">
                {fieldErrors.startDate}
              </p>
            )}
          </div>

          <div>
            <label className="font-medium text-gray-700 block mb-1">
              End Date
            </label>
            <input
              type="date"
              min={form.startDate || today}
              className="w-full px-4 py-3 border rounded-xl bg-gray-50 focus:ring-2 focus:ring-primary/40 outline-none transition"
              value={form.endDate}
              onChange={(e) => change("endDate", e.target.value)}
            />
            {fieldErrors.endDate && (
              <p className="text-red-600 text-sm mt-1">
                {fieldErrors.endDate}
              </p>
            )}
          </div>
        </div>

        {/* DESCRIPTION */}
        <div>
          <label className="font-medium text-gray-700 block mb-1">
            Description
          </label>
          <textarea
            className="w-full px-4 py-3 h-28 border rounded-xl bg-gray-50 focus:ring-2 focus:ring-primary/40 outline-none transition"
            rows={4}
            value={form.description}
            onChange={(e) => change("description", e.target.value)}
          />
        </div>

        {/* BUDGET */}
        <div>
          <label className="font-medium text-gray-700 block mb-1">Budget (₹)</label>
          <input
            type="number"
            min="0"
            className="w-full px-4 py-3 border rounded-xl bg-gray-50 focus:ring-2 focus:ring-primary/40 outline-none transition"
            value={form.budget}
            onChange={(e) => change("budget", e.target.value)}
          />
          {fieldErrors.budget && (
            <p className="text-red-600 text-sm mt-1">{fieldErrors.budget}</p>
          )}
        </div>

        {/* IMAGE UPLOAD */}
        <div>
          <label className="block font-medium text-gray-700 mb-1">
            Trip Image
          </label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => change("image", e.target.files?.[0])}
            className="text-sm"
          />
          <p className="text-gray-500 text-sm mt-1">
            Optional – replacing the existing trip image
          </p>
        </div>

        {/* BUTTONS */}
        <div className="flex justify-between pt-3">
          <button
            type="button"
            onClick={() => navigate(`/trips/${tripId}`)}
            className="px-4 py-2 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 transition"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="px-6 py-2 bg-primary text-white rounded-xl shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition font-medium"
          >
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}
