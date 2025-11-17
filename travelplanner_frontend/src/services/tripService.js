// src/services/tripService.js
import api from './api';

const createTrip = (trip) =>
  api.post('/api/trips/createtrips', trip).then(r => r.data);

const getTrip = (tripId) =>
  api.get(`/api/trips/${tripId}`).then(r => r.data);

const updateTrip = (tripId, trip) =>
  api.put(`/api/trips/${tripId}`, trip).then(r => r.data);

const deleteTrip = (tripId) =>
  api.delete(`/api/trips/${tripId}`).then(r => r.data);

const userTrips = (userId, page = 0, size = 10) =>
  api.get(`/api/trips/user/${userId}?page=${page}&size=${size}`).then(r => r.data);

const searchTrips = (q) =>
  api.get(`/api/trips/search?q=${encodeURIComponent(q)}`).then(r => r.data);

// FIXED: default days must not be 0 → backend expects > 0
const prefillSuggestions = (tripId, days = 3) =>
  api.get(`/api/trips/${tripId}/prefill-suggestions?days=${days}`).then(r => r.data);

const uploadTripImage = (tripId, destination, fileFormData) =>
  api.post(
    `/api/trips/${tripId}/upload-image?destination=${destination}`,
    fileFormData,
    { headers: { 'Content-Type': 'multipart/form-data' } }
  ).then(r => r.data);

// NEW — returns all unflagged trips
const getUnflaggedTrips = () =>
  api.get("/api/trips/unflagged").then(r => r.data);

// NEW — returns list of { destination, count }
const getTopDestinations = () =>
  api.get("/api/trips/top-destinations").then(r => r.data);

export default {
  createTrip,
  getTrip,
  updateTrip,
  deleteTrip,
  userTrips,
  searchTrips,
  prefillSuggestions,
  uploadTripImage,
  getUnflaggedTrips,
  getTopDestinations
};
