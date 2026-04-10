"use client";
import React, { useState } from "react";

function PackageForm({ addPackage }) {
  const [formData, setFormData] = useState({
    PackageName: "",
    Destinations: "",
    PricePerPerson: "",
    DurationDays: "",
    ImgUrl: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (
      formData.PackageName &&
      formData.Destinations &&
      formData.PricePerPerson &&
      formData.DurationDays &&
      formData.ImgUrl
    ) {
      try {
        const response = await fetch('/api/tourpackages', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            PackageName: formData.PackageName,
            PackageID: 0, // API will assign ID
            ImgUrl: formData.ImgUrl,
            Destinations: formData.Destinations,
            PricePerPerson: Number(formData.PricePerPerson),
            DurationDays: Number(formData.DurationDays),
          }),
        });
        if (!response.ok) {
          throw new Error('Failed to create package');
        }
        const newPackage = await response.json();
        addPackage(newPackage);
        setFormData({
          PackageName: "",
          Destinations: "",
          PricePerPerson: "",
          DurationDays: "",
          ImgUrl: "",
        });
      } catch (error) {
        alert(error.message);
      }
    } else {
      alert("Please fill all fields");
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <input
        type="text"
        name="PackageName"
        placeholder="Package Name"
        value={formData.PackageName}
        onChange={handleChange}
        style={{ marginRight: "10px" }}
      />
      <input
        type="text"
        name="Destinations"
        placeholder="Destinations"
        value={formData.Destinations}
        onChange={handleChange}
        style={{ marginRight: "10px" }}
      />
      <input
        type="number"
        name="PricePerPerson"
        placeholder="Price Per Person"
        value={formData.PricePerPerson}
        onChange={handleChange}
        style={{ marginRight: "10px" }}
      />
      <input
        type="number"
        name="DurationDays"
        placeholder="Duration (Days)"
        value={formData.DurationDays}
        onChange={handleChange}
        style={{ marginRight: "10px" }}
      />
      <input
        type="text"
        name="ImgUrl"
        placeholder="Image URL"
        value={formData.ImgUrl}
        onChange={handleChange}
        style={{ marginRight: "10px" }}
      />
      <button type="submit">Add Package</button>
    </form>
  );
}

export default PackageForm;
