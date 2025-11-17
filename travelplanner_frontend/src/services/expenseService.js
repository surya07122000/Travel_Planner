// src/services/expenseService.js
import api from "./api";

const addExpense = (tripId, payload) =>
  api.post(`/api/trips/${tripId}/expenses`, payload).then(r => r.data);

const getExpenses = (tripId) =>
  api.get(`/api/trips/${tripId}/expenses`).then(r => r.data);

const getExpense = (tripId, expenseId) =>
  api.get(`/api/trips/${tripId}/expenses/${expenseId}`).then(r => r.data);

const updateExpense = (tripId, expenseId, payload) =>
  api.put(`/api/trips/${tripId}/expenses/${expenseId}`, payload).then(r => r.data);

const deleteExpense = (tripId, expenseId) =>
  api.delete(`/api/trips/${tripId}/expenses/${expenseId}`).then(r => r.data);

const getSummary = (tripId) =>
  api.get(`/api/trips/${tripId}/expenses/summary`).then(r => r.data);

export default {
  addExpense,
  getExpenses,
  getExpense,
  updateExpense,
  deleteExpense,
  getSummary
};
