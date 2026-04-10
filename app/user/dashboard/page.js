"use client";

import React, { useEffect, useState } from "react";
import { useUser } from "@clerk/nextjs";
import Navbar from "../../components/Navbar";
import './dashboard.css';

function formatDate(dateString) {
  if (!dateString) return "N/A";
  const date = new Date(dateString);
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const dd = String(date.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`; // YYYY-MM-DD in local time
}

function fixImgUrl(imgUrl) {
  if (!imgUrl) return "/default-image.jpg";
  if (imgUrl.startsWith('./assets/')) {
    return imgUrl.substring(1);
  } else if (imgUrl.startsWith('./')) {
    return '/assets/' + imgUrl.substring(2);
  } else if (!imgUrl.startsWith('http') && !imgUrl.startsWith('/') && !imgUrl.startsWith('/images/')) {
    return '/assets/' + imgUrl;
  }
  return imgUrl;
}

export default function UserDashboard() {
  const { user, isSignedIn } = useUser();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancelingId, setCancelingId] = React.useState(null);
  const [error, setError] = React.useState(null);

  const fetchBookings = async (email) => {
    try {
      const res = await fetch(`/api/userbookings?email=${email}`);
      if (!res.ok) throw new Error("Failed to fetch bookings");
      const data = await res.json();
      setBookings(data);
    } catch (error) {
      setError("Failed to load bookings");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (bookingId) => {
    if (!confirm("Are you sure you want to cancel this booking?")) return;
    setCancelingId(bookingId);
    setError(null);
    try {
      const res = await fetch(`/api/groupbookings/${bookingId}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Failed to cancel booking");
      if (user?.emailAddresses?.[0]?.emailAddress) {
        fetchBookings(user.emailAddresses[0].emailAddress);
      }
    } catch (error) {
      setError("Failed to cancel booking");
    } finally {
      setCancelingId(null);
    }
  };

  useEffect(() => {
    if (user?.emailAddresses?.[0]?.emailAddress) {
      fetchBookings(user.emailAddresses[0].emailAddress);
    }
  }, [user]);

  if (loading) {
    return <div className="loading">Loading your bookings...</div>;
  }

  if (!isSignedIn) {
    return <div className="message">Please sign in to view your dashboard.</div>;
  }

  if (bookings.length === 0) {
    return (
      <div className="message">
        You have no bookings yet.
        <br />
        <button
          className="redirect-button"
          onClick={() => {
            window.location.href = "/bookingform";
          }}
        >
          Make a Booking
        </button>
      </div>
    );
  }

  return (
    <>
      <Navbar />
      <div className="dashboard-container">
        <h1 className="dashboard-title">Your Bookings</h1>
        {error && <div className="error-message">{error}</div>}
        <div className="bookings-grid">
          {bookings.map((booking) => (
            <div key={booking.BookingID} className="booking-ticket">
              <div className="ticket-left">
                <div className="ticket-header">
                  <h3>{booking.PackageName}</h3>
                </div>
                <div className="ticket-image">
                  <img src={fixImgUrl(booking.ImgUrl)} alt={booking.PackageName} />
                </div>
                <div className="ticket-body">
                  <p><strong>Booking Date:</strong> {formatDate(booking.BookingDate)}</p>
                  <p><strong>Travel Date:</strong> {formatDate(booking.TravelDate)}</p>
                  <p><strong>Return Date:</strong> {formatDate(booking.ReturnDate)}</p>
                  <p><strong>Total Amount:</strong> ₹{booking.TotalAmount}</p>
                  <p><strong>Group Name:</strong> {booking.GroupName}</p>
                  <p><strong>Leader Name:</strong> {booking.LeaderName}</p>
                </div>
              </div>
              <div className="ticket-right">
                <div className="ticket-footer">
                  Booking ID: {booking.BookingID}
                </div>
                <button
                  className="cancel-button"
                  onClick={() => handleCancel(booking.BookingID)}
                  disabled={cancelingId === booking.BookingID}
                >
                  {cancelingId === booking.BookingID ? "Canceling..." : "Cancel Booking"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
