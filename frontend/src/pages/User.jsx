import { API_URL } from "../config";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import Navbar from "../assets/commponents/Navbar";
import AboutUsSection from "../assets/commponents/AboutUsSection ";
import { useAuth } from "../context/UserContextProvider";
import { PointsMap, hasLocation } from "../assets/commponents/MapView";

// Loads the Razorpay popup script one time
function loadRazorpayScript() {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

const statusColors = {
  Pending: "bg-yellow-100 text-yellow-700",
  Accepted: "bg-green-100 text-green-700",
  Rejected: "bg-red-100 text-red-700",
  Ongoing: "bg-blue-100 text-blue-700",
  Completed: "bg-gray-200 text-gray-700",
};

const User = () => {
  const { authUser } = useAuth();
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");
  const authHeader = { headers: { Authorization: `Bearer ${token}` } };

  const fetchBookings = async () => {
    try {
      const res = await axios.get(`${API_URL}/booking/my-bookings`, authHeader);
      setBookings(res.data.bookings);
    } catch (err) {
      toast.error("Could not load your bookings");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!authUser) {
      navigate("/login");
      return;
    }
    fetchBookings();
  }, [authUser]);

  const handlePay = async (booking) => {
    const loaded = await loadRazorpayScript();
    if (!loaded) {
      toast.error("Could not load Razorpay. Check your internet.");
      return;
    }

    try {
      // 1) Ask our backend to create the order
      const res = await axios.post(
        `${API_URL}/api/create-order`,
        { bookingId: booking._id },
        authHeader
      );
      const { order, key } = res.data;

      // 2) Open the Razorpay popup
      const options = {
        key: key,
        amount: order.amount,
        currency: order.currency,
        name: "KarmaSetu",
        description: `Payment for ${booking.serviceProvider?.service?.name || "service"}`,
        order_id: order.id,
        prefill: {
          name: `${authUser.fullname.firstName} ${authUser.fullname.lastName || ""}`,
          email: authUser.email,
          contact: authUser.phone,
        },
        // 3) After payment, ask our backend to verify it
        handler: async (response) => {
          try {
            await axios.post(
              `${API_URL}/api/verify-payment`,
              { ...response, bookingId: booking._id },
              authHeader
            );
            toast.success("Payment successful!");
            fetchBookings();
          } catch (err) {
            toast.error(err.response?.data?.error || "Payment verification failed");
          }
        },
      };
      const razorpay = new window.Razorpay(options);
      razorpay.open();
    } catch (err) {
      toast.error(err.response?.data?.error || "Could not start payment");
    }
  };

  if (!authUser) return null;

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="max-w-5xl mx-auto p-4 sm:p-6">
        {/* Profile */}
        <div className="bg-white shadow-lg rounded-lg p-6 flex flex-col md:flex-row gap-6">
          <div className="flex flex-col items-center md:w-1/3">
            <img
              className="w-36 h-36 rounded-full object-cover border-4 border-gray-300"
              src={authUser.profileImage?.url || "https://via.placeholder.com/150"}
              alt="User Profile"
            />
          </div>
          <div className="md:w-2/3">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 border-b pb-2">
              {authUser.fullname.firstName} {authUser.fullname.lastName}
            </h2>
            <p className="text-gray-700"><b>Email:</b> {authUser.email}</p>
            <p className="text-gray-700"><b>Phone:</b> {authUser.phone}</p>
            <p className="text-gray-700">
              <b>Address:</b> {authUser.Address?.Local}, {authUser.Address?.District}, {authUser.Address?.State}
            </p>
          </div>
        </div>

        {/* My location */}
        {hasLocation(authUser.location?.latitude, authUser.location?.longitude) && (
          <div className="bg-white shadow-lg rounded-lg p-6 mt-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">My Location</h3>
            <PointsMap
              height="250px"
              points={[
                {
                  id: authUser._id,
                  lat: authUser.location.latitude,
                  lng: authUser.location.longitude,
                  title: "You",
                  text: authUser.Address?.Local,
                },
              ]}
            />
          </div>
        )}

        {/* Bookings */}
        <div className="bg-white shadow-lg rounded-lg p-6 mt-6">
          <h3 className="text-xl font-bold text-indigo-600 mb-4">My Bookings</h3>
          {loading ? (
            <p className="text-gray-500">Loading...</p>
          ) : bookings.length === 0 ? (
            <p className="text-gray-500">No bookings yet.</p>
          ) : (
            <div className="space-y-4">
              {bookings.map((b) => (
                <div key={b._id} className="border rounded-lg p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold text-gray-800">
                      {b.serviceProvider
                        ? `${b.serviceProvider.firstName} ${b.serviceProvider.lastName} (${b.serviceProvider.service.name})`
                        : "Provider removed"}
                    </p>
                    <p className="text-gray-600 text-sm">
                      {b.serviceDate ? new Date(b.serviceDate).toLocaleDateString() : ""} at {b.serviceTime}
                      {b.duration > 1 ? ` for ${b.duration} hours` : ""}
                    </p>
                    <p className="text-gray-700 font-semibold">₹{b.price}</p>
                    {b.status === "Accepted" && b.serviceProvider && (
                      <p className="text-gray-600 text-sm">Provider phone: {b.serviceProvider.phone}</p>
                    )}
                  </div>
                  <div className="flex flex-col items-start sm:items-end gap-2">
                    <span className={`px-3 py-1 rounded-full text-sm ${statusColors[b.status] || ""}`}>
                      {b.status}
                    </span>
                    {b.paymentStatus === "Paid" ? (
                      <span className="text-green-600 text-sm font-semibold">Paid ✔</span>
                    ) : b.status === "Accepted" ? (
                      <button
                        onClick={() => handlePay(b)}
                        className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
                      >
                        Pay Now
                      </button>
                    ) : b.status === "Pending" ? (
                      <span className="text-gray-500 text-sm">Waiting for provider</span>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <AboutUsSection />
    </div>
  );
};

export default User;
