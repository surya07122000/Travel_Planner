// src/services/adminService.js
import api from "./api";

const adminService = {

  // ---------- USERS ----------
  getUsers: () => api.get("/api/admin/users").then(r => r.data),

  getUser: (userId) =>
    api.get(`/api/admin/users/${userId}`).then(r => r.data),

  activateUser: (userId) =>
    api.put(`/api/admin/users/${userId}/activate`).then(r => r.data),

  deactivateUser: (userId) =>
    api.put(`/api/admin/users/${userId}/deactivate`).then(r => r.data),

  deleteUser: (userId) =>
    api.delete(`/api/admin/users/${userId}`).then(r => r.data),


  // ---------- TRIPS ----------
  getAllTrips: () =>
    api.get("/api/admin/trips").then(r => r.data),

  flagTrip: (tripId) =>
    api.put(`/api/admin/trips/${tripId}/flag`).then(r => r.data),

  unflagTrip: (tripId) =>
    api.put(`/api/admin/trips/${tripId}/unflag`).then(r => r.data),

  deleteTrip: (tripId) =>
    api.delete(`/api/admin/trips/${tripId}`).then(r => r.data),
};

export default adminService;
