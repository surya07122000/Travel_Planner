// src/pages/ActivityPage.jsx
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import activityService from "../services/activityService";
import tripService from "../services/tripService";
import toast from "react-hot-toast";

export default function ActivityPage() {
  const { tripId, activityId } = useParams();
  const navigate = useNavigate();

  const [trip, setTrip] = useState(null);
  const [images, setImages] = useState([]);
  const [files, setFiles] = useState([]);
  const [validationError, setValidationError] = useState("");

  const [activity, setActivity] = useState({
    title: "",
    location: "",
    date: "",
    startTime: "",
    endTime: "",
    notes: "",
  });

  const API = process.env.REACT_APP_API_URL;

  useEffect(() => {
    if (!tripId) return;

    tripService.getTrip(tripId).then((t) => setTrip(t));

    if (activityId) {
      activityService.getActivities(tripId).then((arr) => {
        const found = arr.find(
          (a) => (a.activityId || a.id).toString() === activityId.toString()
        );

        if (found) {
          setActivity({
            title: found.title || "",
            location: found.location || "",
            date: found.activityDate || "",
            startTime: found.startTime || "",
            endTime: found.endTime || "",
            notes: found.notes || "",
          });
        }
      });

      activityService
        .listActivityImages(tripId, activityId)
        .then(setImages)
        .catch(() => {});
    }
  }, [tripId, activityId]);

  const validate = () => {
    if (!activity.title.trim()) {
      setValidationError("Activity title is required.");
      return false;
    }

    if (!activity.date) {
      setValidationError("Please select a valid date.");
      return false;
    }

    const tripStart = new Date(trip.startDate);
    const tripEnd = new Date(trip.endDate);
    const chosen = new Date(activity.date);

    if (chosen < tripStart || chosen > tripEnd) {
      setValidationError(
        `Date must be between ${trip.startDate} and ${trip.endDate}.`
      );
      return false;
    }

    if (activity.startTime && activity.endTime) {
      if (activity.endTime <= activity.startTime) {
        setValidationError("End time must be AFTER start time.");
        return false;
      }
    }

    setValidationError("");
    return true;
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    const payload = {
      activityId: activityId ? Number(activityId) : null,
      tripId: Number(tripId),
      title: activity.title,
      location: activity.location,
      activityDate: activity.date,
      startTime: activity.startTime,
      endTime: activity.endTime,
      notes: activity.notes,
    };

    try {
      let saved;
      if (activityId) {
        saved = await activityService.updateActivity(tripId, activityId, payload);
      } else {
        saved = await activityService.addActivity(tripId, payload);
      }

      const finalActivityId = activityId || saved.activityId || saved.id;

      if (files.length > 0) {
        for (let f of files) {
          const fd = new FormData();
          fd.append("file", f);
          await activityService.uploadActivityImage(
            tripId,
            finalActivityId,
            fd
          );
        }
      }

      navigate(`/trips/${tripId}`);
    } catch (err) {
      toast.error("Failed to save activity.");
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      
      {/* HEADER */}
      <h2 className="text-3xl font-bold text-gray-800 mb-6 tracking-tight">
        {activityId ? "Edit Activity" : "Create Activity"}
      </h2>

      {/* VALIDATION ERROR */}
      {validationError && (
        <div className="mb-5 p-4 rounded-xl bg-red-100 text-red-700 border border-red-200 shadow-sm text-sm">
          {validationError}
        </div>
      )}

      {/* FORM */}
      <form
        onSubmit={submit}
        className="bg-white/90 backdrop-blur-lg p-6 rounded-2xl shadow-lg border border-gray-100 space-y-5"
      >
        {/* Title */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Activity Title
          </label>
          <input
            required
            placeholder="e.g. Scuba Diving"
            value={activity.title}
            onChange={(e) => setActivity({ ...activity, title: e.target.value })}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:ring-2 focus:ring-primary/40 outline-none transition"
          />
        </div>

        {/* Location */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Location
          </label>
          <input
            placeholder="e.g. Baga Beach"
            value={activity.location}
            onChange={(e) => setActivity({ ...activity, location: e.target.value })}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:ring-2 focus:ring-primary/40 outline-none transition"
          />
        </div>

        {/* Date + Time */}
        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Date
            </label>
            <input
              type="date"
              required
              min={trip?.startDate}
              max={trip?.endDate}
              value={activity.date}
              onChange={(e) => setActivity({ ...activity, date: e.target.value })}
              className="w-full px-3 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:ring-2 focus:ring-primary/40 outline-none transition"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Start Time
            </label>
            <input
              type="time"
              value={activity.startTime}
              onChange={(e) =>
                setActivity({ ...activity, startTime: e.target.value })
              }
              className="w-full px-3 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:ring-2 focus:ring-primary/40 outline-none transition"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              End Time
            </label>
            <input
              type="time"
              value={activity.endTime}
              onChange={(e) =>
                setActivity({ ...activity, endTime: e.target.value })
              }
              className="w-full px-3 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:ring-2 focus:ring-primary/40 outline-none transition"
            />
          </div>
        </div>

        {/* Notes */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Notes
          </label>
          <textarea
            placeholder="Additional details..."
            value={activity.notes}
            onChange={(e) => setActivity({ ...activity, notes: e.target.value })}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 h-28 focus:ring-2 focus:ring-primary/40 outline-none transition"
          />
        </div>

        {/* Upload */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Upload Images
          </label>
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={(e) => setFiles([...e.target.files])}
            className="text-sm"
          />
        </div>

        {/* Existing Images */}
        {activityId && images.length > 0 && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Existing Images
            </label>
            <div className="grid grid-cols-3 gap-3">
              {images.map((img, idx) => (
                <img
                  key={idx}
                  src={`${API}${img}`}
                  className="h-24 w-full object-cover rounded-xl shadow border border-gray-200"
                  alt="activity"
                />
              ))}
            </div>
          </div>
        )}

        {/* Buttons */}
        <div className="flex justify-between pt-4">
          <button
            type="button"
            onClick={() => navigate(`/trips/${tripId}`)}
            className="px-4 py-2 rounded-xl bg-gray-200 text-gray-700 hover:bg-gray-300 transition"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="px-6 py-2 rounded-xl bg-primary text-white font-medium shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition"
          >
            {activityId ? "Save Changes" : "Create Activity"}
          </button>
        </div>
      </form>
    </div>
  );
}
