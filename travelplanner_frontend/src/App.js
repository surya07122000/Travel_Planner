import './App.css';

/* === Required imports (ONLY the ones needed) === */
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import NavBar from './components/NavBar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Profile from './pages/Profile';
import UserDashboard from './pages/UserDashboard';
import AdminDashboard from './pages/AdminDashboard';
import TripPage from './pages/TripPage';
import CreateTrip from './pages/CreateTrip';
import SearchResults from './pages/SearchResults';
import PrivateRoute from './components/PrivateRoute';
import ActivityPage from './pages/ActivityPage';
import ExpensePage from './pages/ExpensePage';
import EditTrip from './pages/EditTrip';
import AdminLanding from './pages/AdminLandingPage';
import AdminUsers from './pages/AdminUsers';
import AdminTrips from './pages/AdminTrips';
import AdminPublicTrips from './pages/AdminPublicTrips';
import { ToastContainer } from 'react-toastify';
import ActivityDisplay from "./pages/ActivityDisplay";



function App() {
  return (
    <div className="App">
      <ToastContainer/>
      <NavBar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/search" element={<SearchResults />} />
        <Route path="/trips/:id" element={<TripPage />} />

        <Route path="/dashboard" element={<PrivateRoute><UserDashboard /></PrivateRoute>} />
        <Route path="/admin" element={<PrivateRoute roles={['ADMIN']}><AdminDashboard /></PrivateRoute>} />
        <Route path="/create" element={<PrivateRoute><CreateTrip /></PrivateRoute>} />
        <Route path="/trips/:tripId/edit" element={<PrivateRoute><EditTrip /></PrivateRoute>} />
        <Route path="/profile" element={<PrivateRoute><Profile /></PrivateRoute>} />
        {/* Activity create */}
        <Route path="/trips/:tripId/activities/new" element={<ActivityPage />} />

        {/* Activity edit */}
        <Route path="/trips/:tripId/activities/:activityId/edit" element={<ActivityPage />} />

        {/* Expense create */}
        <Route path="/trips/:tripId/expenses/new" element={<ExpensePage />} />

        {/* Expense edit */}
        <Route path="/trips/:tripId/expenses/:expenseId/edit" element={<ExpensePage />} />

        <Route path="/adminlanding" element={<AdminLanding />} />

      <Route path="/admin/dashboard" element={<AdminDashboard />} />
      <Route path="/admin/users" element={<AdminUsers />} />
      <Route path="/admin/trips" element={<AdminTrips />} />
      <Route path="/admin/public-trips" element={<AdminPublicTrips />} />
      <Route path="/admin/profile" element={<PrivateRoute roles={['ADMIN']}><Profile /></PrivateRoute>} />
      <Route path="/trips/:tripId/activities/:activityId" element={<ActivityDisplay />} />




      </Routes>

      <Footer />

    </div>
  );
}

export default App;
