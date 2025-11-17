// src/components/ActivityList.jsx
import React, { useEffect, useState, useRef } from "react";
import activityService from "../services/activityService";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";


export default function ActivityList({ tripId, tripOwnerId, loggedUserId, isAdmin }) {

  const navigate = useNavigate();
  const [activities, setActivities] = useState([]);
  const API = process.env.REACT_APP_API_URL;

  const imgRefs = useRef([]);

  const canEdit = loggedUserId === tripOwnerId && !isAdmin;
  const canDelete = (loggedUserId === tripOwnerId) && !isAdmin; // ⭐ admin & owner can delete

  const loadActivities = async () => {
    try {
      const acts = await activityService.getActivities(tripId);

      const actsWithImages = await Promise.all(
        acts.map(async (a) => {
          const id = a.activityId || a.id;
          try {
            const imgs = await activityService.listActivityImages(tripId, id);
            return {
              ...a,
              images: imgs,
              thumbnail: imgs.length > 0 ? `${API}${imgs[0]}` : null,
            };
          } catch {
            return { ...a, images: [], thumbnail: null };
          }
        })
      );

      setActivities(actsWithImages);
    } catch (e) {
      console.error("Failed to load activities", e);
    }
  };

  useEffect(() => {
    if (tripId) loadActivities();
  }, [tripId]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const img = entry.target;
            const dataSrc = img.getAttribute("data-src");

            if (dataSrc) {
              img.src = dataSrc;
              img.removeAttribute("data-src");
            }
            observer.unobserve(img);
          }
        });
      },
      { threshold: 0.2 }
    );

    imgRefs.current.forEach((img) => img && observer.observe(img));
    return () => observer.disconnect();
  }, [activities]);

  const deleteActivity = async (activityId) => {
    if (!canDelete) return;

    if (!window.confirm("Are you sure you want to delete this activity?")) return;

    try {
      await activityService.deleteActivity(tripId, activityId);
      setActivities((prev) =>
        prev.filter((a) => (a.activityId || a.id) !== activityId)
      );
    } catch (err) {
      alert("Failed to delete activity");
    }
  };

  return (
    <div className="bg-white p-4 rounded shadow">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Activities</h2>

        {/* Add button only for trip owner */}
        {canEdit && (
          <Link
            to={`/trips/${tripId}/activities/new`}
            className="px-3 py-1 bg-primary text-white rounded text-sm"
          >
            + Add
          </Link>
        )}
      </div>

      <ul className="space-y-4">
        {activities.map((a, idx) => {
          const id = a.activityId || a.id;

          return (
            
              <li
  key={id}
  onClick={() => navigate(`/trips/${tripId}/activities/${id}`)}
  className="p-3 rounded border flex gap-4 items-center hover:bg-gray-50 cursor-pointer"
>

              {/* IMAGE */}
              <div className="h-16 w-20 bg-gray-200 rounded overflow-hidden flex-shrink-0">
                {a.thumbnail ? (
                  <img
                    ref={(el) => (imgRefs.current[idx] = el)}
                    data-src={a.thumbnail}
                    alt={a.title}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                ) : (
                  <div className="h-full w-full flex items-center justify-center text-gray-400 text-xs">
                    No Image
                  </div>
                )}
              </div>

              <div className="flex-1">
                <div className="font-medium">{a.title}</div>
                <div className="text-sm text-gray-600">
                  {a.activityDate} • {a.startTime}–{a.endTime}
                </div>
              </div>

              {/* BUTTONS */}
              <div className="flex gap-3">
                {canEdit && (
                  <Link
                    to={`/trips/${tripId}/activities/${id}/edit`}
                    className="text-blue-600 text-sm"
                  >
                    Edit
                  </Link>
                )}

                {canDelete && (
                  <button
                    onClick={() => deleteActivity(id)}
                    className="text-red-600 text-sm"
                  >
                    Delete
                  </button>
                )}
              </div>
            </li>
          );
        })}
      </ul>

      {activities.length === 0 && (
        <div className="text-gray-500 mt-5 text-sm">No activities added yet.</div>
      )}
    </div>
  );
}
