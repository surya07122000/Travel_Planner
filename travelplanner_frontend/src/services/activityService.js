// src/services/activityService.js
import api from './api';

const addActivity = (tripId, payload) =>
  api.post(`/api/trips/${tripId}/activities`, payload).then(r => r.data);

const getActivities = (tripId) =>
  api.get(`/api/trips/${tripId}/activities/allactivities`).then(r => r.data);

const updateActivity = (tripId, activityId, payload) =>
  api.put(`/api/trips/${tripId}/activities/${activityId}`, payload).then(r => r.data);

const deleteActivity = (tripId, activityId) =>
  api.delete(`/api/trips/${tripId}/activities/${activityId}`).then(r => r.data);

// ⭐ UPDATED — no destination param needed
const uploadActivityImage = (tripId, activityId, formData) =>
  api.post(`/api/trips/${tripId}/activities/${activityId}/images`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  }).then(r => r.data);

const listActivityImages = (tripId, activityId) =>
  api.get(`/api/trips/${tripId}/activities/${activityId}/images`).then(r => r.data);

export default {
  addActivity,
  getActivities,
  updateActivity,
  deleteActivity,
  uploadActivityImage,
  listActivityImages,
};
