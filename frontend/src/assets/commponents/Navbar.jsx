import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { Menu, X } from "lucide-react";
import { Link, useNavigate } from "react-router-dom"; // Import Link
import { useAuth } from "../../context/UserContextProvider";
import { useServiceProviderAuth } from "../../context/ServiceProviderContextProvider";
import axios from "axios";
const Navbar = () => {
  const {authUser,setAuthUser} = useAuth()
  const {serviceProvider , setServiceProvider} = useServiceProviderAuth()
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
        "http://localhost:3000/logout", // Endpoint
        {}, // No body for this request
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
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const scrollToAbout = (e) => {
    e.preventDefault();
    const aboutSection = document.getElementById('about-us');
    if (aboutSection) {
      aboutSection.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
      setMobileMenuOpen(false);
    }
  };

  return (
    <nav className="bg-black shadow-md p-4 flex items-center justify-between z-50 sticky top-0">
      {/* Logo */}
      <Link to="/home" className="flex items-center">
        <img
          src="../public/images/logo1.png"
          alt="KarmaSetu Logo"
          className="h-[100px] w-[100px] object-cover aspect-auto rounded-full"
        />
      </Link>

      {/* Desktop Navigation Links */}
      <ul className="hidden md:flex space-x-6 ml-5">
        <li>
          <Link to="/home" className="text-white hover:text-blue-600">
            Home
          </Link>
        </li>
        <li>
          <Link to="/services" className="text-white hover:text-blue-600">
            Services
          </Link>
        </li>
        <li>
          <Link 
            to="/home" 
            onClick={scrollToAbout}
            className="text-white hover:text-blue-600"
          >
            About Us
          </Link>
        </li>
        <li>
          <Link to="/contact" className="text-white hover:text-blue-600">
            Contact
          </Link>
        </li>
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
        <div className="absolute top-16 left-0 w-full bg-white shadow-md flex flex-col items-center space-y-4 py-4 md:hidden z-50">
          <Link 
            to="/home" 
            className="text-gray-600 hover:text-blue-600"
            onClick={() => setMobileMenuOpen(false)}
          >
            Home
          </Link>
          <Link 
            to="/services" 
            className="text-gray-600 hover:text-blue-600"
            onClick={() => setMobileMenuOpen(false)}
          >
            Services
          </Link>
          <Link 
            to="/home" 
            onClick={scrollToAbout}
            className="text-gray-600 hover:text-blue-600"
          >
            About Us
          </Link>
          <Link 
            to="/contact" 
            className="text-gray-600 hover:text-blue-600"
            onClick={() => setMobileMenuOpen(false)}
          >
            Contact
          </Link>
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