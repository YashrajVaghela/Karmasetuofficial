import React, { useState, useEffect } from "react";
import { FaBolt, FaHammer, FaTools, FaWrench } from "react-icons/fa";

const categoryIcons = {
  electrician: <FaBolt className="text-yellow-500 text-3xl shadow-md rounded-full p-2" />, 
  carpenter: <FaHammer className="text-orange-600 text-3xl shadow-md rounded-full p-2" />, 
  mason: <FaTools className="text-teal-600 text-3xl shadow-md rounded-full p-2" />, 
  plumber: <FaWrench className="text-blue-600 text-3xl shadow-md rounded-full p-2" />, 
};

const fakeElectricians = [
  { id: 1, name: "Ramesh Kumar", rating: 4.6, description: "Expert in home wiring and electrical repairs.", location: "Delhi", experience: 6, hourlyPrice: "₹500/hr" },
  { id: 2, name: "Amit Verma", rating: 4.8, description: "Specialist in industrial and residential electrical work.", location: "Mumbai", experience: 8, hourlyPrice: "₹700/hr" },
  { id: 3, name: "Suresh Gupta", rating: 4.3, description: "Skilled in lighting installation and maintenance.", location: "Bangalore", experience: 5, hourlyPrice: "₹450/hr" },
  { id: 4, name: "Vikram Singh", rating: 4.7, description: "Expert in electrical panel upgrades.", location: "Kolkata", experience: 7, hourlyPrice: "₹650/hr" }
];

const CommunityPage = () => {
  const [category, setCategory] = useState("electrician");
  const [location, setLocation] = useState("all");
  const [serviceProviders, setServiceProviders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (category === "electrician") {
      let filteredProviders = fakeElectricians;
      if (location !== "all") {
        filteredProviders = filteredProviders.filter(provider => provider.location === location);
      }
      setServiceProviders(filteredProviders);
      setLoading(false);
    }
  }, [category, location]);

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-center bg-gray-100 p-4 rounded-lg shadow">
        <h1 className="text-xl md:text-2xl font-bold flex items-center gap-3">
          {categoryIcons[category]} Find Best {category} Service Providers
        </h1>
        <select 
          value={location} 
          onChange={(e) => setLocation(e.target.value)} 
          className="p-2 text-base border border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-blue-300 mt-2 md:mt-0"
        >
          <option value="all">All Locations</option>
          <option value="Delhi">Delhi</option>
          <option value="Mumbai">Mumbai</option>
          <option value="Bangalore">Bangalore</option>
          <option value="Kolkata">Kolkata</option>
        </select>
      </div>
      {loading ? (
        <p className="text-center mt-4">Loading service providers...</p>
      ) : (
        <div className="flex flex-col gap-5 mt-5">
          {serviceProviders.map((provider) => (
            <div key={provider.id} className="p-5 shadow-md rounded-lg bg-white w-full">
              <h2 className="text-lg font-bold">{provider.name}</h2>
              <p className="text-gray-600 text-sm">{provider.experience} years experience | ⭐ {provider.rating} Rating</p>
              <p className="text-gray-700 text-sm">{provider.description}</p>
              <p className="font-bold text-green-600 text-sm">💰 {provider.hourlyPrice}</p>
              <div className="flex justify-between items-center mt-3">
                <p className="text-gray-500 text-sm">📍 {provider.location}</p>
                <button className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition">View More</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CommunityPage;
