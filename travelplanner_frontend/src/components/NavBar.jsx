// src/components/Navbar.jsx

import { FiSearch, FiUser } from "react-icons/fi";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../redux/authSlice";
import React, { useState } from "react";

// ⭐ Import your custom TravelPlanner logo
import Logo from "../assests/logo.png";

export default function Navbar() {
  const auth = useSelector((s) => s.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const isAdmin =
    auth?.user?.roles?.includes("ROLE_ADMIN") ||
    auth?.user?.roles?.includes("ADMIN");

  const initials = auth?.user?.username?.slice(0, 2).toUpperCase();

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) {
      const temp = search;
      setSearch("");
      navigate(`/search?q=${encodeURIComponent(temp)}`);
    }
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <nav className="w-full bg-white/90 backdrop-blur-md shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex items-center justify-between h-16">

          {/* LOGO SECTION */}
          <div
            className="flex items-center gap-3 cursor-pointer"
            onClick={() => navigate(isAdmin ? "/adminlanding" : "/")}
          >
            {/* NEW LOGO */}
            <img
              src={Logo}
              alt="TravelPlanner Logo"
              className="h-10 w-auto object-contain drop-shadow-sm"
            />

            {/* LOGO TEXT */}
            <div className="hidden sm:flex flex-col leading-tight">
              <span className="text-xl font-bold text-gray-800 -mb-1 tracking-tight">
                TravelPlanner
              </span>
              <span className="text-xs text-gray-500">
                Plan. Explore. Discover.
              </span>
            </div>
          </div>

          {/* SEARCH BAR (Users only) */}
          {!isAdmin && auth.user && (
            <form
              onSubmit={handleSearch}
              className="hidden md:flex items-center w-1/3 bg-gray-100 rounded-full shadow-inner overflow-hidden"
            >
              <input
                type="text"
                placeholder="Search trips or destinations..."
                className="flex-grow px-4 py-2 bg-transparent text-sm outline-none"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <button className="px-4 py-2 bg-indigo-600 text-white flex items-center justify-center hover:bg-indigo-700 transition">
                <FiSearch size={18} />
              </button>
            </form>
          )}

          {/* RIGHT SIDE */}
          <div className="flex items-center gap-3">

            {auth.user ? (
              <>
                {!isAdmin && (
                  <Link
                    to="/dashboard"
                    className="text-sm font-medium text-gray-700 hover:text-indigo-600 transition"
                  >
                    My Trips
                  </Link>
                )}

                {isAdmin && (
                  <Link
                    to="/adminlanding"
                    className="px-3 py-1 bg-indigo-600 text-white rounded-full text-sm shadow hover:bg-indigo-700 transition"
                  >
                    Admin Panel
                  </Link>
                )}

                {isAdmin ? (
                  <button
                    onClick={() => navigate("/admin/profile")}
                    className="w-9 h-9 rounded-full bg-indigo-600 text-white flex items-center justify-center font-semibold shadow hover:bg-indigo-700 transition"
                  >
                    {initials || "AD"}
                  </button>
                ) : (
                  <button
                    onClick={() => navigate("/profile")}
                    className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center shadow-sm transition"
                  >
                    <FiUser className="text-gray-700" />
                  </button>
                )}

                <button
                  onClick={handleLogout}
                  className="text-sm px-4 py-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition shadow"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-sm text-gray-700 hover:text-indigo-600 transition"
                >
                  Login
                </Link>

                <Link
                  to="/signup"
                  className="px-3 py-1 bg-indigo-600 text-white rounded-full text-sm shadow hover:bg-indigo-700 transition"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
