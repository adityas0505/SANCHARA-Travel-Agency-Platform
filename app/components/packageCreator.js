import React, { useState } from 'react';
import PackageCard from './packageCard';
import './packagecreator.css';

function PackageCreator() {
  const [packageName, setPackageName] = useState('');
  const [packageId, setPackageId] = useState('');
  const [image, setImage] = useState('');
  const [destination, setDestination] = useState('');
  const [price, setPrice] = useState(0);
  const [duration, setDuration] = useState('');
  const [packages, setPackages] = useState([]);

  const handleAddPackage = async () => {
    if (packageName && packageId && image && destination && price && duration) {
      try {
        const response = await fetch('/api/tourpackages', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            PackageID: packageId,
            PackageName: packageName,
            ImgUrl: image,
            Destinations: destination,
            PricePerPerson: Number(price),
            DurationDays: duration,
          }),
        });

        if (!response.ok) {
          throw new Error('Failed to create package');
        }

        const createdPackage = await response.json();

        setPackages([...packages, {
          Id: createdPackage.PackageID,
          name: createdPackage.PackageName,
          image: createdPackage.ImgUrl,
          destination: createdPackage.Destinations,
          price: createdPackage.PricePerPerson,
          duration: createdPackage.DurationDays,
          onBook: () => console.log('Book button clicked'),
        }]);

        // Reset form fields
        setPackageName('');
        setPackageId('');
        setImage('');
        setDestination('');
        setPrice(0);
        setDuration('');
      } catch (error) {
        console.error(error);
        alert('Error creating package');
      }
    }
  };

  return (
    <div>
      <h2>Create Package</h2>
      <form>
        <label>
          Package Name:
          <input
            type="text"
            value={packageName}
            onChange={(e) => setPackageName(e.target.value)}
          />
        </label>
        <label>
          Package ID:
          <input
            type="text"
            value={packageId}
            onChange={(e) => setPackageId(e.target.value)}
          />
        </label>
        <label>
          Image URL:
          <input
            type="text"
            value={image}
            onChange={(e) => setImage(e.target.value)}
          />
        </label>
        <label>
          Destination:
          <input
            type="text"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
          />
        </label>
        <label>
          Price Per Person:
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
        </label>
        <label>
          Duration:
          <input
            type="text"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
          />
        </label>
        <button type="button" onClick={handleAddPackage}>
          Add Package
        </button>
      </form>

      <h2>Created Packages</h2>
      <div className="package-list">
        {packages.map((pkg, index) => (
          <PackageCard
            key={index}
            Id={pkg.Id}
            name={pkg.name}
            image={pkg.image}
            destination={pkg.destination}
            price={pkg.price}
            duration={pkg.duration}
            onBook={pkg.onBook}
          />
        ))}
      </div>
    </div>
  );
}

export default PackageCreator;
