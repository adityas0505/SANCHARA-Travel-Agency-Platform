import { useState, useEffect } from 'react';
import axios from 'axios';

export default function PackageManagementComponent() {
  const [form, setForm] = useState({
    PackageID: null,
    PackageName: '',
    Destinations: '',
    PricePerPerson: '',
    DurationDays: '',
    ImgUrl: '',
  });

  const [allPackages, setAllPackages] = useState([]);
  const [lastCreatedPackageID, setLastCreatedPackageID] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  const fetchPackages = async () => {
    try {
      const res = await axios.get('/api/tourpackages');
      setAllPackages(res.data);
    } catch (error) {
      console.error('Failed to fetch packages:', error);
    }
  };

  const handleDelete = async (packageId) => {
    if (!confirm('Are you sure you want to delete this package?')) return;
    try {
      await axios.delete(`/api/tourpackages?id=${packageId}`);
      fetchPackages();
    } catch (error) {
      console.error('Failed to delete package:', error);
    }
  };

  useEffect(() => {
    fetchPackages();
  }, []);

  const handleEditClick = (pkg) => {
    setForm({
      PackageID: pkg.PackageID,
      PackageName: pkg.PackageName,
      Destinations: pkg.Destinations,
      PricePerPerson: pkg.PricePerPerson,
      DurationDays: pkg.DurationDays,
      ImgUrl: pkg.ImgUrl,
    });
    setIsEditing(true);
  };

  const handleCancelEdit = () => {
    setForm({
      PackageID: null,
      PackageName: '',
      Destinations: '',
      PricePerPerson: '',
      DurationDays: '',
      ImgUrl: '',
    });
    setIsEditing(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { PackageID, PackageName, Destinations, PricePerPerson, DurationDays, ImgUrl } = form;
      if (isEditing) {
        await axios.put('/api/tourpackages', { PackageID, PackageName, Destinations, PricePerPerson, DurationDays, ImgUrl });
        setIsEditing(false);
      } else {
        const res = await axios.post('/api/tourpackages', { PackageName, Destinations, PricePerPerson, DurationDays, ImgUrl });
        setLastCreatedPackageID(res.data.PackageID);
      }
      setForm({
        PackageID: null,
        PackageName: '',
        Destinations: '',
        PricePerPerson: '',
        DurationDays: '',
        ImgUrl: '',
      });
      fetchPackages();
    } catch (error) {
      console.error('Failed to add/update package:', error);
    }
  };

  const filteredPackages = allPackages.filter(pkg =>
    pkg.PackageName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    pkg.Destinations.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">{isEditing ? 'Edit Tour Package' : 'Add New Tour Package'}</h1>

      <form onSubmit={handleSubmit} className="space-y-4 bg-gray-100 p-6 rounded-lg">
        <input
          type="text"
          placeholder="Package Name"
          className="w-full p-2 rounded"
          value={form.PackageName}
          onChange={(e) => setForm({ ...form, PackageName: e.target.value })}
          required
          
        />
        <input
          type="text"
          placeholder="Destinations (comma separated)"
          className="w-full p-2 rounded"
          value={form.Destinations}
          onChange={(e) => setForm({ ...form, Destinations: e.target.value })}
        />
        <input
          type="number"
          placeholder="Price Per Person"
          className="w-full p-2 rounded"
          value={form.PricePerPerson}
          onChange={(e) => setForm({ ...form, PricePerPerson: e.target.value })}
        />
        <input
          type="number"
          placeholder="Duration (Days)"
          className="w-full p-2 rounded"
          value={form.DurationDays}
          onChange={(e) => setForm({ ...form, DurationDays: e.target.value })}
        />
        <input
          type="text"
          placeholder="Image URL (relative or full)"
          className="w-full p-2 rounded"
          value={form.ImgUrl}
          onChange={(e) => setForm({ ...form, ImgUrl: e.target.value })}
        />
        <div className="flex space-x-4">
          <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
            {isEditing ? 'Update Package' : 'Add Package'}
          </button>
          {isEditing && (
            <button
              type="button"
              onClick={handleCancelEdit}
              className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {lastCreatedPackageID && !isEditing && (
        <p className="mt-4 text-green-600">Last created Package ID: {lastCreatedPackageID}</p>
      )}

      <div style={{ marginTop: '48px' }}>
        <h2 className="text-xl font-semibold mb-3">All Packages</h2>
        <input
          type="text"
          placeholder="Search packages..."
          className="w-full p-2 mb-4 rounded border border-gray-300"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{ width: '80%', padding: '8px', marginBottom: '12px',borderRadius: '10px', border: '4px solid #90D5FF ' }}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredPackages.map((pkg) => (
            <div key={pkg.PackageID} className="bg-white p-4 shadow rounded-lg">
              <p><strong>Package ID:</strong> {pkg.PackageID}</p>
              <img src={pkg.ImgUrl} alt={pkg.PackageName} className="w-full h-40 object-cover rounded mb-2" />
              <h3 className="text-lg font-bold">{pkg.PackageName}</h3>
              <p><strong>Destinations:</strong> {pkg.Destinations}</p>
              <p><strong>Price:</strong> ₹{pkg.PricePerPerson}</p>
              <p><strong>Duration:</strong> {pkg.DurationDays} Days</p>
              <div className="flex gap-2 space-x-2 mt-2">
                <button
                  onClick={() => handleEditClick(pkg)}
                  className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(pkg.PackageID)}
                  className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
