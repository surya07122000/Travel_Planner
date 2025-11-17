// src/components/ExpenseList.jsx
import React, { useEffect, useState } from "react";
import expenseService from "../services/expenseService";
import { Link } from "react-router-dom";

export default function ExpenseList({
  tripId,
  tripOwnerId,
  loggedUserId,
  isAdmin,
}) {
  const [list, setList] = useState([]);
  const [summary, setSummary] = useState(null);

  const canEdit = loggedUserId === tripOwnerId && !isAdmin;
  const canDelete = canEdit;

  const loadData = async () => {
    const expenses = await expenseService.getExpenses(tripId);
    const sum = await expenseService.getSummary(tripId);
    setList(expenses);
    setSummary(sum);
  };

  useEffect(() => {
    if (tripId) loadData();
  }, [tripId]);

  const remove = async (id) => {
    if (!window.confirm("Delete this expense?")) return;
    await expenseService.deleteExpense(tripId, id);
    loadData();
  };

  return (
    <div className="bg-white rounded-2xl shadow p-5">
      <div className="flex justify-between items-center mb-4">
        <h4 className="font-semibold text-lg">Expenses</h4>

        {canEdit && (
          <Link
            to={`/trips/${tripId}/expenses/new`}
            className="px-3 py-1 bg-primary text-white rounded-xl text-sm"
          >
            + Add
          </Link>
        )}
      </div>

      {/* CATEGORY SUMMARY */}
      {summary && (
        <div className="mb-5 bg-gray-50 p-4 rounded-xl">
          <h5 className="font-medium mb-2">By Category</h5>

          <ul className="text-sm text-gray-700 space-y-1">
            {Object.entries(summary.byCategory).map(([cat, amt]) => (
              <li key={cat} className="flex justify-between">
                <span>{cat}</span>
                <span>₹ {amt}</span>
              </li>
            ))}
          </ul>

          {/*  GRAND TOTAL ADDED HERE */}
          <div className="flex justify-between font-semibold text-gray-900 mt-3 pt-3 border-t">
            <span>Total Spent:</span>
            <span className="text-primary">₹ {summary.total}</span>
          </div>
          {/*  END */}
        </div>
      )}

      {/* EXPENSE LIST */}
      <ul className="space-y-3">
        {list.map((e) => (
          <li
            key={e.expenseId}
            className="p-3 bg-gray-50 rounded-xl flex justify-between items-center border"
          >
            <div>
              <div className="font-medium">{e.category}</div>
              <div className="text-gray-600 text-sm">₹ {e.amount}</div>

              <div className="text-xs text-gray-400">
                {e.expenseDate} • {e.note}
              </div>
            </div>

            <div className="flex gap-3 text-sm">
              {canEdit && (
                <Link
                  to={`/trips/${tripId}/expenses/${e.expenseId}/edit`}
                  className="text-blue-600"
                >
                  Edit
                </Link>
              )}

              {canDelete && (
                <button
                  onClick={() => remove(e.expenseId)}
                  className="text-red-600"
                >
                  Delete
                </button>
              )}
            </div>
          </li>
        ))}
      </ul>

      {list.length === 0 && (
        <div className="text-gray-500 mt-5 text-sm">No expenses yet.</div>
      )}
    </div>
  );
}
