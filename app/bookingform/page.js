"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@clerk/nextjs";
import PackageCard from "../components/packageCard"; // Import PackageCard with correct casing
import "./booking1.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
export default function BookingPage() {
  const router = useRouter();
  const { user, isSignedIn } = useUser();
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const handleBookNow = (packageId) => {
    console.log('Book Now clicked for packageId:', packageId);
    router.push(`/bookingform/form?packageId=${packageId}`);
  };

  /*useEffect(() => {
    if (isSignedIn) {
      if (user?.publicMetadata?.role === 'admin') {
        router.push('/admin');
      } else {
        // Restrict non-admin users from accessing this page
        router.push('/'); // Redirect to home or another page
      }
    } else {
      // If not signed in, redirect to sign-in page
      router.push('/sign-in');
    }
  }, [isSignedIn, user, router]);*/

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

  const filteredPackages = packages.filter(pkg =>
    pkg.PackageName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    pkg.Destinations.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <Navbar />
      <div className="center-wrapper">
        {loading ? (
          <div>Loading packages...</div>
        ) : error ? (
          <div>Error loading packages: {error}</div>
        ) : (
          <div className="cards-wrapper">
            <div className="container-head">
              <strong>Choose Your Package</strong>
            </div>
            <div className="search">
              <input
                type="text"
                placeholder="Search packages..."
                className="fa-light fa-magnifying-glass"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{ width: '80%', padding: '8px', marginBottom: '12px',borderRadius: '10px', border: '4px solid #90D5FF ' }}
              />
            </div>
            <div className="cards-grid">
              {filteredPackages.map((pkg, index) => {
                console.log('Package ImgUrl:', pkg.ImgUrl);
                return (
                  <PackageCard
                    key={pkg.PackageID || index}
                    PackageID={pkg.PackageID || pkg.id || index}
                    PackageName={pkg.PackageName}
                    ImgUrl={pkg.ImgUrl}
                    Destinations={pkg.Destinations}
                    PricePerPerson={pkg.PricePerPerson}
                    DurationDays={pkg.DurationDays}
                    onBook={() => handleBookNow(pkg.PackageID || pkg.id || index)}
                  />
                );
              })}
            </div>
          </div>
        )}
      </div>
      <Footer />
    </>
  );
}
