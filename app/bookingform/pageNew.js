"use client";
import React, { useState, useEffect } from "react";
import PackageCard from "../components/packageCardackageCard"; // Import PackageCard with correct casing
import BookingFormPage from "../components/BookingFormPage";
import "./booking1.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import './booking1.css'

export default function BookingPageNew() {
  const [selectedPackageId, setSelectedPackageId] = useState(null);
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const handleBookNow = (packageId) => {
    setSelectedPackageId(packageId);
  };

  useEffect(() => {
    async function fetchPackages() {
      try {
        const response = await fetch('/api/tourpackages');
        if (!response.ok) {
          throw new Error('Failed to fetch packages');
        }
        const data = await response.json();
        setPackages(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchPackages();
  }, []);

  return (
    <>
      <Navbar />
      <div className="center-wrapper">
        {loading ? (
          <div>Loading packages...</div>
        ) : error ? (
          <div>Error loading packages: {error}</div>
        ) : !selectedPackageId ? (
          <div className="cards-wrapper">
            <div className="container-head">
              <strong>Choose Your Package</strong>
            </div>
            <div className="cards-grid">
              {packages.map((pkg) => (
                <PackageCard
                  key={pkg.PackageID}
                  Id={pkg.PackageID}
                  name={pkg.PackageName}
                  image={pkg.ImgUrl}
                  destination={pkg.Destinations}
                  price={pkg.PricePerPerson}
                  duration={`${pkg.DurationDays} Days`}
                  onBook={() => handleBookNow(pkg.PackageID)}
                />
              ))}
            </div>
          </div>
        ) : (
          <BookingFormPage packageId={Number(selectedPackageId)} />
        )}
      </div>
      <Footer />
    </>
  );
}
