import { API_URL } from "../config";
import React, { useState, useEffect } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import Navbar from "../assets/commponents/Navbar";
import AboutUsSection from "../assets/commponents/AboutUsSection ";
import { FaCalendarAlt, FaMoneyBillWave } from "react-icons/fa";
import { toast } from "react-toastify";
import axios from "axios";
import { useAuth } from "../context/UserContextProvider";
import { PointsMap, hasLocation } from "../assets/commponents/MapView";

const BookingPage = () => {
  const { sid } = useParams(); // service provider id
  const navigate = useNavigate();
  const { authUser } = useAuth();
  const [booking, setBooking] = useState({ date: "", time: "", duration: 1 });
  const [provider, setProvider] = useState(null);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  // Only a logged-in user can book
  useEffect(() => {
    if (!authUser) {
      toast.info("Please login as a user to book a service");
      navigate("/login", { state: { redirectTo: `/booking/user/${sid}` } });
    }
  }, [authUser]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    const fetchServiceProvider = async () => {
      try {
        const res = await axios.get(`${API_URL}/service/profile/${sid}`);
        setProvider(res.data.sp);
      } catch (error) {
        toast.error("Failed to fetch service provider.");
      }
    };
    fetchServiceProvider();
  }, [sid]);

  if (!provider) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-gray-600 text-lg">Loading...</p>
      </div>
    );
  }

  const isHourly = provider.service.pricingModel === "Hourly";
  const priceText = isHourly ? `₹${provider.service.price}/hr` : `₹${provider.service.price} (Fixed)`;
  const totalPrice = isHourly ? provider.service.price * Number(booking.duration || 1) : provider.service.price;

  const handleBookingChange = (e) => {
    const { name, value } = e.target;
    setBooking({ ...booking, [name]: value });
  };

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    if (!booking.date || !booking.time) {
      toast.error("Please select date and time.");
      return;
    }
    setSending(true);
    try {
      await axios.post(
        `${API_URL}/booking/book-my-service`,
        {
          serviceProvider: provider._id,
          serviceDate: booking.date,
          serviceTime: booking.time,
          duration: booking.duration,
        },
        { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
      );
      toast.success("Booking request sent!");
      setSent(true);
    } catch (error) {
      toast.error(error.response?.data?.error || error.response?.data?.message || "Booking failed.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="relative">
      <Navbar />
      <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-100 to-gray-300">
        <div className="max-w-5xl mx-auto">
          {/* Profile Card */}
          <div className="bg-white rounded-3xl shadow-2xl p-6 mb-8">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
              <img
                src={provider.profileImage?.url || "https://via.placeholder.com/150"}
                alt={provider.firstName}
                className="w-24 h-24 sm:w-32 sm:h-32 rounded-full border-4 border-indigo-500 shadow-lg object-cover"
              />
              <div className="text-center sm:text-left">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-indigo-600">
                  {provider.firstName} {provider.lastName}
                </h1>
                <p className="text-lg font-semibold text-gray-700">{provider.service.name}</p>
                <p className="text-gray-600">
                  <FaMoneyBillWave className="inline mr-2 text-green-500" />
                  {priceText}
                </p>
                <p className="text-gray-600">
                  📍 {provider.Address.Local}, {provider.Address.District}, {provider.Address.State} | Exp:{" "}
                  {provider.experience} years
                </p>
                <p className={`mt-2 text-sm font-medium ${provider.availability ? "text-green-500" : "text-red-500"}`}>
                  {provider.availability ? "Available Now" : "Currently Unavailable"}
                </p>
              </div>
            </div>

            {/* Provider location on map */}
            {hasLocation(provider.location?.latitude, provider.location?.longitude) && (
              <div className="mt-6">
                <PointsMap
                  height="250px"
                  points={[
                    {
                      id: provider._id,
                      lat: provider.location.latitude,
                      lng: provider.location.longitude,
                      title: `${provider.firstName} ${provider.lastName}`,
                      text: provider.service.name,
                    },
                  ]}
                />
              </div>
            )}
          </div>

          {/* After the request is sent */}
          {sent ? (
            <div className="bg-green-100 border-l-4 border-green-500 text-green-700 p-6 mb-8 rounded-lg">
              <p className="font-semibold text-lg">Request sent!</p>
              <p>
                The service provider will accept or reject your request. After they accept, you can pay from{" "}
                <Link to={`/user/${authUser?._id}`} className="underline font-semibold">
                  My Bookings
                </Link>
                .
              </p>
            </div>
          ) : (
            /* Booking Form */
            <div className="bg-white rounded-3xl shadow-2xl p-6 mb-8">
              <h2 className="text-xl sm:text-2xl font-bold text-indigo-600 mb-6 flex items-center">
                <FaCalendarAlt className="mr-2" /> Schedule Your Booking
              </h2>
              <form onSubmit={handleBookingSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Date</label>
                    <input
                      type="date"
                      name="date"
                      value={booking.date}
                      onChange={handleBookingChange}
                      min={new Date().toISOString().split("T")[0]}
                      className="w-full p-3 bg-gray-50 border border-gray-300 rounded-lg"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Time</label>
                    <input
                      type="time"
                      name="time"
                      value={booking.time}
                      onChange={handleBookingChange}
                      className="w-full p-3 bg-gray-50 border border-gray-300 rounded-lg"
                      required
                    />
                  </div>
                </div>
                {isHourly && (
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Duration (Hours)</label>
                    <input
                      type="number"
                      name="duration"
                      value={booking.duration}
                      onChange={handleBookingChange}
                      min="1"
                      max="24"
                      className="w-full p-3 bg-gray-50 border border-gray-300 rounded-lg"
                      required
                    />
                  </div>
                )}
                <div className="text-center">
                  <p className="text-lg font-semibold text-gray-700 mb-4">Total: ₹{totalPrice}</p>
                  <button
                    type="submit"
                    disabled={!provider.availability || sending}
                    className="w-full sm:w-auto px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {sending ? "Sending..." : "Send Booking Request"}
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
        <AboutUsSection />
      </div>
    </div>
  );
};

export default BookingPage;
