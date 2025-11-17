import React, { useEffect, useState } from "react";
import authService from "../services/authService";

export default function Profile() {
  const [user, setUser] = useState(null);

  const [oldPass, setOldPass] = useState("");
  const [newPass, setNewPass] = useState("");
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");
  const [showPassForm, setShowPassForm] = useState(false);

  useEffect(() => {
    authService.getUser().then(setUser).catch(() => {});
  }, []);

  // ⭐ Auto-hide success message
  useEffect(() => {
    if (msg) {
      const timer = setTimeout(() => setMsg(""), 3000);
      return () => clearTimeout(timer);
    }
  }, [msg]);

  const changePassword = async (e) => {
    e.preventDefault();
    setMsg("");
    setError("");

    try {
      const res = await authService.changePassword(oldPass, newPass);
      setMsg(res.message || "Password updated successfully!");
      setOldPass("");
      setNewPass("");
      setShowPassForm(false);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to change password");
    }
  };

  if (!user)
    return <p className="p-5 text-gray-600">Loading profile...</p>;

  const isAdmin = user.roles?.includes("ROLE_ADMIN");

  const initials = user.username
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">

      {/* HEADER CARD */}
      <div className="bg-white shadow-lg rounded-2xl p-6 flex items-center gap-5 border border-gray-100">
        <div className="w-20 h-20 rounded-full bg-primary text-white text-3xl flex items-center justify-center font-bold shadow-md">
          {initials}
        </div>

        <div>
          <h2 className="text-3xl font-bold text-gray-800 flex items-center gap-3">
            {user.username}

            {/* ⭐ Updated ADMIN Badge (no red color) */}
            {isAdmin && (
              <span className="text-xs px-3 py-1 bg-blue-100 text-blue-700 rounded-full font-semibold border border-blue-200">
                ADMIN
              </span>
            )}
          </h2>

          <p className="text-gray-500 mt-1">{user.email}</p>
        </div>
      </div>

      {/* INFO BLOCK */}
      <div className="mt-8 bg-white shadow rounded-2xl p-6 border border-gray-100">
        <h3 className="text-xl font-semibold mb-5 text-gray-800">
          Account Information
        </h3>

        <div className="space-y-3">
          <div className="flex justify-between">
            <span className="text-gray-500">Username</span>
            <span className="font-medium text-gray-800">{user.username}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-500">Email</span>
            <span className="font-medium text-gray-800">{user.email}</span>
          </div>

          {/* ROLES DISPLAY */}
          <div className="flex justify-between">
            <span className="text-gray-500">Roles</span>
            <div className="flex gap-2">
              {user.roles?.map((r) => (
                <span
                  key={r}
                  className="px-3 py-1 bg-gray-200 text-gray-700 text-xs rounded-full shadow-sm"
                >
                  {r.replace("ROLE_", "")}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ADMIN EXTRA BLOCK */}
      {isAdmin && (
        <div className="mt-8 bg-white shadow rounded-2xl p-6 border border-gray-100">

          {/* ⭐ Updated title */}
          <h3 className="text-xl font-semibold mb-5 text-gray-800">
            Admin Details
          </h3>

          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-500">User ID</span>
              <span className="font-medium text-gray-800">{user.userId}</span>
            </div>

            {/* ⭐ Removed Account Created Field */}

            <div className="flex justify-between">
              <span className="text-gray-500">Status</span>
              <span className="font-medium text-green-700">Active</span>
            </div>
          </div>
        </div>
      )}

      {/* PASSWORD BLOCK */}
      <div className="mt-8 bg-white shadow rounded-2xl p-6 border border-gray-100">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-semibold text-gray-800">Password</h3>

          {!showPassForm && (
            <button
              onClick={() => setShowPassForm(true)}
              className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium shadow hover:bg-primary/90 transition"
            >
              Change Password
            </button>
          )}
        </div>

        {/* ALERTS */}
        {msg && (
          <p className="mt-4 bg-green-100 text-green-700 px-4 py-2 rounded-lg">
            {msg}
          </p>
        )}
        {error && (
          <p className="mt-4 bg-red-100 text-red-700 px-4 py-2 rounded-lg">
            {error}
          </p>
        )}

        {/* PASSWORD FORM */}
        {showPassForm && (
          <form onSubmit={changePassword} className="mt-6 space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Old Password
              </label>
              <input
                type="password"
                className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary/40 focus:border-primary transition"
                value={oldPass}
                onChange={(e) => setOldPass(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                New Password
              </label>
              <input
                type="password"
                className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary/40 focus:border-primary transition"
                value={newPass}
                onChange={(e) => setNewPass(e.target.value)}
                required
              />
            </div>

            <div className="flex gap-4">
              <button
                type="submit"
                className="px-5 py-2 bg-primary text-white rounded-lg font-medium shadow hover:bg-primary/90 transition"
              >
                Update Password
              </button>

              <button
                type="button"
                onClick={() => {
                  setShowPassForm(false);
                  setOldPass("");
                  setNewPass("");
                }}
                className="px-5 py-2 bg-gray-200 text-gray-800 rounded-lg font-medium shadow hover:bg-gray-300 transition"
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>

    </div>
  );
}
