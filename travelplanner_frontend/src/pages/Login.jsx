// src/pages/Login.jsx
import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { signin } from "../redux/authSlice";
import { useNavigate } from "react-router-dom";
import { FiUser, FiLock, FiEye, FiEyeOff } from "react-icons/fi";
import {toast} from "react-toastify";

export default function Login() {
  const [form, setForm] = useState({ usernameOrEmail: "", password: "" });
  const [fieldErrors, setFieldErrors] = useState({});
  const [showPass, setShowPass] = useState(false);

  const dispatch = useDispatch();
  const nav = useNavigate();

  const validate = () => {
    const errs = {};
    if (!form.usernameOrEmail || !form.usernameOrEmail.trim()) {
      errs.usernameOrEmail = "Username or email is required.";
    }
    if (!form.password || !form.password.trim()) {
      errs.password = "Password is required.";
    }
    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const submit = async (e) => {
    e.preventDefault();
    setFieldErrors({});
    if (!validate()) return;

    try {
      const data = await dispatch(signin(form)).unwrap();

      const isAdmin =
        data?.roles?.includes("ADMIN") ||
        data?.roles?.includes("ROLE_ADMIN") ||
        (Array.isArray(data?.roles) && data.roles.some(r => r.toLowerCase() === "role_admin"));

      if (isAdmin) return nav("/adminlanding");

      nav("/");
    } catch (e) {
      // ⭐ IMPROVED ERROR HANDLING (for wrong credentials)
      const msg =
        "Invalid username or password";

      toast.error(msg);
      
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">

      {/* HEADER IMAGE */}
      <div className="w-full h-48 bg-center bg-cover"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1500&q=80')",
        }}
      >
        <div className="w-full h-full bg-black/40 flex items-center justify-center">
          <h1 className="text-3xl md:text-4xl text-white font-bold tracking-wide">
            Welcome Back
          </h1>
        </div>
      </div>

      {/* LOGIN CARD */}
      <div className="max-w-md mx-auto -mt-16 bg-white shadow-xl rounded-2xl p-8 w-[90%]">
        <h2 className="text-xl font-semibold mb-6 text-gray-800">
          Sign in to your account
        </h2>

        <form onSubmit={submit} className="space-y-4">

          {/* USERNAME / EMAIL FIELD */}
          <div className="relative">
            <FiUser className="absolute left-3 top-3.5 text-gray-400 text-lg" />
            <input
              className="w-full pl-10 pr-3 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-1 focus:ring-blue-200 transition"
              placeholder="Username or Email"
              value={form.usernameOrEmail}
              onChange={(e) =>
                setForm({ ...form, usernameOrEmail: e.target.value })
              }
            />
            {/* helper / validation message */}
            {fieldErrors.usernameOrEmail ? (
              <div className="mt-1 text-sm text-red-600">{fieldErrors.usernameOrEmail}</div>
            ) : (
              <div className="mt-1 text-sm text-gray-400">Enter username or registered email</div>
            )}
          </div>

          {/* PASSWORD FIELD */}
          <div className="relative">
            <FiLock className="absolute left-3 top-3.5 text-gray-400 text-lg" />

            <input
              type={showPass ? "text" : "password"}
              className="w-full pl-10 pr-10 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-1 focus:ring-blue-200 transition"
              placeholder="Password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />

            <button
              type="button"
              onClick={() => setShowPass(!showPass)}
              className="absolute right-3 top-3 text-gray-500"
            >
              {showPass ? <FiEyeOff /> : <FiEye />}
            </button>

            {/* helper / validation message */}
            {fieldErrors.password ? (
              <div className="mt-1 text-sm text-red-600">{fieldErrors.password}</div>
            ) : (
              <div className="mt-1 text-sm text-gray-400">Your account password</div>
            )}
          </div>

          {/* SUBMIT */}
          <button
            type="submit"
            className="w-full py-2 bg-blue-600 hover:bg-blue-700 transition text-white font-medium rounded-lg shadow"
          >
            Sign in
          </button>
        </form>

        {/* SIGNUP LINK */}
        <div className="text-center mt-6 text-sm text-gray-600">
          Don’t have an account?{" "}
          <span
            onClick={() => nav("/signup")}
            className="text-blue-600 font-medium cursor-pointer hover:underline"
          >
            Sign up
          </span>
        </div>
      </div>
    </div>
  );
}
