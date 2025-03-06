import React, { useState, useEffect,useContext } from "react";
import { Menu, X } from "lucide-react"; // Icons for mobile menu
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/UserContextProvider";
import toast from "react-hot-toast";
import axios from "axios";
import {useServiceProviderAuth} from "../../context/ServiceProviderContextProvider"

const Navbar = () => {

  const {authUser, setAuthUser}=useAuth();
  const {serviceProvider, setServiceProvider} = useServiceProviderAuth()
  
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchPlaceholder, setSearchPlaceholder] = useState("Search services...");
  const serviceTypes = [
    "Search for Electrician",
    "Search for Carpenter",
    "Search for Plumber",
    "Search for Painter"
  ];


  const navigate = useNavigate();
  const buttonClick = () => {
    navigate('/signup');
  }; 
  
  const buttonClick1 = async () => {
  try {
    let token = localStorage.getItem("token");
    console.log(token);
    await axios
      .post(
        "http://localhost:3000/logout", 
        {}, 
        {
          headers: {
            Authorization: `Bearer ${token}`, // Attach token in the Authorization header
          },
        }
      )
      .then(function (response) {
        toast.success("Logged out successfully...");
        localStorage.removeItem("token"); // Remove token from localStorage
        setAuthUser(null); // Clear authenticated user
        setServiceProvider(null);
      })
      .catch(function (err) {
        const errorMsg = err.response?.data?.message || "Something went wrong!";
        toast.error("Error: " + errorMsg);
        console.error(err);
      });
  } catch (error) {
    toast.error("Error: " + error);
  }
};



  useEffect(() => {
   
    let index = 0;
    const interval = setInterval(() => {
      setSearchPlaceholder(serviceTypes[index]);
      index = (index + 1) % serviceTypes.length;
    }, 3000); // Change placeholder every 3 seconds
    return () => clearInterval(interval);
  }, []);

  return (
  
    <nav className="bg-black shadow-md p-4 flex items-center justify-between z-50 relative">
      {/* Logo */}
      <div className="flex items-center">
        <img
          src="../public/images/logo1.png"
          alt="KarmaSetu Logo"
          className="h-[100px] w-[100px] object-cover aspect-auto rounded-full"
        />
      </div>

      {/* Desktop Navigation Links */}
      <ul className="hidden md:flex space-x-6 ml-5 ">
        <li><a href="#" className="text-white hover:text-blue-600">Home</a></li>
        <li><a href="#" className="text-white hover:text-blue-600">Services</a></li>
        <li><a href="#" className="text-white hover:text-blue-600">About Us</a></li>
        <li><a href="#" className="text-white hover:text-blue-600">Contact</a></li>
      </ul>

      {/* Search Bar */}
      <div className="relative flex-1 mx-2 hidden md:block">
        <input
          type="text"
          placeholder={searchPlaceholder}
          className="px-4 py-2 border rounded-lg w-full focus:outline-none focus:ring focus:border-blue-300"
        />
      </div>

      {/* Profile/Login Button */}
      {(authUser !== null || serviceProvider !== null) ? (
  <button 
    className="bg-yellow-600 text-white px-4 py-2 rounded-lg hover:bg-yellow-700 hidden md:block" 
    onClick={buttonClick1}
  >
    Logout
  </button>
) : (
  <button 
    className="bg-yellow-600 text-white px-4 py-2 rounded-lg hover:bg-yellow-700 hidden md:block" 
    onClick={buttonClick}
  >
    Login/Signup
  </button>
)}

      

      {/* Mobile Menu Button */}
      <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden text-white">
        {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      {/* Mobile Navigation Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-md flex flex-col items-center space-y-4 py-4 md:hidden z-50">
          <a href="#" className="text-gray-600 hover:text-blue-600">Home</a>
          <a href="#" className="text-gray-600 hover:text-blue-600">Services</a>
          <a href="#" className="text-gray-600 hover:text-blue-600">About Us</a>
          <a href="#" className="text-gray-600 hover:text-blue-600">Contact</a>
          <div className="relative w-full px-6">
            <input
              type="text"
              placeholder={searchPlaceholder}
              className="px-4 py-2 border rounded-lg w-full focus:outline-none focus:ring focus:border-blue-300"
            />
          
        
         </div>
         {(authUser || serviceProvider) ? (
  <button 
    className="bg-[#fcce4b] text-white px-4 py-2 rounded-lg hover:bg-yellow-500 w-3/4" 
    onClick={buttonClick1}
  >
    Logout
  </button>
) : (
  <button 
    className="bg-[#fcce4b] text-white px-4 py-2 rounded-lg hover:bg-yellow-500 w-3/4" 
    onClick={buttonClick}
  >
    Login/Signup
  </button>
)}

         </div>
        
      )}
    </nav>
  );
};

export default Navbar;