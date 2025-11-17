// src/pages/ExpensePage.jsx
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import DatePicker from "react-datepicker";
import { parseISO } from "date-fns";
import expenseService from "../services/expenseService";
import tripService from "../services/tripService";
import toast from "react-hot-toast";

export default function ExpensePage() {
  const { tripId, expenseId } = useParams();
  const navigate = useNavigate();

  const [trip, setTrip] = useState(null);
  const [fieldErrors, setFieldErrors] = useState({});

  const [form, setForm] = useState({
    amount: "",
    category: "",
    expenseDate: "",
    note: "",
  });

  const categories = [
    "Food",
    "Travel",
    "Stay",
    "Shopping",
    "Miscellaneous",
    "Other",
  ];

  useEffect(() => {
    tripService.getTrip(tripId).then(setTrip).catch(() => {});
  }, [tripId]);

  useEffect(() => {
    if (expenseId) {
      expenseService
        .getExpense(tripId, expenseId)
        .then((e) => {
          setForm({
            amount: e.amount ?? "",
            category: e.category ?? "",
            expenseDate: e.expenseDate ? parseISO(e.expenseDate) : null,
            note: e.note ?? "",
          });
        })
        .catch(() => {});
    }
  }, [tripId, expenseId]);

  const validate = () => {
    const errs = {};
    if (!form.amount || Number(form.amount) <= 0)
      errs.amount = "Amount must be greater than 0";

    if (!form.category)
      errs.category = "Category is required";

    if (!form.expenseDate)
      errs.expenseDate = "Select a valid date";

    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    const payload = {
      tripId: Number(tripId),
      amount: form.amount,
      category: form.category,
      expenseDate: form.expenseDate.toISOString().split("T")[0],
      note: form.note,
    };

    try {
      if (expenseId) {
        await expenseService.updateExpense(tripId, expenseId, payload);
      } else {
        await expenseService.addExpense(tripId, payload);
      }

      navigate(`/trips/${tripId}`);
    } catch (err) {
      toast.error("Failed to save expense");
    }
  };

  if (!trip) return <div className="p-6 text-gray-600">Loading...</div>;

  const minDate = parseISO(trip.startDate);
  const maxDate = parseISO(trip.endDate);

  return (
    <div className="flex justify-center mt-10 px-4">
      <div className="w-full max-w-xl bg-white shadow-xl rounded-2xl p-8 animate-fadeIn">
        <h2 className="text-3xl font-semibold text-gray-800 mb-6 text-center">
          {expenseId ? "Edit Expense" : "Add Expense"}
        </h2>

        <form onSubmit={submit} className="space-y-6">

          {/* AMOUNT */}
          <div>
            <label className="block text-sm font-medium mb-1">Amount</label>
            <input
              type="number"
              value={form.amount}
              onChange={(e) => setForm({ ...form, amount: e.target.value })}
              className="w-full p-3 border rounded-xl"
              placeholder="Enter amount"
            />
            {fieldErrors.amount && <p className="text-red-600 text-sm">{fieldErrors.amount}</p>}
          </div>

          {/* CATEGORY */}
          <div>
            <label className="block text-sm font-medium mb-1">Category</label>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="w-full p-3 border rounded-xl"
            >
              <option value="">Choose category</option>
              {categories.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            {fieldErrors.category && <p className="text-red-600 text-sm">{fieldErrors.category}</p>}
          </div>

          {/* DATE PICKER */}
          <div>
            <label className="block text-sm font-medium mb-1">Expense Date</label>
            <DatePicker
              selected={form.expenseDate}
              onChange={(date) => setForm({ ...form, expenseDate: date })}
              minDate={minDate}
              maxDate={maxDate}
              placeholderText="MM/DD/YYYY"
              dateFormat="MM/dd/yyyy"
              className="w-full p-3 border rounded-xl"
            />
            {fieldErrors.expenseDate && <p className="text-red-600 text-sm">{fieldErrors.expenseDate}</p>}
          </div>

          {/* NOTE */}
          <div>
            <label className="block text-sm font-medium mb-1">Notes</label>
            <textarea
              placeholder="Optional notes..."
              value={form.note}
              onChange={(e) => setForm({ ...form, note: e.target.value })}
              className="w-full p-3 border rounded-xl"
              rows={3}
            />
          </div>

          {/* BUTTONS */}
          <div className="flex justify-between mt-6">
            <button
              type="button"
              onClick={() => navigate(`/trips/${tripId}`)}
              className="px-5 py-2 bg-gray-200 rounded-xl hover:bg-gray-300"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-5 py-2 bg-primary text-white rounded-xl shadow hover:bg-primary/90"
            >
              Save Expense
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
