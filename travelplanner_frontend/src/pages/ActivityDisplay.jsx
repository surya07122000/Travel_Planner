import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import activityService from "../services/activityService";
import tripService from "../services/tripService";

export default function ActivityDisplay() {
  const { tripId, activityId } = useParams();
  const navigate = useNavigate();

  const auth = useSelector((s) => s.auth);

  const [activity, setActivity] = useState(null);
  const [images, setImages] = useState([]);
  const [newImage, setNewImage] = useState(null);

  const [tripOwnerId, setTripOwnerId] = useState(null);

  const API = process.env.REACT_APP_API_URL;

  const isOwner =
    auth?.user?.userId && tripOwnerId && tripOwnerId === auth.user.userId;

  useEffect(() => {
    loadActivity();
    loadImages();
  }, [tripId, activityId]);

  const loadActivity = async () => {
  try {
    // Load activity list and find this activity
    const list = await activityService.getActivities(tripId);
    const found = list.find(a => (a.activityId || a.id) === Number(activityId));
    setActivity(found || null);

    // Extra validation: activity must exist
    if (!found) return;

    // Fetch the trip so we can get userId
    const trip = await tripService.getTrip(tripId);

    // TripDTO contains userId (the creator)
    if (trip?.userId) {
      setTripOwnerId(trip.userId);
    }

  } catch (err) {
    console.error("Error loading activity", err);
  }
};


  const loadImages = async () => {
    try {
      const imgs = await activityService.listActivityImages(tripId, activityId);
      setImages(imgs);
    } catch (err) {
      console.error("Error loading images", err);
    }
  };

  const uploadImage = async () => {
    if (!isOwner) return alert("You cannot upload images for this activity.");
    if (!newImage) return;

    const formData = new FormData();
    formData.append("file", newImage);

    try {
      await activityService.uploadActivityImage(tripId, activityId, formData);
      setNewImage(null);
      loadImages();
    } catch (err) {
      console.error("Upload failed", err);
      alert("Upload failed");
    }
  };

  const deleteActivity = async () => {
    if (!isOwner) return alert("You cannot delete this activity.");
    if (!window.confirm("Are you sure you want to delete this activity?")) return;

    try {
      await activityService.deleteActivity(tripId, activityId);
      navigate(`/trips/${tripId}`);
    } catch (err) {
      alert("Failed to delete activity");
    }
  };

  if (!activity)
    return (
      <div className="flex items-center justify-center h-[60vh] text-gray-500 text-lg">
        Loading activity...
      </div>
    );

  return (
    <div className="container mx-auto px-4 py-10">
      <div className="bg-white shadow-xl rounded-3xl p-8 border border-gray-100">

        {/* HEADER */}
        <div className="mb-6">
          <h1 className="text-4xl font-bold text-gray-900">{activity.title}</h1>
          <p className="mt-3 text-gray-600 text-lg leading-relaxed">
            {activity.description}
          </p>
          {activity.notes && (
            <p className="mt-1 text-gray-500 italic">{activity.notes}</p>
          )}

          <div className="mt-4 text-gray-700 text-sm bg-gray-50 px-4 py-3 rounded-xl border border-gray-200">
            <p><strong>Date:</strong> {activity.activityDate}</p>
            <p><strong>Time:</strong> {activity.startTime} – {activity.endTime}</p>
          </div>
        </div>

        <hr className="my-8" />

        {/* IMAGES SECTION */}
        <div>
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">Activity Images</h2>

          {/* NO IMAGES */}
          {images.length === 0 && (
            <p className="text-gray-500 italic mb-4">No images uploaded yet.</p>
          )}

          {/* IMAGE GRID */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
            {images.map((url, idx) => (
              <div
                key={idx}
                className="rounded-xl overflow-hidden shadow-md border border-gray-200"
              >
                <img
                  src={`${API}${url}`}
                  alt="activity"
                  className="h-44 w-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* UPLOAD IMAGE (Owner Only) */}
        {isOwner && (
          <div className="mt-8 bg-gray-50 p-5 rounded-2xl border border-gray-200">
            <label className="font-semibold text-gray-700 block mb-2">
              Upload New Image
            </label>

            <input
              type="file"
              onChange={(e) => setNewImage(e.target.files[0])}
              className="text-sm mb-3"
            />

            <button
              onClick={uploadImage}
              className="mt-2 px-5 py-2 bg-green-600 text-white rounded-xl shadow hover:bg-green-700 transition"
            >
              Upload
            </button>
          </div>
        )}

        <hr className="my-8" />

        {/* ACTION BUTTONS */}
        <div className="flex flex-wrap gap-4">

          {isOwner && (
            <Link
              to={`/trips/${tripId}/activities/${activityId}/edit`}
              className="px-6 py-2 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700 transition"
            >
              Edit Activity
            </Link>
          )}

          {isOwner && (
            <button
              onClick={deleteActivity}
              className="px-6 py-2 bg-red-600 text-white rounded-xl shadow hover:bg-red-700 transition"
            >
              Delete Activity
            </button>
          )}

          <Link
            to={`/trips/${tripId}`}
            className="px-6 py-2 bg-gray-300 text-black rounded-xl shadow hover:bg-gray-400 transition"
          >
            Back to Trip
          </Link>
        </div>

      </div>
    </div>
  );
}
