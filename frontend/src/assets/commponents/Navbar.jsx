// import React, { useState, useEffect } from "react";
// import { Menu, X } from "lucide-react"; // Icons for mobile menu


// const Navbar = () => {
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
//   const [searchPlaceholder, setSearchPlaceholder] = useState("Search services...");
//   const serviceTypes = ["Search for Electrician", "Search for Carpenter", "Search for Plumber", "Search for Painter"];
  
//   useEffect(() => {
//     let index = 0;
//     const interval = setInterval(() => {
//       setSearchPlaceholder(serviceTypes[index]);
//       index = (index + 1) % serviceTypes.length;
//     }, 3000); // Change placeholder every 3 seconds
//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <nav className="bg-black shadow-md p-4 flex items-center justify-between z-20">
//       {/* Logo */}
//       <div className="flex items-center">
//         <img src="../public/images/logo1.png" alt="KarmaSetu Logo" className="h-[100px] w-[100px] object-cover aspect-auto rounded-full" />
        
//       </div>

//       {/* Desktop Navigation Links */}
//       <ul className="hidden md:flex space-x-6 ml-5">
//         <li><a href="#" className="text-white hover:text-blue-600">Home</a></li>
//         <li><a href="#" className="text-white hover:text-blue-600">Services</a></li>
//         <li><a href="#" className="text-white hover:text-blue-600">About Us</a></li>
//         <li><a href="#" className="text-white hover:text-blue-600">Contact</a></li>
//       </ul>

//       {/* Search Bar */}
//       <div className="relative flex-1 mx-2 hidden md:block">
//         <input
//           type="text"
//           placeholder={searchPlaceholder}
//           className="px-4 py-2 border rounded-lg w-full focus:outline-none focus:ring focus:border-blue-300"
//         />
//       </div>

//       {/* Profile/Login Button */}
//       <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 hidden md:block">
//         Login / Profile
//       </button>

//       {/* Mobile Menu Button */}
//       <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden text-gray-600">
//         {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
//       </button>

//       {/* Mobile Navigation Menu */}
//       {mobileMenuOpen && (
//         <div className="absolute top-16 left-0 w-full bg-white shadow-md flex flex-col items-center space-y-4 py-4 md:hidden">
//           <a href="#" className="text-gray-600 hover:text-blue-600">Home</a>
//           <a href="#" className="text-gray-600 hover:text-blue-600">Services</a>
//           <a href="#" className="text-gray-600 hover:text-blue-600">About Us</a>
//           <a href="#" className="text-gray-600 hover:text-blue-600">Contact</a>
//           <div className="relative w-full px-6">
//             <input
//               type="text"
//               placeholder={searchPlaceholder}
//               className="px-4 py-2 border rounded-lg w-full focus:outline-none focus:ring focus:border-blue-300"
//             />
//           </div>
//           <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 w-3/4">
//             Login / Profile
//           </button>
//         </div>
//       )}
//     </nav>
//   );
// };

// export default Navbar;


// import React, { useState, useEffect } from "react";
// import { Menu, X } from "lucide-react"; // Icons for mobile menu

// const Navbar = () => {
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
//   const [searchPlaceholder, setSearchPlaceholder] = useState("Search services...");
//   const serviceTypes = [
//     "Search for Electrician",
//     "Search for Carpenter",
//     "Search for Plumber",
//     "Search for Painter"
//   ];

//   useEffect(() => {
//     let index = 0;
//     const interval = setInterval(() => {
//       setSearchPlaceholder(serviceTypes[index]);
//       index = (index + 1) % serviceTypes.length;
//     }, 3000); // Change placeholder every 3 seconds
//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <nav className="bg-black shadow-md p-4 flex items-center justify-between z-20 relative">
//       {/* Logo */}
//       <div className="flex items-center">
//         <img
//           src="../public/images/logo1.png"
//           alt="KarmaSetu Logo"
//           className="h-[100px] w-[100px] object-cover aspect-auto rounded-full"
//         />
//       </div>

//       {/* Desktop Navigation Links */}
//       <ul className="hidden md:flex space-x-6 ml-5">
//         <li><a href="#" className="text-white hover:text-blue-600">Home</a></li>
//         <li><a href="#" className="text-white hover:text-blue-600">Services</a></li>
//         <li><a href="#" className="text-white hover:text-blue-600">About Us</a></li>
//         <li><a href="#" className="text-white hover:text-blue-600">Contact</a></li>
//       </ul>

//       {/* Search Bar */}
//       <div className="relative flex-1 mx-2 hidden md:block">
//         <input
//           type="text"
//           placeholder={searchPlaceholder}
//           className="px-4 py-2 border rounded-lg w-full focus:outline-none focus:ring focus:border-blue-300"
//         />
//       </div>

//       {/* Profile/Login Button */}
//       <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 hidden md:block">
//         Login / Profile
//       </button>

//       {/* Mobile Menu Button */}
//       <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden text-gray-600">
//         {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
//       </button>

//       {/* Mobile Navigation Menu */}
//       {mobileMenuOpen && (
//         <div className="absolute top-16 left-0 w-full bg-white shadow-md flex flex-col items-center space-y-4 py-4 md:hidden z-50">
//           <a href="#" className="text-gray-600 hover:text-blue-600">Home</a>
//           <a href="#" className="text-gray-600 hover:text-blue-600">Services</a>
//           <a href="#" className="text-gray-600 hover:text-blue-600">About Us</a>
//           <a href="#" className="text-gray-600 hover:text-blue-600">Contact</a>
//           <div className="relative w-full px-6">
//             <input
//               type="text"
//               placeholder={searchPlaceholder}
//               className="px-4 py-2 border rounded-lg w-full focus:outline-none focus:ring focus:border-blue-300"
//             />
//           </div>
//           <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 w-3/4">
//             Login / Profile
//           </button>
//         </div>
//       )}
//     </nav>
//   );
// };

// export default Navbar;


import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react"; // Icons for mobile menu

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchPlaceholder, setSearchPlaceholder] = useState("Search services...");
  const serviceTypes = [
    "Search for Electrician",
    "Search for Carpenter",
    "Search for Plumber",
    "Search for Painter"
  ];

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
      <button className="bg-yellow-600 text-white px-4 py-2 rounded-lg hover:bg-yellow-700 hidden md:block">
        Login / Profile
      </button>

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
          <button className="bg-[#fcce4b] text-white px-4 py-2 rounded-lg hover:bg-yellow-500 w-3/4">
            Login / Profile
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

