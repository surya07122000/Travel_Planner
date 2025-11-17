// src/pages/Signup.jsx
import React, { useState } from 'react';
import authService from '../services/authService';
import { useNavigate, Link } from 'react-router-dom';
import { FiMail, FiUser, FiLock } from "react-icons/fi";
import toast from "react-hot-toast";

export default function Signup() {
  const [form, setForm] = useState({ username: '', email: '', password: '' });
  const [fieldErrors, setFieldErrors] = useState({});
  const [msg, setMsg] = useState(null);
  const nav = useNavigate();

  const validate = () => {
    const errs = {};
    if (!form.username || form.username.trim().length < 3) {
      errs.username = "Username must be at least 3 characters.";
    }
    if (!form.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      errs.email = "Please enter a valid email address.";
    }
    if (!form.password || form.password.length < 6) {
      errs.password = "Password must be at least 6 characters.";
    }
    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const submit = async (e) => {
    e.preventDefault();
    setFieldErrors({});
    setMsg(null);

    if (!validate()) return;

    try {
      await authService.signup(form);
      setMsg("Signup successful! Redirecting...");
      setTimeout(() => nav("/login"), 1200);
    } catch (e) {
      // backend errors -> toast
      const serverMsg = e?.response?.data?.message || e?.message || "Signup failed";
      toast.error(serverMsg);
      // handle duplicate username/email inline feedback if server sends something recognizable
      if (serverMsg.toLowerCase().includes("username")) {
        setFieldErrors(prev => ({ ...prev, username: serverMsg }));
      } else if (serverMsg.toLowerCase().includes("email")) {
        setFieldErrors(prev => ({ ...prev, email: serverMsg }));
      } else {
        setMsg(serverMsg); // also show text under form (non-blocking)
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">

      {/* NEW UNIQUE SIGNUP IMAGE */}
      <div
        className="w-full h-48 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1502920514313-52581002a659?auto=format&fit=crop&w=1400&q=80')",
        }}
      >
        <div className="w-full h-full bg-black/30 flex items-center justify-center">
          <h1 className="text-3xl md:text-4xl text-white font-bold tracking-wide drop-shadow-md">
            Join TravelPlanner
          </h1>
        </div>
      </div>

      {/* SIGNUP FORM CARD */}
      <div className="max-w-md mx-auto -mt-20 w-[90%] bg-white rounded-2xl shadow-xl p-8 animate-fadeIn">
        
        <h2 className="text-2xl font-bold text-center mb-2 text-gray-800">
          Create Your Account
        </h2>

        <p className="text-center text-gray-500 mb-6">
          Start planning unforgettable adventures ✈️
        </p>

        <form onSubmit={submit} className="space-y-5">

          {/* USERNAME */}
          <div className="relative">
            <FiUser className="absolute left-3 top-3.5 text-gray-400" />
            <input
              className="w-full pl-10 pr-3 py-3 border rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-200 transition"
              placeholder="Username"
              value={form.username}
              onChange={e => setForm({ ...form, username: e.target.value })}
            />
            {fieldErrors.username ? (
              <div className="mt-1 text-sm text-red-600">{fieldErrors.username}</div>
            ) : (
              <div className="mt-1 text-sm text-gray-400">Choose a unique display name (min 3 chars)</div>
            )}
          </div>

          {/* EMAIL */}
          <div className="relative">
            <FiMail className="absolute left-3 top-3.5 text-gray-400" />
            <input
              className="w-full pl-10 pr-3 py-3 border rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-200 transition"
              placeholder="Email"
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
            />
            {fieldErrors.email ? (
              <div className="mt-1 text-sm text-red-600">{fieldErrors.email}</div>
            ) : (
              <div className="mt-1 text-sm text-gray-400">We'll send trip updates to this email</div>
            )}
          </div>

          {/* PASSWORD */}
          <div className="relative">
            <FiLock className="absolute left-3 top-3.5 text-gray-400" />
            <input
              type="password"
              className="w-full pl-10 pr-3 py-3 border rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-200 transition"
              placeholder="Password"
              value={form.password}
              onChange={e => setForm({ ...form, password: e.target.value })}
            />
            {fieldErrors.password ? (
              <div className="mt-1 text-sm text-red-600">{fieldErrors.password}</div>
            ) : (
              <div className="mt-1 text-sm text-gray-400">Minimum 6 characters</div>
            )}
          </div>

          {/* BUTTON */}
          <button className="w-full py-3 bg-blue-600 text-white rounded-xl text-lg font-semibold shadow hover:bg-blue-700 transition">
            Create Account
          </button>

          {/* MESSAGE */}
          {msg && (
            <div className={`text-center mt-2 text-sm ${msg.includes("successful") ? "text-green-600" : "text-red-600"}`}>
              {msg}
            </div>
          )}
        </form>

        {/* FOOTER */}
        <div className="text-center mt-6 text-sm">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-600 font-medium hover:underline">
            Log in
          </Link>
        </div>
      </div>
    </div>
  );
}
