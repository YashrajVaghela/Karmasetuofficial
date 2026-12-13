import { API_URL } from "../config";
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../assets/commponents/Navbar";
import AboutUsSection from "../assets/commponents/AboutUsSection ";
import axios from "axios";
import { useAuth } from "../context/UserContextProvider";
import { PointsMap, hasLocation } from "../assets/commponents/MapView";

const ServiceDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { authUser } = useAuth();

  const handleBookNow = () => {
    if (!authUser) {
      navigate("/login", { state: { redirectTo: `/booking/user/${id}` } });
      return;
    }
    navigate(`/booking/${authUser._id}/${id}`);
  };
  const [profile, setProfile] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Reset scroll position to top on page load
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  // Fetch profile data
  useEffect(() => {
    const fetchServiceProviders = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`${API_URL}/service/profile/${id}`);
        const result = res.data.sp;

        const newProfile = {
          name: `${result.firstName} ${result.lastName}`,
          profession: result.service.name,
          address: `${result.Address.Local}, ${result.Address.District}, ${result.Address.State}`,
          experience: result.experience ? `${result.experience} years` : "Not specified",
          bio: result.bio || `Passionate ${result.service.name} with extensive experience in residential and commercial projects. Committed to providing top-tier service with attention to detail.`,
          profileImage: result.profileImage?.url || "https://via.placeholder.com/150",
          rating: result.rating?.average ? result.rating.average : "N/A",
          totalRatings: result.rating?.totalRatings || 0,
          pricing: result.service.pricingModel === "Hourly" 
            ? `₹${result.service.price}/hr` 
            : `₹${result.service.price} (Fixed)`,
          availability: result.availability ? "Available" : "Busy",
          isVerified: result.isVerified || false,
          isAvailable: result.availability,
          lat: result.location?.latitude,
          lng: result.location?.longitude,
        };
        setProfile(newProfile);
        setLoading(false);
      } catch (err) {
        console.error("Fetch error:", err.response ? err.response.data : err.message);
        setError("Failed to load profile. Please try again later.");
        setLoading(false);
      }
    };

    fetchServiceProviders();
  }, [id]);

  // Previous Work State
  const [previousWork] = useState([
    { id: 1, address: "123 Main St, New York, NY", description: "Installed new wiring." },
    { id: 2, address: "456 Elm St, New York, NY", description: "Repaired circuit breaker." },
    { id: 3, address: "789 Maple St, New York, NY", description: "Rewired the office." },
    { id: 4, address: "321 Oak St, New York, NY", description: "Upgraded electrical panel." },
    { id: 5, address: "654 Pine St, New York, NY", description: "Installed lighting fixtures." },
  ]);
  const [showMoreWork, setShowMoreWork] = useState(false);

  // Reviews State
  const [reviews] = useState([
    { id: 1, user: "Alice", rating: 5, comment: "Excellent service!" },
    { id: 2, user: "Bob", rating: 4, comment: "Very professional." },
  ]);

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
          {loading ? (
            <div className="p-6 animate-pulse">
              <div className="flex flex-col md:flex-row items-center gap-6">
                <div className="w-32 h-32 bg-gray-300 rounded-full"></div>
                <div className="flex-1 space-y-4">
                  <div className="h-8 bg-gray-300 rounded w-1/2"></div>
                  <div className="h-6 bg-gray-300 rounded w-1/3"></div>
                  <div className="h-4 bg-gray-300 rounded w-3/4"></div>
                  <div className="h-4 bg-gray-300 rounded w-2/3"></div>
                </div>
              </div>
            </div>
          ) : error ? (
            <p className="p-6 text-center text-red-500 text-lg font-semibold">{error}</p>
          ) : (
            <>
              {/* Profile Section */}
              <div className="p-6 bg-white border-b border-gray-200 animate-fade-in">
                <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
                  <div className="relative group">
                    <img
                      src={profile.profileImage}
                      alt={`${profile.name}'s profile`}
                      className="w-32 h-32 rounded-full object-cover border-4 border-indigo-500 shadow-lg transition-transform duration-300 group-hover:scale-105"
                    />
                    {profile.isVerified && (
                      <span className="absolute top-0 right-0 bg-blue-500 text-white text-xs font-semibold px-2 py-1 rounded-full shadow">
                        Verified
                      </span>
                    )}
                  </div>
                  <div className="flex-1 space-y-4 text-center md:text-left">
                    <div>
                      <h2 className="text-3xl font-bold text-gray-900">{profile.name}</h2>
                      <p className="text-xl text-indigo-600 capitalize mt-1">{profile.profession}</p>
                    </div>
                    <div className="flex flex-wrap justify-center md:justify-start gap-4">
                      <div className="flex items-center gap-2 bg-gray-100 px-3 py-1 rounded-full text-sm text-gray-700">
                        <span className="text-gray-500">📍</span>
                        <span>{profile.address}</span>
                      </div>
                      <div className="flex items-center gap-2 bg-gray-100 px-3 py-1 rounded-full text-sm text-gray-700">
                        <span className="text-gray-500">🕒</span>
                        <span>{profile.experience}</span>
                      </div>
                      <div className="flex items-center gap-2 bg-gray-100 px-3 py-1 rounded-full text-sm text-gray-700">
                        <span className="text-yellow-400">⭐</span>
                        <span>{profile.rating} ({profile.totalRatings} reviews)</span>
                      </div>
                      <div className="flex items-center gap-2 bg-gray-100 px-3 py-1 rounded-full text-sm text-gray-700">
                        <span className="text-green-500">💰</span>
                        <span>{profile.pricing}</span>
                      </div>
                      <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm ${profile.availability === "Available" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                        <span>{profile.availability}</span>
                      </div>
                    </div>
                    <p className="text-gray-600 leading-relaxed">{profile.bio}</p>
                    <button
                      onClick={handleBookNow}
                      disabled={!profile.isAvailable}
                      className="mt-4 px-8 py-3 bg-gradient-to-r from-indigo-600 to-blue-500 text-white font-semibold rounded-lg shadow-md hover:from-indigo-700 hover:to-blue-600 transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-indigo-400 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </div>

              {/* Location Section */}
              {hasLocation(profile.lat, profile.lng) && (
                <div className="p-6 border-b border-gray-200">
                  <h3 className="text-xl font-bold text-blue-600 mb-4">Location</h3>
                  <PointsMap
                    height="300px"
                    points={[{ id: id, lat: profile.lat, lng: profile.lng, title: profile.name, text: profile.address }]}
                  />
                </div>
              )}

              {/* Previous Work Section */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-orange-600 mb-4">Previous Work</h3>
                <div className="space-y-4">
                  {previousWork.slice(0, showMoreWork ? previousWork.length : 3).map((work) => (
                    <div key={work.id} className="border-b border-gray-200 pb-3">
                      <p className="text-gray-500 text-sm">📍 {work.address}</p>
                      <p className="text-gray-700">{work.description}</p>
                    </div>
                  ))}
                </div>
                {previousWork.length > 3 && (
                  <button
                    onClick={() => setShowMoreWork(!showMoreWork)}
                    className="mt-4 text-blue-500 hover:underline focus:outline-none"
                  >
                    {showMoreWork ? "See Less" : "See More"}
                  </button>
                )}
              </div>

              {/* Reviews & Ratings Section */}
              <div className="p-6 bg-gray-50 border-t border-gray-200">
                <h3 className="text-xl font-bold text-purple-600 mb-4">Reviews & Ratings</h3>
                {reviews.length === 0 ? (
                  <p className="text-gray-500">No reviews yet.</p>
                ) : (
                  <div className="space-y-4">
                    {reviews.map((review) => (
                      <div key={review.id} className="border-b border-gray-200 pb-3">
                        <p className="font-semibold text-gray-800">{review.user}</p>
                        <p className="text-yellow-500 text-sm">⭐ {review.rating}/5</p>
                        <p className="text-gray-600">{review.comment}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
      <AboutUsSection />
    </>
  );
};

export default ServiceDetails;