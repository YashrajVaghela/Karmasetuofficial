import React, { useState } from "react";

const Users = () => {
  // Dummy Service Provider Data (Replace with API data when available)
  const serviceProviders = [
    { name: "John Doe", community: "Electrician", state: "Maharashtra", city: "Mumbai", experience: 5, rating: 4.8 },
    { name: "Rajesh Verma", community: "Electrician", state: "Maharashtra", city: "Pune", experience: 8, rating: 4.9 },
    { name: "Anil Joshi", community: "Electrician", state: "Kerala", city: "Kochi", experience: 8, rating: 4.9 },
    { name: "Jane Smith", community: "Carpenter", state: "Delhi", city: "New Delhi", experience: 7, rating: 4.7 },
    { name: "Vinod Yadav", community: "Carpenter", state: "Gujarat", city: "Ahmedabad", experience: 9, rating: 4.8 },
    { name: "Rakesh Sharma", community: "Carpenter", state: "Madhya Pradesh", city: "Bhopal", experience: 3, rating: 4.5 },
    { name: "Rahul Gupta", community: "Mason", state: "Uttar Pradesh", city: "Lucknow", experience: 6, rating: 4.5 },
    { name: "Kiran Patil", community: "Mason", state: "Maharashtra", city: "Nagpur", experience: 5, rating: 4.4 },
    { name: "Amit Sharma", community: "Plumber", state: "Rajasthan", city: "Jaipur", experience: 4, rating: 4.6 },
    { name: "Suresh Singh", community: "Plumber", state: "Karnataka", city: "Bangalore", experience: 3, rating: 4.4 },
    { name: "Prakash Jha", community: "Painter", state: "Tamil Nadu", city: "Chennai", experience: 6, rating: 4.5 },
    { name: "Deepak Choudhary", community: "Electrician", state: "Haryana", city: "Gurgaon", experience: 4, rating: 4.2 },
    { name: "Sunil Rao", community: "Painter", state: "Telangana", city: "Hyderabad", experience: 7, rating: 4.6 },
  ];

  // Extract unique states and communities
  const uniqueStates = [...new Set(serviceProviders.map((sp) => sp.state))];
  const uniqueCommunities = [...new Set(serviceProviders.map((sp) => sp.community))];

  // Filters State
  const [selectedState, setSelectedState] = useState("");
  const [selectedCity, setSelectedCity] = useState("");
  const [selectedCommunity, setSelectedCommunity] = useState("");

  // Get cities based on selected state and community
  const availableCities = [...new Set(
    serviceProviders
      .filter((sp) => (!selectedState || sp.state === selectedState) && (!selectedCommunity || sp.community === selectedCommunity))
      .map((sp) => sp.city)
  )];

  // Filtered Service Providers List
  const filteredProviders = serviceProviders.filter((sp) => {
    return (
      (selectedState === "" || sp.state === selectedState) &&
      (selectedCity === "" || sp.city === selectedCity) &&
      (selectedCommunity === "" || sp.community === selectedCommunity)
    );
  });

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Registered Service Providers</h2>

      {/* Filters Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {/* State Filter */}
        <select
          className="p-2 border rounded"
          value={selectedState}
          onChange={(e) => {
            setSelectedState(e.target.value);
            setSelectedCity(""); // Reset city when state changes
          }}
        >
          <option value="">Select State</option>
          {uniqueStates.map((state) => (
            <option key={state} value={state}>
              {state}
            </option>
          ))}
        </select>

        {/* City Filter */}
        <select
          className="p-2 border rounded"
          value={selectedCity}
          onChange={(e) => setSelectedCity(e.target.value)}
          disabled={!selectedState} // Disable city filter until a state is selected
        >
          <option value="">Select City</option>
          {availableCities.map((city) => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
        </select>

        {/* Community Filter */}
        <select
          className="p-2 border rounded"
          value={selectedCommunity}
          onChange={(e) => {
            setSelectedCommunity(e.target.value);
            setSelectedCity(""); // Reset city when community changes
          }}
        >
          <option value="">Select Community</option>
          {uniqueCommunities.map((community) => (
            <option key={community} value={community}>
              {community}
            </option>
          ))}
        </select>
      </div>

      {/* Service Providers Table */}
      <div className="bg-white p-6 rounded shadow-md">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Service Providers List</h3>

        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-200">
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Community</th>
              <th className="p-3 text-left">State</th>
              <th className="p-3 text-left">City</th>
              <th className="p-3 text-left">Experience (Years)</th>
              <th className="p-3 text-left">Rating</th>
            </tr>
          </thead>
          <tbody>
            {filteredProviders.length > 0 ? (
              filteredProviders.map((provider, index) => (
                <tr key={index} className="border-b">
                  <td className="p-3">{provider.name}</td>
                  <td className="p-3">{provider.community}</td>
                  <td className="p-3">{provider.state}</td>
                  <td className="p-3">{provider.city}</td>
                  <td className="p-3">{provider.experience}</td>
                  <td className="p-3">{provider.rating} ⭐</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="text-center p-3">
                  No service providers found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Users;
