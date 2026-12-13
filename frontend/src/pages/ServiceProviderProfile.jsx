import { API_URL } from "../config";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Navbar from "../assets/commponents/Navbar";
import AboutUsSection from "../assets/commponents/AboutUsSection ";
import axios from "axios";
import { toast } from "react-toastify";
import { useServiceProviderAuth } from "../context/ServiceProviderContextProvider";
import { PointsMap, hasLocation } from "../assets/commponents/MapView";



const ServiceProviderProfile = () => {
  const { id } = useParams();
  const [profile, setProfile] = useState({});
  const [previousWork, setPreviousWork] = useState([
    { id: 1, address: "123 Main St, New York, NY", description: "Installed new wiring." },
    { id: 2, address: "456 Elm St, New York, NY", description: "Repaired circuit breaker." },
    { id: 3, address: "789 Maple St, New York, NY", description: "Rewired the office." },
    { id: 4, address: "321 Oak St, New York, NY", description: "Upgraded electrical panel." },
    { id: 5, address: "654 Pine St, New York, NY", description: "Installed lighting fixtures." },
  ]);
  const [notification, setNotification] = useState([])
  const [newPost, setNewPost] = useState({ address: "", description: "" });
  const [gallery, setGallery] = useState([]);
  const [newGalleryImage, setNewGalleryImage] = useState({ image: "", description: "" });
  const [showMoreGallery, setShowMoreGallery] = useState(false);
  const [editGalleryId, setEditGalleryId] = useState(null);
  const [showMoreWork, setShowMoreWork] = useState(false);
  const [reviews, setReviews] = useState([
    { id: 1, user: "Alice", rating: 5, comment: "Excellent service!" },
    { id: 2, user: "Bob", rating: 4, comment: "Very professional." },
  ]);
  const [services, setServices] = useState([
    { id: 1, name: "Electrical Repair", price: 500, timing: "9:00 AM - 5:00 PM" },
  ]);
  const [newService, setNewService] = useState({ name: "", price: "", timing: "" });

  const { serviceProvider } = useServiceProviderAuth();
  // Booking requests are private: only show them to this provider
  const isOwner = serviceProvider && serviceProvider._id === id;
  const authHeader = { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } };

  async function myfun() {
    if (!isOwner) return;
    try {
      const res = await axios.get(`${API_URL}/notify/notification/${id}`, authHeader);
      setNotification(res.data.response);
    } catch (err) {
      console.error("Fetch error:", err.response ? err.response.data : err.message);
    }
  }
  useEffect(() => {
    myfun();
  }, [id, isOwner]);


  useEffect(() => {
    const fetchServiceProviders = async () => {
      try {
        let res = await axios.get(`${API_URL}/service/profile/${id}`);
        let result = res.data.sp;
        let newprofile = {
          name: `${result.firstName} ${result.lastName}`,
          profession: result.service.name,
          experience: `${result.experience} years`,
          bio: `Passionate ${result.service.name} with extensive experience in residential and commercial projects. Committed to providing the highest quality service.`,
          profileImage: result.profileImage.url,
        };
        setProfile(newprofile);
      } catch (err) {
        console.error("Fetch error:", err.response ? err.response.data : err.message);
      }
    };
    fetchServiceProviders();
  }, [id]);

  const handleProfileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setProfile({ ...profile, profileImage: imageUrl });
    }
  };

  const handlePostUpload = () => {
    if (newPost.address && newPost.description) {
      setPreviousWork([...previousWork, { ...newPost, id: previousWork.length + 1 }]);
      setNewPost({ address: "", description: "" });
    }
  };

  const handleGalleryUpload = () => {
    if (newGalleryImage.image && newGalleryImage.description) {
      if (editGalleryId) {
        setGallery(gallery.map((item) => (item.id === editGalleryId ? { ...item, ...newGalleryImage } : item)));
        setEditGalleryId(null);
      } else {
        setGallery([...gallery, { ...newGalleryImage, id: gallery.length + 1 }]);
      }
      setNewGalleryImage({ image: "", description: "" });
    }
  };

  const handleDeleteGalleryImage = (id) => {
    setGallery(gallery.filter((item) => item.id !== id));
  };

  const handleEditGalleryImage = (item) => {
    setNewGalleryImage({ image: item.image, description: item.description });
    setEditGalleryId(item.id);
  };

  const handleAddService = () => {
    if (newService.name && newService.price && newService.timing) {
      setServices([...services, { ...newService, id: services.length + 1 }]);
      setNewService({ name: "", price: "", timing: "9:00 AM - 5:00 PM" });
    }
  };

  // action is "accept" or "reject"
  const answerRequest = async (action, bookingId, notificationId) => {
    try {
      await axios.put(
        `${API_URL}/notify/${action}/${bookingId}`,
        { id: notificationId },
        authHeader
      );
      toast.success(action === "accept" ? "Request accepted!" : "Request rejected");
      await myfun(); // reload the list
    } catch (err) {
      toast.error(err.response?.data?.error || "Something went wrong");
    }
  };

  return (
    <>
      <Navbar />
      <div className="p-6 max-w-6xl mx-auto bg-white rounded-lg shadow-lg">
        {/* Profile Section */}
        <div className="flex flex-col md:flex-row items-center space-x-4 p-4 bg-gray-100 rounded-lg shadow-md">
          <img
            src={profile.profileImage}
            alt="Profile"
            className="w-[100px] h-[100px] rounded-full border-2 border-green-500 shadow-lg object-cover"
          />
          <div>
            <h2 className="text-2xl font-bold text-gray-800">{profile.name}</h2>
            <p className="text-gray-600 text-lg">{profile.profession}</p>
            <p className="text-gray-500">Experience: {profile.experience}</p>
            <p className="mt-2 text-gray-700">{profile.bio}</p>
            <input
              type="file"
              onChange={handleProfileUpload}
              className="mt-4 hidden"
              id="profileImageUpload"
            />
            <br />
            <label
              htmlFor="profileImageUpload"
              className="mt-2 cursor-pointer text-white bg-green-500 hover:bg-green-600 px-4 py-2 rounded"
            >
              Upload Image
            </label>
          </div>
        </div>

        {/*  Requests Section (only the provider can see this) */}
        {isOwner && (
          <div className="mt-6 bg-white p-4 rounded-lg shadow-md">
            <h3 className="text-xl font-bold text-indigo-600">Booking Requests</h3>
            {notification.length === 0 ? (
              <p className="text-gray-600 mt-2">No pending requests.</p>
            ) : (
              <>
                {/* Customers' locations on map */}
                {notification.some((r) => hasLocation(r.User?.location?.latitude, r.User?.location?.longitude)) && (
                  <div className="my-4">
                    <PointsMap
                      height="300px"
                      points={notification.map((r) => ({
                        id: r._id,
                        lat: r.User?.location?.latitude,
                        lng: r.User?.location?.longitude,
                        title: `${r.User?.fullname?.firstName} ${r.User?.fullname?.lastName || ""}`,
                        text: r.User?.Address?.Local,
                      }))}
                    />
                  </div>
                )}

                {notification.map((request) => (
                  <div key={request._id} className="border-b py-3">
                    <p className="text-gray-800 font-semibold">
                      {request.User
                        ? `${request.User.fullname.firstName} ${request.User.fullname.lastName || ""}`
                        : "Unknown user"}
                    </p>
                    {request.User && (
                      <p className="text-gray-600">
                        📞 {request.User.phone} | 📍 {request.User.Address?.Local}, {request.User.Address?.District}
                      </p>
                    )}
                    <p className="text-gray-600">{request.message}</p>
                    {request.Booking && (
                      <p className="text-gray-600">
                        Amount: ₹{request.Booking.price}
                        {request.Booking.duration > 1 ? ` (${request.Booking.duration} hours)` : ""}
                      </p>
                    )}
                    <p className="text-gray-500 text-sm">
                      Requested at: {new Date(request.createdAt).toLocaleString()}
                    </p>
                    <div className="flex gap-3">
                      <button
                        onClick={() => answerRequest("accept", request.Booking?._id, request._id)}
                        className="mt-2 px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
                      >
                        Accept Request
                      </button>
                      <button
                        onClick={() => answerRequest("reject", request.Booking?._id, request._id)}
                        className="mt-2 px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
                      >
                        Reject Request
                      </button>
                    </div>
                  </div>
                ))}
              </>
            )}
          </div>
        )}

        {/* Services Section */}
        <div className="mt-6 bg-white p-4 rounded-lg shadow-md">
          <h3 className="text-xl font-bold text-green-600">Services Offered</h3>
          <div className="space-y-4">
            {services.map((service) => (
              <div key={service.id} className="flex justify-between items-center border-b pb-2">
                <div className="flex-1">
                  <p className="font-semibold text-gray-700">{service.name}</p>
                  <p className="text-gray-500">Price: ₹{service.price} | Timing: {service.timing}</p>
                </div>
                <button className="text-red-500 hover:underline">Remove</button>
              </div>
            ))}
          </div>
          <h4 className="mt-4 font-bold text-gray-700">Add New Service</h4>
          <div className="flex flex-col space-y-2">
            <input
              type="text"
              placeholder="Service Name"
              className="w-full p-2 border rounded focus:outline-none focus:border-green-400"
              onChange={(e) => setNewService({ ...newService, name: e.target.value })}
            />
            <input
              type="number"
              placeholder="Price"
              className="w-full p-2 border rounded focus:outline-none focus:border-green-400"
              onChange={(e) => setNewService({ ...newService, price: e.target.value })}
            />
            <select
              className="w-full p-2 border rounded focus:outline-none focus:border-green-400"
              onChange={(e) => setNewService({ ...newService, timing: e.target.value })}
            >
              <option value="9:00 AM - 5:00 PM">9:00 AM - 5:00 PM</option>
              <option value="10:00 AM - 6:00 PM">10:00 AM - 6:00 PM</option>
              <option value="11:00 AM - 7:00 PM">11:00 AM - 7:00 PM</option>
            </select>
            <button
              onClick={handleAddService}
              className="mt-2 w-[max-content] m-auto px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
            >
              Add Service
            </button>
          </div>
        </div>

        {/* Gallery Section */}
        <div className="mt-6 bg-white p-4 rounded-lg shadow-md">
          <h3 className="text-xl font-bold text-blue-600">Gallery</h3>
          <h4 className="mt-2 font-bold">Add to Gallery</h4>
          <div className="flex flex-col space-y-2">
            <input
              type="file"
              onChange={(e) => {
                const file = e.target.files[0];
                if (file) {
                  setNewGalleryImage({ ...newGalleryImage, image: URL.createObjectURL(file) });
                }
              }}
              className="w-full hidden"
              id="galleryImageUpload"
            />
            <label
              htmlFor="galleryImageUpload"
              className="cursor-pointer w-[max-content] text-white bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded"
            >
              Upload Gallery Image
            </label>
            <input
              type="text"
              placeholder="Description"
              className="w-full p-2 border rounded focus:outline-none focus:border-blue-400"
              value={newGalleryImage.description}
              onChange={(e) => setNewGalleryImage({ ...newGalleryImage, description: e.target.value })}
            />
            <button
              onClick={handleGalleryUpload}
              className="mt-2 px-4 py-2 w-[max-content] bg-blue-500 text-white rounded hover:bg-blue-600"
            >
              {editGalleryId ? "Update" : "Add to Gallery"}
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 mt-4">
            {gallery.slice(0, showMoreGallery ? gallery.length : 3).map((item) => (
              <div key={item.id} className="flex flex-col items-center">
                <img src={item.image} alt="work" className="w-full h-24 object-cover rounded shadow" />
                <p className="mt-2 text-sm text-gray-600">{item.description}</p>
                <button
                  onClick={() => handleEditGalleryImage(item)}
                  className="mt-1 text-blue-500 hover:underline"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDeleteGalleryImage(item.id)}
                  className="mt-1 text-red-500 hover:underline"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
          <button onClick={() => setShowMoreGallery(!showMoreGallery)} className="mt-2 text-blue-500">
            {showMoreGallery ? "See Less" : "See More"}
          </button>
        </div>

        {/* Previous Work Section */}
<div className="mt-6 bg-white p-4 rounded-lg shadow-md">
          <h3 className="text-xl font-bold text-orange-600">Previous Work</h3>
          <div className="space-y-2">
            {previousWork.slice(0, showMoreWork ? previousWork.length : 3).map((work) => (
              <div key={work.id} className="border-b pb-2">
                <p className="text-gray-500">Address: {work.address}</p>
                <p className="text-gray-600">{work.description}</p>
              </div>
            ))}
          </div>
          <button onClick={() => setShowMoreWork(!showMoreWork)} className="mt-2 text-blue-500">
            {showMoreWork ? "See Less" : "See More"}
          </button>
        </div>

        {/* Reviews & Ratings */}
        <div className="mt-6 bg-white p-4 rounded-lg shadow-md">
          <h3 className="text-xl font-bold text-purple-600">Reviews & Ratings</h3>
          {reviews.map((review) => (
            <div key={review.id} className="border-b py-2">
              <p className="font-semibold">{review.user}</p>
              <p className="text-yellow-500">⭐ {review.rating}</p>
              <p className="text-gray-600">{review.comment}</p>
            </div>
          ))}
        </div>
      
         
          
         
      </div>
      <AboutUsSection />
    </>
  );
};

export default ServiceProviderProfile;