import { useContext, useEffect, useState } from "react";
import Navbar from "../assets/commponents/Navbar";
import AboutUsSection from "../assets/commponents/AboutUsSection ";
import { useAuth } from "../context/UserContextProvider";
import axios from "axios";

// function User() {
//   const { authUser, setAuthUser } = useAuth();
//   const [profileImage, setProfileImage] = useState(authUser?.profileImage?.url || "/default-avatar.png");
//   const [currentBookings, setCurrentBookings] = useState([]);

//   useEffect(() => {
//     // Fetch bookings from backend
//     const fetchBookings = async () => {
//       try {
//         const response = await axios.get(`/api/bookings?userId=${authUser._id}`);
//         setCurrentBookings(response.data);
//       } catch (error) {
//         console.error("Error fetching bookings:", error);
//       }
//     };
//     fetchBookings();
//   }, [authUser]);

//   const handleProfileUpdate = async (event) => {
//     const file = event.target.files[0];
//     if (file) {
//       const formData = new FormData();
//       formData.append("profileImage", file);
//       try {
//         const response = await axios.put(`/api/users/${authUser._id}/update-profile`, formData, {
//           headers: { "Content-Type": "multipart/form-data" }
//         });
//         setProfileImage(response.data.profileImage.url);
//         setAuthUser(prev => ({ ...prev, profileImage: response.data.profileImage }));
//       } catch (error) {
//         console.error("Error updating profile image:", error);
//       }
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-100">
//       <Navbar />
//       <div className="flex flex-col items-center py-10">
//         {authUser ? (
//           <div className="w-[80%] md:w-[60%] bg-white shadow-lg rounded-lg p-6 flex flex-col md:flex-row">
//             {/* Profile Image */}
//             <div className="flex flex-col items-center w-full md:w-1/3">
//               <img
//                 className="w-36 h-36 rounded-full object-cover border-4 border-gray-300"
//                 src={profileImage}
//                 alt="User Profile"
//               />
//               <input type="file" className="mt-4" onChange={handleProfileUpdate} />
//             </div>
            
//             {/* User Information */}
//             <div className="w-full md:w-2/3 p-4">
//               <h2 className="text-2xl font-bold text-gray-800 mb-4 border-b pb-2">User Information</h2>
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <p><span className="font-semibold">First Name:</span> {authUser.fullname.firstName}</p>
//                 <p><span className="font-semibold">Last Name:</span> {authUser.fullname.lastName}</p>
//                 <p><span className="font-semibold">Phone:</span> {authUser.phone}</p>
//                 <p><span className="font-semibold">Email:</span> {authUser.email}</p>
//                 <p><span className="font-semibold">Address:</span> {authUser.address || "N/A"}</p>
//                 <p><span className="font-semibold">Category:</span> {authUser.category || "N/A"}</p>
//                 <p><span className="font-semibold">Rating:</span> {authUser.rating ? `${authUser.rating} ★` : "Not Rated"}</p>
//               </div>
              
//               {/* Service History */}
//               <h3 className="text-xl font-semibold mt-6">Previous Service History</h3>
//               <ul className="list-disc ml-6">
//                 {authUser.serviceHistory?.length > 0 ? (
//                   authUser.serviceHistory.map((service, index) => (
//                     <li key={index}>{service}</li>
//                   ))
//                 ) : (
//                   <p>No previous services.</p>
//                 )}
//               </ul>
              
//               {/* Current Bookings with Timer */}
//               <h3 className="text-xl font-semibold mt-6">Current Bookings</h3>
//               <ul className="list-disc ml-6">
//                 {/* {currentBookings.length > 0 ? (
//                   currentBookings.map((booking, index) => (
//                     <li key={index} className="flex justify-between">
//                       {booking.service} - <span className="text-red-600">{booking.timer} mins left</span>
//                     </li>
//                   ))
//                 ) : (
//                   <p>No active bookings.</p>
//                 )} */}
//               </ul>
              
//               {/* Buttons */}
//               <div className="mt-6 flex gap-4">
//                 <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">Edit Profile</button>
//                 <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition">Logout</button>
//               </div>
//             </div>
//           </div>
//         ) : (
//           <p className="text-gray-600 text-lg">No user data available.</p>
//         )}
//       </div>
//       <AboutUsSection />
//     </div>
//   );
// }



import { toast } from 'react-toastify';




const User =()=>{
 
   return (<>
       <h1>user</h1>
   </>);
}
export default User;
