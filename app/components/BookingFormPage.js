"use client";
import React, { useEffect, useState } from "react";
import "./bookingform.css";

export default function BookingFormPage({ packageId, bookingId }) {
  const [formData, setFormData] = useState({
    GroupID: null,
    GroupName: "",
    LeaderName: "",
    ContactEmail: "",
    PhoneNumber: "",
    BookingDate: "",
    TravelDate: "",
    ReturnDate: "",
    TotalMembers: 1,
    TotalAmount: "",
  });

  const [selectedPackage, setSelectedPackage] = useState(null);
  const [message, setMessage] = useState("");
  const [formStep, setFormStep] = useState(1);
  const [paymentData, setPaymentData] = useState({
    paymentMethod: "",
  });
  const [paymentError, setPaymentError] = useState("");
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    // Fetch package data from API instead of static packages
    async function fetchPackage() {
      try {
        const res = await fetch(`/api/tourpackages`);
        if (!res.ok) throw new Error('Failed to fetch packages');
        const data = await res.json();
        const pkg = data.find((p) => p.PackageID === Number(packageId));
        if (pkg) {
          setSelectedPackage(pkg);
          setFormData((prev) => ({
            ...prev,
            TotalAmount: pkg.PricePerPerson * prev.TotalMembers,
          }));
        }
      } catch (error) {
        console.error('Error fetching package:', error);
      }
    }
    if (packageId) {
      fetchPackage();
    }
  }, [packageId]);

  useEffect(() => {
    if (selectedPackage) {
      setFormData((prev) => ({
        ...prev,
        TotalAmount: selectedPackage.PricePerPerson * prev.TotalMembers,
      }));
    }
  }, [selectedPackage, formData.TotalMembers]);

  useEffect(() => {
    if (formData.TravelDate && selectedPackage && selectedPackage.DurationDays) {
      const travelDateObj = new Date(formData.TravelDate);
      const returnDateObj = new Date(travelDateObj);
      returnDateObj.setDate(travelDateObj.getDate() + selectedPackage.DurationDays);
      const yyyy = returnDateObj.getFullYear();
      const mm = String(returnDateObj.getMonth() + 1).padStart(2, '0');
      const dd = String(returnDateObj.getDate()).padStart(2, '0');
      const formattedReturnDate = `${yyyy}-${mm}-${dd}`;
      setFormData((prev) => ({
        ...prev,
        ReturnDate: formattedReturnDate,
      }));
    }
  }, [formData.TravelDate, selectedPackage]);

  useEffect(() => {
    async function fetchBooking() {
      try {
        const res = await fetch(`/api/groupbookings?bookingId=${bookingId}`);
        if (!res.ok) throw new Error('Failed to fetch booking');
        const data = await res.json();
        if (data) {
          setIsEditing(true);
          setFormData({
            GroupID: data.GroupID || null,
            GroupName: data.GroupName || "",
            LeaderName: data.LeaderName || "",
            ContactEmail: data.ContactEmail || "",
            PhoneNumber: data.PhoneNumber || "",
            BookingDate: data.BookingDate || "",
            TravelDate: data.TravelDate || "",
            ReturnDate: data.ReturnDate || "",
            TotalMembers: data.TotalMembers || 1,
            TotalAmount: data.TotalAmount || "",
          });
          setSelectedPackage({
            PackageID: data.PackageID,
            PackageName: data.PackageName,
            PricePerPerson: data.PricePerPerson,
            DurationDays: data.DurationDays,
          });
          setPaymentData({
            paymentMethod: data.PaymentMethod || "",
          });
        }
      } catch (error) {
        console.error('Error fetching booking:', error);
      }
    }
    if (bookingId) {
      fetchBooking();
    }
  }, [bookingId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "TotalMembers" ? Number(value) : value,
    }));
  };

  const handlePaymentChange = (e) => {
    const { name, value } = e.target;
    setPaymentData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleNext = () => {
    setFormStep(2);
  };

  const handleBack = () => {
    setFormStep(1);
  };

  const handlePaymentBack = () => {
    setFormStep(1);
  };

  const handlePaymentSubmit = async (e) => {
    e.preventDefault();
    setPaymentError("");
    // Simple mock validation
    if (
      !paymentData.paymentMethod
    ) {
      setPaymentError("Please enter valid payment details.");
      return;
    }
    try {
      // Mock payment processing delay
      await new Promise((resolve) => setTimeout(resolve, 1000));
      // On payment success, submit booking data
      if (isEditing) {
        // Update existing booking
        const res = await fetch("/api/groupbookings", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            BookingID: bookingId,
            GroupID: formData.GroupID,
            PackageID: selectedPackage.PackageID,
            BookingDate: formData.BookingDate,
            TravelDate: formData.TravelDate,
            ReturnDate: formData.ReturnDate,
            TotalAmount: formData.TotalAmount,
            PaymentMethod: paymentData.paymentMethod,
          }),
        });
        if (!res.ok) throw new Error("Failed to update booking");
        setMessage("✅ Booking Updated Successfully!");
      } else {
        // Create new booking
        const groupRes = await fetch("/api/tourgroups", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            GroupName: formData.GroupName,
            LeaderName: formData.LeaderName,
            ContactEmail: formData.ContactEmail,
            PhoneNumber: formData.PhoneNumber,
            TotalMembers: formData.TotalMembers,
          }),
        });
        if (!groupRes.ok) {
          if (groupRes.status === 400) {
            const errorData = await groupRes.json();
            if (errorData.error === "Group name already exists.") {
              setPaymentError("❌ Group name already exists. Please choose a different name.");
              return;
            }
          }
          throw new Error("Failed to create group");
        }
        const groupData = await groupRes.json();

        const bookingRes = await fetch("/api/groupbookings", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            GroupID: groupData.GroupID,
            PackageID: selectedPackage.PackageID,
            BookingDate: formData.BookingDate,
            TravelDate: formData.TravelDate,
            ReturnDate: formData.ReturnDate,
            TotalMembers: formData.TotalMembers,
            TotalAmount: formData.TotalAmount,
            PaymentMethod: paymentData.paymentMethod,
          }),
        });
        if (!bookingRes.ok) throw new Error("Failed to create booking");

        setMessage("✅ Booking Confirmed Successfully!");
      }
      setFormStep(3);
      setTimeout(() => {
        setMessage("");
      }, 3000);
    } catch (error) {
      if (error.response) {
        try {
          const errorData = await error.response.json();
          console.error('Booking API error:', errorData);
        } catch (jsonError) {
          const errorText = await error.response.text();
          console.error('Booking API error text:', errorText);
        }
      } else {
        console.error('Booking error:', error.message);
      }
      setPaymentError("❌ Booking failed: " + error.message);
    }
  };

  if (!selectedPackage) {
    return <div>Loading package...</div>;
  }

  return (
    <div className="center-wrapper">
      <div className="form-container">
        <div className="heading">
          <strong>{isEditing ? "Edit Your Booking" : "Complete Your Booking"}</strong>
        </div>

        <div className="package-summary">
          <h3>Selected Package Details</h3>
          <p><strong>Package Name:</strong> {selectedPackage.PackageName}</p>
          <p><strong>Price Per Person:</strong> ₹{selectedPackage.PricePerPerson}</p>
          <p><strong>Duration:</strong> {selectedPackage.DurationDays} Days</p>
        </div>

          {formStep === 1 && (
            <form>
              <div className="form-row">
                <div className="form-group">
                  <label>Group Name:</label>
                  <input
                    type="text"
                    name="GroupName"
                    value={formData.GroupName}
                    onChange={handleChange}
                    required
                    disabled={isEditing}
                  />
                </div>
                <div className="form-group">
                  <label>Leader Name:</label>
                  <input
                    type="text"
                    name="LeaderName"
                    value={formData.LeaderName}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Contact Email:</label>
                  <input
                    type="email"
                    name="ContactEmail"
                    value={formData.ContactEmail}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Phone Number:</label>
                  <input
                    type="tel"
                    name="PhoneNumber"
                    value={formData.PhoneNumber}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Booking Date:</label>
                  <input
                    type="date"
                    name="BookingDate"
                    value={formData.BookingDate}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Travel Date:</label>
                  <input
                    type="date"
                    name="TravelDate"
                    value={formData.TravelDate}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Total Members:</label>
                  <input
                    type="number"
                    name="TotalMembers"
                    min={1}
                    value={formData.TotalMembers}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Return Date:</label>
                  <input
                    type="date"
                    name="ReturnDate"
                    value={formData.ReturnDate}
                    readOnly
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Total Amount (₹):</label>
                  <input
                    type="text"
                    name="TotalAmount"
                    value={formData.TotalAmount !== null && formData.TotalAmount !== undefined ? String(formData.TotalAmount) : ""}
                    readOnly
                  />
                </div>
              </div>
              <button type="button" className="next-button" onClick={handleNext}>
                Next
              </button>
            </form>
          )}

        {formStep === 2 && (
          <form onSubmit={handlePaymentSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>Payment Method:</label>
                <select
                  name="paymentMethod"
                  value={paymentData.paymentMethod}
                  onChange={handlePaymentChange}
                  required
                >
                  <option value="">Select Method</option>
                  <option value="Credit Card">Credit Card</option>
                  <option value="Debit Card">Debit Card</option>
                  <option value="UPI">UPI</option>
                  <option value="Net Banking">Net Banking</option>
                  <option value="Wallet">Wallet</option>
                </select>
              </div>
            </div>
            {paymentError && <p className="message-error">{paymentError}</p>}
            <button type="button" className="back-button" onClick={handlePaymentBack}>
              Back
            </button>
            <button type="submit" className="confirm-button">
              {isEditing ? "Update Booking" : "Pay & Confirm Booking"}
            </button>
          </form>
        )}

        {formStep === 3 && (
          <div className="confirmation-message">
            {message || (isEditing ? "✅ Booking Updated Successfully!" : "✅ Booking Confirmed Successfully!")}
          </div>
        )}
      </div>
    </div>
  );
}
