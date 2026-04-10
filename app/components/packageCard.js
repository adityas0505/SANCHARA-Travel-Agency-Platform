"use client";
import * as React from "react";
import Image from "next/image";
import './PackageCard.css'

function getCorrectImageUrl(ImgUrl) {
  let imageUrl = ImgUrl;
  if (ImgUrl && !ImgUrl.startsWith("http") && !ImgUrl.startsWith("/") && !ImgUrl.startsWith("/assets/")) {
    imageUrl = "/assets/" + ImgUrl;
  }
  return imageUrl;
}

function PackageCard({ PackageID, PackageName, Destinations, PricePerPerson, DurationDays, ImgUrl, onBook }) {
  const imageUrl = getCorrectImageUrl(ImgUrl);
  return (
    <div className="package-card">
      <strong className="package-title">{PackageName}</strong>
      {imageUrl ? (
        <Image src={imageUrl} alt={PackageName} width={340} height={200} className="package-img" />
      ) : (
        <div className="package-img" style={{ display: "flex", justifyContent: "center", alignItems: "center", backgroundColor: "#eee" }}>
          <span>No Image</span>
        </div>
      )}
      <h3><strong>Package ID:</strong> {PackageID}</h3>
      <p className="package-info"><strong>Destinations:</strong> {Destinations}</p>
      <p className="package-info"><strong>Price per Person:</strong> ₹{PricePerPerson}</p>
      <p className="package-info"><strong>Duration:</strong> {DurationDays} days</p>
      <button onClick={onBook} className="book-btn">
        Book Now
      </button>
    </div>
  );
}

export default PackageCard;
