"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import './admin.css';
import { useUser } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';

import PackageManagementComponent from './components/PackageManagementComponent';

function Dashboard() {
  const { user } = useUser();

  return (
    <div className="admin">
      <h2>Admin Dashboard</h2>
      {user && <p>Welcome back, <span className="bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent font-extrabold">
      {user.firstName}!
    </span></p>}
      <p>Here you can manage users, packages, and view analytics.</p>
    </div>
  );
}

function UserManagement() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchBookings() {
      try {
        const response = await fetch('/api/groupbookings');
        if (!response.ok) throw new Error('Failed to fetch group bookings');
        const data = await response.json();
        setBookings(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchBookings();
  }, []);

  return (
    <div>
      <h2>User Management</h2>
      {loading && <p>Loading confirmed group bookings...</p>}
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}
      {!loading && !error && bookings.length === 0 && <p>No confirmed group bookings found.</p>}
      {!loading && !error && bookings.length > 0 && (
        <table className="booking-table">
          <thead>
            <tr>
              <th>Booking ID</th>
              <th>Group ID</th>
              <th>Package ID</th>
              <th>Booking Date</th>
              <th>Travel Date</th>
              <th>Return Date</th>
              <th>Total Amount</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((booking) => (
              <tr key={booking.BookingID}>
                <td>{booking.BookingID}</td>
                <td>{booking.GroupID}</td>
                <td>{booking.PackageID}</td>
                <td>{new Date(booking.BookingDate).toLocaleDateString()}</td>
                <td>{new Date(booking.TravelDate).toLocaleDateString()}</td>
                <td>{booking.ReturnDate ? new Date(booking.ReturnDate).toLocaleDateString() : 'N/A'}</td>
                <td>{booking.TotalAmount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

function PackageManagement() {
  return <PackageManagementComponent />;
}

export default function AdminPage() {
  const { user, isSignedIn } = useUser();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("dashboard");
  const [isAuthorized, setIsAuthorized] = useState(null); // null = pending, true/false = resolved

  useEffect(() => {
    if (isSignedIn && user) {
      const role = user.publicMetadata?.role;
      if (role === "admin") {
        setIsAuthorized(true);
      } else {
        setIsAuthorized(false);
        setTimeout(() => router.push("/"), 3000);
      }
    }
  }, [isSignedIn, user, router]);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  if (!isSignedIn || isAuthorized === null) {
    return <p style={{ textAlign: "center", padding: "20px" }}>Checking authorization...</p>;
  }

  if (!isAuthorized) {
    return (
      <div className="access-denied-message" style={{ padding: '20px', textAlign: 'center', color: 'red' }}>
        Sorry, {user?.firstName || "User"}. You do not have access to this page.
        <br />
        Redirecting to home page...
      </div>
    );
  }

  return (
    <div className="admin-container">
      <h1>Admin Panel</h1>
      <p>User Role: {user.publicMetadata?.role || "No role found"}</p>
      <nav className="admin-nav">
        <button onClick={() => handleTabChange("dashboard")} className={activeTab === "dashboard" ? "active" : ""}>
          Dashboard
        </button>
        <button onClick={() => handleTabChange("users")} className={activeTab === "users" ? "active" : ""}>
          User Management
        </button>
        <button onClick={() => handleTabChange("packages")} className={activeTab === "packages" ? "active" : ""}>
          Package Management
        </button>
      </nav>
      <section className="admin-section">
        {activeTab === "dashboard" && <Dashboard />}
        {activeTab === "users" && <UserManagement />}
        {activeTab === "packages" && <PackageManagement />}
        {!["dashboard", "users", "packages"].includes(activeTab) && (
          <div>
            <h2>Invalid Tab</h2>
            <p>Please select a valid tab.</p>
          </div>
        )}
      </section>
      <div className="admin-footer">
        <Link href="/">Go to Home Page</Link>
      </div>
    </div>
  );
}
