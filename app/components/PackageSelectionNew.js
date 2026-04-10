import React, { useState } from 'react';
import PackageCardNew from './PackageCardNew'; // Import the new PackageCard component
import BookingForm from './BookingForm'; // Import the BookingForm component
import { PACKAGES } from './packages'; // Import the list of available packages

// The parent component where PackageCards are displayed
export default function PackageSelectionNew() {
  // State to keep track of the selected package
  const [selectedPackage, setSelectedPackage] = useState(null);

  // Function to handle when the "Book" button is clicked
  const handleBookClick = (packageData) => {
    setSelectedPackage(packageData); // Set the selected package
  };

  return (
    <div>
      {/* If no package is selected, show the list of available packages */}
      {!selectedPackage ? (
        <div className="package-container">
          {PACKAGES.map((pkg) => (
            <PackageCardNew key={pkg.PackageID} {...pkg} onBook={handleBookClick} />
          ))}
        </div>
      ) : (
        // If a package is selected, show the booking form
        <BookingForm selectedPackage={selectedPackage} />
      )}
    </div>
  );
}
