import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../assets/commponents/Navbar";
import AboutUsSection from "../assets/commponents/AboutUsSection ";
import { FaStar, FaCalendarAlt, FaMoneyBillWave } from "react-icons/fa";
import toast from "react-hot-toast";
import axios from "axios";
import { useAuth } from "../context/UserContextProvider";

const BookingPage = () => {
  
  const { uid,sid } = useParams();
  const navigate = useNavigate();
  const { authUser } = useAuth();
  
  const [booking, setBooking] = useState({ date: "", time: "", duration: 1 });
  const [user, setUser] = useState({});
  const [serviceProvider, setServiceProvider] = useState({});
  const [paymentStatus, setPaymentStatus] = useState("pending");
  const [price, setPrice] = useState(0);
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const fetchServiceProvider = async () => {
      try {
        let id=sid;
        const res = await axios.get(`http://localhost:3000/service/profile/${id}`);        
       const provider=res.data.sp;
      
          const newsp = {
            id: provider._id,
            profileImage: provider.profileImage.url,
            name: `${provider.firstName} ${provider.lastName}`,
            rating: provider.reviews.length > 0 
              ? (provider.reviews.reduce((sum, review) => sum + review.rating, 0) / provider.reviews.length).toFixed(1) 
              : "N/A",
            description: provider.description || `Expert ${provider.service.name} with quality service.`,
            Address: `${provider.Address.Local},${provider.Address.District},${provider.Address.State}`,
            experience: provider.experience,
            service:provider.service.name,
            price:provider.service.price,
            availability:provider.availability,
            pricingModel: provider.service.pricingModel === "Hourly" 
              ? `₹${provider.service.price}/hr` 
              : `₹${provider.service.price} (Fixed)`,
          }
          setServiceProvider(newsp);
      } catch (error) {
        toast.error("Failed to fetch service provider.");
      }
    };
    fetchServiceProvider();
    const fetchUser = async () => {
      try {
        let id=uid;
        const res = await axios.get(`http://localhost:3000/user/profile/${id}`);
        setUser(res.data.User);
        
      } catch (error) {
        toast.error("Failed to fetch service provider.");
      }
    };
    fetchUser();
  
  }, [uid,sid]);
   
  useEffect(() => {
    if (serviceProvider) {
      const totalPrice =
        serviceProvider?.service?.pricingModel === "Hourly"
          ? serviceProvider?.service?.price * booking.duration
          : serviceProvider?.service?.price;
      setPrice(totalPrice);
    }
  }, [serviceProvider, booking.duration]);

  const handleBookingChange = (e) => {
    const { name, value } = e.target;
    setBooking((prev) => ({ ...prev, [name]: value }));
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    if (!booking.date || !booking.time || (serviceProvider?.service?.pricingModel === "Hourly"
      ? `₹${serviceProvider?.service?.price}/hr`
      : `₹${serviceProvider?.service?.price} (Fixed)`)
    ) {
      toast.error("Please complete all fields.");
      return;
    }
    setPaymentStatus("ready");
  };

  const handlePayment = async () => {
    setPaymentStatus("processing");
    try {
      await axios.post("http://localhost:3000/booking/book-my-service", {
        user: user.id,
        serviceProvider: serviceProvider.id,
        serviceDate: booking.date,
        transactionId: "123",
        price: price,
      });
      toast.success("Service booked successfully!");
      setPaymentStatus("completed");
    } catch (error) {
      toast.error(error.response?.data?.error || "Payment failed.");
      setPaymentStatus("failed");
    }
  };
  const totalPrice = serviceProvider.pricingModel === "Hourly" ? serviceProvider.price * booking.duration : serviceProvider.price;


  return (
    <>
      <Navbar />

      <div
        className={`min-h-screen py-8 px-4 sm:px-6 lg:px-8 transition-colors duration-500 ${
          theme === "light" ? "bg-gradient-to-br from-gray-100 to-gray-300" : "bg-gradient-to-br from-gray-800 to-gray-900"
        }`}
      >
        {/* Theme Toggle */}
        <button
          onClick={() => setTheme(theme === "light" ? "dark" : "light")}
          className="fixed top-4 right-4 z-50 p-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-full shadow-lg hover:scale-110 transition-all duration-300"
        >
          {theme === "light" ? "🌙 Dark" : "☀️ Light"}
        </button>

        <div className="max-w-5xl mx-auto">
          {/* Profile Card */}
          <div className="relative bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-6 mb-8 transform hover:scale-[1.02] transition-all duration-500">
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 rounded-3xl -z-10"></div>
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
              <img
                src={serviceProvider.profileImage}
                alt={serviceProvider.name}
                className="w-24 h-24 sm:w-32 sm:h-32 rounded-full border-4 border-indigo-500 shadow-lg object-cover transform hover:rotate-6 transition-all duration-300"
              />
              <div className="text-center sm:text-left">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
                {serviceProvider.name} 
                </h1>
                <p className="text-lg font-semibold text-gray-700 dark:text-gray-300">{serviceProvider.service}</p>
                <p className="text-gray-600 dark:text-gray-400">
                  <FaMoneyBillWave className="inline mr-2 text-green-500" />
                  {serviceProvider.pricingModel === "Hourly" ? `₹${serviceProvider.price}/hr` : `₹${serviceProvider.price} (Fixed)`}
                </p>
                <p className="text-gray-600 dark:text-gray-400">
                  📍 {serviceProvider.Address} | Exp: {serviceProvider.experience} years
                </p>
                <p className={`mt-2 text-sm font-medium ${serviceProvider.availability ? "text-green-500" : "text-red-500"}`}>
                  {serviceProvider.availability ? "Available Now" : "Currently Unavailable"}
                </p>
              </div>
            </div>
          </div>

          {/* Booking Form */}
          {paymentStatus === "pending" && (
            <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-6 mb-8">
              <h2 className="text-xl sm:text-2xl font-bold text-indigo-600 dark:text-indigo-400 mb-6 flex items-center">
                <FaCalendarAlt className="mr-2" /> Schedule Your Booking
              </h2>
              <form onSubmit={handleBookingSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">Date</label>
                    <input
                      type="date"
                      name="date"
                      value={booking.date}
                      onChange={handleBookingChange}
                      min={new Date().toISOString().split("T")[0]}
                      className="w-full p-3 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all duration-300"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">Time</label>
                    <input
                      type="time"
                      name="time"
                      value={booking.time}
                      onChange={handleBookingChange}
                      className="w-full p-3 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all duration-300"
                      required
                    />
                  </div>
                </div>
                {serviceProvider.pricingModel === "Hourly" && (
                  <div>
                    <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">Duration (Hours)</label>
                    <input
                      type="number"
                      name="duration"
                      value={booking.duration}
                      onChange={handleBookingChange}
                      min="1"
                      max="24"
                      className="w-full p-3 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all duration-300"
                      required
                    />
                  </div>
                )}
                <div className="text-center">
                  <p className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-4">
                    Total: ₹{totalPrice}
                  </p>
                  <button
                    type="submit"
                    disabled={!serviceProvider.availability}
                    className={`w-full sm:w-auto px-8 py-3 bg-gradient-to-r ${
                      serviceProvider.availability
                        ? "from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700"
                        : "from-gray-500 to-gray-600 cursor-not-allowed"
                    } text-white rounded-lg shadow-lg transition-all duration-300 transform hover:scale-105 disabled:opacity-50`}
                  >
                    Proceed to Payment
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Payment Section */}
          {paymentStatus !== "pending" && (
            <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-6 mb-8">
              <h2 className="text-xl sm:text-2xl font-bold text-blue-600 dark:text-blue-400 mb-6 flex items-center">
                <FaMoneyBillWave className="mr-2" /> Payment
              </h2>
              {paymentStatus === "ready" && (
                <div className="text-center">
                  <p className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-4">
                    Total Amount: ₹{totalPrice}
                  </p>
                  <button
                    onClick={handlePayment}
                    className="w-full sm:w-auto px-8 py-3 bg-gradient-to-r from-green-500 to-teal-500 text-white rounded-lg shadow-lg hover:from-green-600 hover:to-teal-600 transition-all duration-300 transform hover:scale-105"
                  >
                    Pay Now
                  </button>
                </div>
              )}
              {paymentStatus === "processing" && (
                <div className="text-center">
                  <p className="text-gray-600 dark:text-gray-400 mb-4 animate-pulse">Processing Payment...</p>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
                    <div className="bg-indigo-600 h-2.5 rounded-full animate-pulse" style={{ width: "75%" }}></div>
                  </div>
                </div>
              )}
              {paymentStatus === "completed" && (
                <div className="text-center">
                  <p className="text-green-600 dark:text-green-400 font-semibold text-lg">Payment Successful!</p>
                  <p className="text-gray-600 dark:text-gray-400 mt-2">Your booking is confirmed.</p>
                </div>
              )}
            </div>
          )}

          {/* Add Review Section */}
          {paymentStatus === "completed" && (
            <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-6 mb-8">
              <h2 className="text-xl sm:text-2xl font-bold text-purple-600 dark:text-purple-400 mb-6 flex items-center">
                <FaStar className="mr-2" /> Add Your Review
              </h2>
              {reviewSubmitted ? (
                <p className="text-green-600 dark:text-green-400 text-center text-lg font-semibold animate-fade-in">
                  Thank you for your review!
                </p>
              ) : (
                <form onSubmit={handleReviewSubmit} className="space-y-6">
                  <div>
                    <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">Rating</label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <FaStar
                          key={star}
                          className={`cursor-pointer text-2xl transition-colors duration-200 ${
                            star <= newReview.rating ? "text-yellow-400" : "text-gray-300 dark:text-gray-600"
                          }`}
                          onClick={() => setNewReview({ ...newReview, rating: star })}
                        />
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">Comment</label>
                    <textarea
                      value={newReview.comment}
                      onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                      className="w-full p-3 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all duration-300"
                      rows="4"
                      placeholder="Share your experience..."
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full sm:w-auto px-8 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-lg shadow-lg hover:from-purple-700 hover:to-indigo-700 transition-all duration-300 transform hover:scale-105"
                  >
                    Submit Review
                  </button>
                </form>
              )}
            </div>
          )}

          {/* Reviewed Section
          <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-6">
            <h2 className="text-xl sm:text-2xl font-bold text-purple-600 dark:text-purple-400 mb-6 flex items-center">
              <FaStar className="mr-2" /> Past Reviews
            </h2>
            <div className="space-y-6">
              {serviceProvider.reviews.length > 0 ? (
                serviceProvider.reviews.map((review, index) => (
                  <div
                    key={review._id}
                    className="bg-gray-50 dark:bg-gray-700 p-4 rounded-xl shadow-md transform transition-all duration-300 hover:scale-[1.02] animate-fade-in"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full flex items-center justify-center text-white font-bold">
                        {review.user[0]}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-800 dark:text-gray-200">{review.user}</p>
                        <div className="flex gap-1">
                          {[...Array(5)].map((_, i) => (
                            <FaStar
                              key={i}
                              className={`text-sm ${i < review.rating ? "text-yellow-400" : "text-gray-300 dark:text-gray-600"}`}
                            />
                          ))}
                        </div>
                        <p className="text-gray-600 dark:text-gray-400 mt-1">{review.comment}</p>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-gray-500 dark:text-gray-400 text-center">No reviews yet.</p>
              )}
            </div>
          </div> */}
        </div>
      </div>

      <AboutUsSection />
    </>
  );
};

export default BookingPage;
