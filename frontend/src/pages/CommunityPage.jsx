import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom"; // Import useNavigate
import {
  FaBolt, FaHammer, FaTools, FaWrench, FaPaintRoller, FaBroom, FaBug,
  FaHome, FaSnowflake, FaCar, FaMotorcycle, FaTruck, FaBabyCarriage,
  FaStethoscope, FaHandsHelping, FaDumbbell, FaSpa, FaCut, FaCamera,
  FaVideo, FaGlassCheers, FaMusic, FaUtensils, FaBook, FaGuitar,
  FaRunning, FaLanguage, FaLaptopCode, FaMobileAlt, FaCameraRetro,
  FaTruckMoving, FaChair, FaTruckPickup, FaBalanceScale, FaMoneyBill,
  FaShieldAlt, FaUserShield, FaCookieBite, FaPaw, FaLeaf, FaTshirt,
} from "react-icons/fa";
import Navbar from "../assets/commponents/Navbar";
import AboutUsSection from "../assets/commponents/AboutUsSection ";
import { useAuth } from "../context/UserContextProvider";
const categoryIcons = {
  "mason": <FaTools className="text-teal-600 text-3xl shadow-md rounded-full p-2" />,
  "plumber": <FaWrench className="text-blue-600 text-3xl shadow-md rounded-full p-2" />,
  "electrician": <FaBolt className="text-yellow-500 text-3xl shadow-md rounded-full p-2" />,
  "carpenter": <FaHammer className="text-orange-600 text-3xl shadow-md rounded-full p-2" />,
  "painter": <FaPaintRoller className="text-red-500 text-3xl shadow-md rounded-full p-2" />,
  "house cleaner": <FaBroom className="text-green-500 text-3xl shadow-md rounded-full p-2" />,
  "pest control specialist": <FaBug className="text-brown-500 text-3xl shadow-md rounded-full p-2" />,
  "interior designer": <FaHome className="text-purple-500 text-3xl shadow-md rounded-full p-2" />,
  "ac repair technician": <FaSnowflake className="text-blue-400 text-3xl shadow-md rounded-full p-2" />,
  "car washer": <FaCar className="text-blue-700 text-3xl shadow-md rounded-full p-2" />,
  "bike mechanic": <FaMotorcycle className="text-gray-600 text-3xl shadow-md rounded-full p-2" />,
  "car mechanic": <FaCar className="text-gray-700 text-3xl shadow-md rounded-full p-2" />,
  "auto electrician": <FaBolt className="text-yellow-600 text-3xl shadow-md rounded-full p-2" />,
  "car towing service": <FaTruck className="text-orange-700 text-3xl shadow-md rounded-full p-2" />,
  "babysitter": <FaBabyCarriage className="text-pink-500 text-3xl shadow-md rounded-full p-2" />,
  "home nurse": <FaStethoscope className="text-red-600 text-3xl shadow-md rounded-full p-2" />,
  "elderly caregiver": <FaHandsHelping className="text-teal-500 text-3xl shadow-md rounded-full p-2" />,
  "fitness trainer": <FaDumbbell className="text-green-600 text-3xl shadow-md rounded-full p-2" />,
  "yoga instructor": <FaSpa className="text-purple-600 text-3xl shadow-md rounded-full p-2" />,
  "massage therapist": <FaSpa className="text-blue-500 text-3xl shadow-md rounded-full p-2" />,
  "beautician": <FaCut className="text-pink-600 text-3xl shadow-md rounded-full p-2" />,
  "hair stylist": <FaCut className="text-purple-700 text-3xl shadow-md rounded-full p-2" />,
  "makeup artist": <FaPaintRoller className="text-rose-500 text-3xl shadow-md rounded-full p-2" />,
  "photographer": <FaCamera className="text-gray-800 text-3xl shadow-md rounded-full p-2" />,
  "videographer": <FaVideo className="text-black-500 text-3xl shadow-md rounded-full p-2" />,
  "wedding planner": <FaGlassCheers className="text-pink-700 text-3xl shadow-md rounded-full p-2" />,
  "event decorator": <FaHome className="text-yellow-700 text-3xl shadow-md rounded-full p-2" />,
  "dj & sound system provider": <FaMusic className="text-indigo-600 text-3xl shadow-md rounded-full p-2" />,
  "catering services": <FaUtensils className="text-orange-500 text-3xl shadow-md rounded-full p-2" />,
  "private tutor": <FaBook className="text-blue-800 text-3xl shadow-md rounded-full p-2" />,
  "music teacher": <FaGuitar className="text-brown-600 text-3xl shadow-md rounded-full p-2" />,
  "dance instructor": <FaRunning className="text-red-700 text-3xl shadow-md rounded-full p-2" />,
  "language trainer": <FaLanguage className="text-green-700 text-3xl shadow-md rounded-full p-2" />,
  "computer repair technician": <FaLaptopCode className="text-gray-500 text-3xl shadow-md rounded-full p-2" />,
  "mobile repair specialist": <FaMobileAlt className="text-blue-900 text-3xl shadow-md rounded-full p-2" />,
  "cctv installation technician": <FaCameraRetro className="text-black-600 text-3xl shadow-md rounded-full p-2" />,
  "smart home installation expert": <FaHome className="text-teal-700 text-3xl shadow-md rounded-full p-2" />,
  "packers & movers": <FaTruckMoving className="text-orange-800 text-3xl shadow-md rounded-full p-2" />,
  "furniture assembler": <FaChair className="text-brown-700 text-3xl shadow-md rounded-full p-2" />,
  "delivery assistant": <FaTruckPickup className="text-gray-900 text-3xl shadow-md rounded-full p-2" />,
  "legal consultant": <FaBalanceScale className="text-purple-800 text-3xl shadow-md rounded-full p-2" />,
  "tax consultant": <FaMoneyBill className="text-green-800 text-3xl shadow-md rounded-full p-2" />,
  "financial advisor": <FaMoneyBill className="text-yellow-800 text-3xl shadow-md rounded-full p-2" />,
  "security guard": <FaShieldAlt className="text-blue-700 text-3xl shadow-md rounded-full p-2" />,
  "bouncer": <FaUserShield className="text-gray-700 text-3xl shadow-md rounded-full p-2" />,
  "cook/chef": <FaCookieBite className="text-orange-900 text-3xl shadow-md rounded-full p-2" />,
  "pet trainer": <FaPaw className="text-brown-800 text-3xl shadow-md rounded-full p-2" />,
  "gardener": <FaLeaf className="text-green-900 text-3xl shadow-md rounded-full p-2" />,
  "laundry & ironing services": <FaTshirt className="text-blue-600 text-3xl shadow-md rounded-full p-2" />,
  "tailor": <FaTshirt className="text-purple-900 text-3xl shadow-md rounded-full p-2" />,
};

const serviceTypes = Object.keys(categoryIcons);

const CommunityPage = () => {
  const [category, setCategory] = useState("all");
  const [location, setLocation] = useState("all");
  const [serviceProviders, setServiceProviders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate(); // Add useNavigate hook
  const { authUser } = useAuth();
  useEffect(() => {
    const fetchServiceProviders = async () => {
      try {
        setLoading(true);
        console.log("Fetching from: http://localhost:3000/service/service-providers");
        const response = await axios.get("http://localhost:3000/service/service-providers");
        console.log("Response data:", response.data);
        const allProviders = response.data.serviceProviders;

        let filteredProviders = allProviders;
        if (category !== "all") {
          filteredProviders = allProviders.filter(
            (provider) => provider.service.name.toLowerCase() === category
          );
        }
        if (location !== "all") {
          filteredProviders = filteredProviders.filter(
            (provider) => provider.location.toLowerCase() === location
          );
        }

        const mappedProviders = filteredProviders.map((provider) => ({
          id: provider._id,
          name: `${provider.firstName} ${provider.lastName}`,
          rating: provider.reviews.length > 0 
            ? (provider.reviews.reduce((sum, review) => sum + review.rating, 0) / provider.reviews.length).toFixed(1) 
            : "N/A",
          description: provider.description || `Expert ${provider.service.name} with quality service.`,
          location: provider.location,
          experience: provider.experience,
          Address: `${provider.Address.Local},${provider.Address.District},${provider.Address.State}`,
          experience: provider.experience,
          hourlyPrice: provider.service.pricingModel === "Hourly" 
            ? `₹${provider.service.price}/hr` 
            : `₹${provider.service.price} (Fixed)`,
        }));

        setServiceProviders(mappedProviders);
        setLoading(false);
      } catch (err) {
        console.error("Fetch error:", err.response ? err.response.data : err.message);
        setError("Failed to load service providers. Please try again later.");
        setLoading(false);
      }
    };

    fetchServiceProviders();
  }, [category, location]);

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 py-6 px-4 sm:px-6">
        {/* Header Section */}
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-5 mb-8 transform transition-all duration-300 hover:shadow-xl">
          <div className="flex flex-col items-center gap-4">
            <h1 className="text-xl sm:text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-500 flex items-center gap-3">
              {category === "all" ? (
                <FaTools className="text-gray-700 text-3xl sm:text-4xl animate-pulse" />
              ) : (
                categoryIcons[category] || <FaTools className="text-gray-700 text-3xl sm:text-4xl" />
              )}
              Find Best {category === "all" ? "Service Providers" : category.charAt(0).toUpperCase() + category.slice(1)}
            </h1>
            <div className="flex flex-col sm:flex-row gap-4 w-full">
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full p-3 bg-white border border-gray-200 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 transition-all duration-200 hover:bg-gray-50 text-sm sm:text-base"
              >
                <option value="all">All Categories</option>
                {serviceTypes.map((type) => (
                  <option key={type} value={type}>
                    {type.charAt(0).toUpperCase() + type.slice(1)}
                  </option>
                ))}
              </select>
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full p-3 bg-white border border-gray-200 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 transition-all duration-200 hover:bg-gray-50 text-sm sm:text-base"
              >
                <option value="all">All Locations</option>
                <option value="Delhi">Delhi</option>
                <option value="Mumbai">Mumbai</option>
                <option value="Bangalore">Bangalore</option>
                <option value="Kolkata">Kolkata</option>
              </select>
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="max-w-4xl mx-auto">
          {loading ? (
            <div className="grid grid-cols-1 gap-6">
              {[...Array(3)].map((_, index) => (
                <div key={index} className="bg-white rounded-2xl shadow-md p-5 animate-pulse">
                  <div className="h-6 bg-gray-200 rounded w-3/4 mb-4"></div>
                  <div className="h-4 bg-gray-100 rounded w-full mb-2"></div>
                  <div className="h-4 bg-gray-100 rounded w-5/6 mb-2"></div>
                  <div className="h-4 bg-gray-100 rounded w-1/2"></div>
                </div>
              ))}
            </div>
          ) : error ? (
            <p className="text-center text-red-500 text-lg font-semibold animate-bounce">
              {error}
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-6">
              {serviceProviders.length === 0 ? (
                <p className="text-center text-gray-500 text-lg font-medium animate-fade-in">
                  No service providers found for this category and location.
                </p>
              ) : (
                serviceProviders.map((provider) => (
                  <div
                    key={provider.id}
                    className="bg-white rounded-2xl shadow-lg p-5 transform transition-all duration-300 hover:scale-[1.02] hover:shadow-xl border border-gray-100"
                  >
                    <h2 className="text-lg sm:text-xl font-bold text-gray-800 truncate">{provider.name}</h2>
                    <p className="text-gray-600 text-sm mt-1">
                      {provider.experience} years | ⭐ {provider.rating}
                    </p>
                    <p className="text-gray-700 text-sm sm:text-base mt-2 line-clamp-3">{provider.description}</p>
                    <p className="font-semibold text-green-600 text-sm sm:text-base mt-2">💰 {provider.hourlyPrice}</p>
                    <div className="flex flex-col sm:flex-row justify-between items-center mt-1 gap-3">
                      <p className="text-gray-500 text-sm">📍 {provider.Address}</p>
                      <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                        <button
                          onClick={() => navigate(`/Service-provider-Profile-Details/${provider.id}`)} // Navigate to profile with provider.id
                          className="w-full sm:w-auto px-4 py-2 bg-gradient-to-r from-gray-500 to-gray-700 text-white rounded-lg shadow-md hover:from-gray-600 hover:to-gray-800 transition-all duration-200 transform hover:scale-105 active:bg-gray-900"
                        >
                          View More Details
                        </button>
                        <button
                            onClick={() => navigate(`/booking/${authUser._id}/${provider.id}`)}
                          className="w-full sm:w-auto px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg shadow-md hover:from-blue-600 hover:to-indigo-700 transition-all duration-200 transform hover:scale-105 active:bg-indigo-800"
                        >
                          Book Now
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>
      <AboutUsSection />
    </>
  );
};

export default CommunityPage;