import { API_URL } from "../config";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Navbar from "../assets/commponents/Navbar";
import AboutUsSection from "../assets/commponents/AboutUsSection ";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/UserContextProvider";
import { PointsMap } from "../assets/commponents/MapView";

const HomeService = () => {
  const { id } = useParams();
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { authUser } = useAuth();

  const handleBookNow = (providerId) => {
    if (!authUser) {
      navigate("/login", { state: { redirectTo: `/booking/user/${providerId}` } });
      return;
    }
    navigate(`/booking/${authUser._id}/${providerId}`);
  };


  useEffect(() => {
    const fetchServiceData = async () => {
      try {
        const res = await axios.get(`${API_URL}/service/get-service/${id}`);
        const serviceData = res.data.service;

        if (!serviceData) {
          console.warn("No service found for ID:", id);
          return;
        }

        setService(serviceData);
        console.log(serviceData);
        
        
      } catch (err) {
        console.error("Fetch error:", err.response ? err.response.data : err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchServiceData();
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-gray-600 text-lg">Loading...</p>
      </div>
    );
  }

  if (!service) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-red-600 text-lg">Service not found.</p>
      </div>
    );
  }

  return (
    <>
      <Navbar />
      <div className="max-w-5xl mx-auto p-4 sm:p-6 lg:p-8">
        {/* Service Header */}
        <div className="bg-white shadow-md rounded-2xl p-6 border border-gray-200 flex flex-col sm:flex-row items-center gap-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">{service.name}</h2>
        </div>

        {/* Providers List */}
        {service.providers.length > 0 ? (
          <div className="mt-8">
            <h3 className="text-xl font-semibold text-gray-700 text-center sm:text-left">
              Available Service Providers:
            </h3>

            {/* All providers of this service on the map */}
            <div className="mt-4">
              <PointsMap
                points={service.providers.map((p) => ({
                  id: p._id,
                  lat: p.location?.latitude,
                  lng: p.location?.longitude,
                  title: `${p.firstName} ${p.lastName}`,
                  text: `${p.Address?.Local}, ${p.Address?.District}`,
                }))}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
              {service.providers.map((provider,idx) => (
              //  <p key={idx}>{ provider}</p>
                <div key={idx}  className="bg-white p-6 rounded-xl shadow-lg border border-gray-200 transform transition duration-300 hover:scale-105">
                  <div key={idx} className="flex flex-col items-center text-center sm:text-left sm:items-start">
                    <h4 className="text-lg font-semibold text-gray-800">
                      {provider.firstName} {provider.lastName}
                    </h4>
                    <p className="text-sm text-gray-600">{provider.experience} years of experience</p>
                    <p className="text-gray-700 text-sm">📍 {provider.Address?.Local}, {provider.Address?.District}, {provider.Address?.State}</p>
                    <p className="font-semibold text-green-600 text-sm mt-2">
                      💰 ₹{provider.service.price} {provider.service.pricingModel === "Hourly" ? "/hr" : "(Fixed)"}
                    </p>
                    <button
                      onClick={() => navigate(`/Service-provider-Profile-Details/${provider._id}`)}
                      className="mt-4 px-4 py-2 w-full bg-gray-500 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 transition-all"
                    >
                      View More Details
                    </button>
                    <button
                      onClick={() => handleBookNow(provider._id)}
                      className="mt-4 px-4 py-2 w-full bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 transition-all"
                    >
                      Book Now
                    </button>
                  </div>
                </div>
                 
              ))}
            </div>
          </div>
        ) : (
          <p className="mt-6 text-center text-gray-500">No service providers available for this category.</p>
        )}
      </div>
      <AboutUsSection />
    </>
  );
};

export default HomeService;
