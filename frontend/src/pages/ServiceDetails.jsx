import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Navbar from "../assets/commponents/Navbar";
import AboutUsSection from "../assets/commponents/AboutUsSection ";
import axios from "axios";

const ServiceDetails = () => {
  const { id } = useParams();
  const [profile, setProfile] = useState({});
  // State for profile
  useEffect(() => {
    const fetchServiceProviders = async () => {
      try {
        let res = await axios.get(
          `http://localhost:3000/service/profile/${id}`
        );
        let result = res.data.sp;
        console.log(result.profileImage);
        let newprofile = {
          name: result.firstName,
          profession: result.service.name,
          // location: result.location.latitude,
          experience: `good working in ${result.service.name} service`,
          bio: `Passionate ${result.service.name} with extensive experience in residential and commercial projects. Committed to providing the highest quality service.`,
          profileImage: `${result.profileImage}`,
        };
        setProfile(newprofile);
      } catch (err) {
        console.error(
          "Fetch error:",
          err.response ? err.response.data : err.message
        );
      }
    };

    fetchServiceProviders();
  }, [id]);

  // State for posts
  const [previousWork, setPreviousWork] = useState([
    {
      id: 1,
      address: "123 Main St, New York, NY",
      description: "Installed new wiring.",
    },
    {
      id: 2,
      address: "456 Elm St, New York, NY",
      description: "Repaired circuit breaker.",
    },
    {
      id: 3,
      address: "789 Maple St, New York, NY",
      description: "Rewired the office.",
    },
    {
      id: 4,
      address: "321 Oak St, New York, NY",
      description: "Upgraded electrical panel.",
    },
    {
      id: 5,
      address: "654 Pine St, New York, NY",
      description: "Installed lighting fixtures.",
    },
  ]);

  const [newPost, setNewPost] = useState({ address: "", description: "" });

  // State for gallery
  const [gallery, setGallery] = useState([]);
  const [newGalleryImage, setNewGalleryImage] = useState({
    image: "",
    description: "",
  });
  const [showMoreGallery, setShowMoreGallery] = useState(false);
  const [editGalleryId, setEditGalleryId] = useState(null); // For editing

  // State for showing more previous work
  const [showMoreWork, setShowMoreWork] = useState(false);

  // State for ratings & reviews
  const [reviews, setReviews] = useState([
    { id: 1, user: "Alice", rating: 5, comment: "Excellent service!" },
    { id: 2, user: "Bob", rating: 4, comment: "Very professional." },
  ]);

  // State for pricing
  const [services, setServices] = useState([
    {
      id: 1,
      name: "Electrical Repair",
      price: 500,
      timing: "9:00 AM - 5:00 PM",
    },
  ]);

  const [newService, setNewService] = useState({
    name: "",
    price: "",
    timing: "",
  });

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
            <p className="text-gray-500">Location: {profile.location}</p>
            <p className="text-gray-500">Experience: {profile.experience}</p>
            <p className="mt-2 text-gray-700">{profile.bio}</p>
            <button className="w-full sm:w-auto px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg shadow-md hover:from-blue-600 hover:to-indigo-700 transition-all duration-200 transform hover:scale-105 active:bg-indigo-800">
              Book Now
            </button>
          </div>
        </div>

        {/* Gallery Section  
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
          <label htmlFor="galleryImageUpload" className="cursor-pointer w-[max-content] text-white bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded">  
            Upload Gallery Image  
          </label>  
          <input  
            type="text"  
            placeholder="Description"  
            className="w-full p-2 border rounded focus:outline-none focus:border-blue-400"  
            value={newGalleryImage.description}  
            onChange={(e) => setNewGalleryImage({ ...newGalleryImage, description: e.target.value })}  
          />  
          <button onClick={handleGalleryUpload} className="mt-2 px-4 py-2 w-[max-content] bg-blue-500 text-white rounded hover:bg-blue-600">  
            {editGalleryId ? "Description" : "Add to Gallery"}  
          </button>  
        </div>  

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 mt-4">  
          {gallery.slice(0, showMoreGallery ? gallery.length : 3).map((item) => (  
            <div key={item.id} className="flex flex-col items-center">  
              <img src={item.image} alt="work" className="w-full h-24 object-cover rounded shadow" />  
              <p className="mt-2 text-sm text-gray-600">{item.description}</p>  
              <button onClick={() => handleEditGalleryImage(item)} className="mt-1 text-blue-500 hover:underline">Edit</button>  
              <button onClick={() => handleDeleteGalleryImage(item.id)} className="mt-1 text-red-500 hover:underline">Delete</button>  
            </div>  
          ))}  
        </div>  
        <button onClick={() => setShowMoreGallery(!showMoreGallery)} className="mt-2 text-blue-500">  
          {showMoreGallery ? "See Less" : "See More"}  
        </button>  
      </div>   */}

        {/* Previous Work Section */}
        <div className="mt-6 bg-white p-4 rounded-lg shadow-md">
          <h3 className="text-xl font-bold text-orange-600">Previous Work</h3>
          <div className="space-y-2">
            {previousWork
              .slice(0, showMoreWork ? previousWork.length : 3)
              .map((work) => (
                <div key={work.id} className="border-b pb-2">
                  <p className="text-gray-500">Address: {work.address}</p>
                  <p className="text-gray-600">{work.description}</p>
                </div>
              ))}
          </div>
          <button
            onClick={() => setShowMoreWork(!showMoreWork)}
            className="mt-2 text-blue-500"
          >
            {showMoreWork ? "See Less" : "See More"}
          </button>
        </div>

        {/* Reviews & Ratings */}
        <div className="mt-6 bg-white p-4 rounded-lg shadow-md">
          <h3 className="text-xl font-bold text-purple-600">
            Reviews & Ratings
          </h3>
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

export default ServiceDetails;
