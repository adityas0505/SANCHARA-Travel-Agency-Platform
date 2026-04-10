"use client";
import React from "react";
import { useSearchParams } from "next/navigation";
import BookingFormPage from "../../components/BookingFormPage";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function BookingForm() {
  const searchParams = useSearchParams();
  const packageId = searchParams.get("packageId");
  const bookingId = searchParams.get("bookingId");

  return (
    <>
      <Navbar />
      <div className="center-wrapper">
        {(packageId || bookingId) ? (
          <BookingFormPage packageId={packageId ? Number(packageId) : null} bookingId={bookingId ? Number(bookingId) : null} />
        ) : (
          <div>Please select a package first.</div>
        )}
      </div>
      <Footer />
    </>
  );
}
