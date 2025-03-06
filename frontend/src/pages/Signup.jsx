import { useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { IoChevronBackCircle } from "react-icons/io5";
import toast from "react-hot-toast";
import axios from "axios";
import { useAuth } from "../context/UserContextProvider";
import { useContext } from "react";
import { ServiceProviderAuthContext, useServiceProviderAuth } from "../context/ServiceProviderContextProvider";

function Signup() {
  const [userType, setUserType] = useState("Simple User");
  const [isClick, setIsClick] = useState(false);
  const [Visible, setVisible] = useState(true);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [profileImage, setProfileImage] = useState(null);
  const [location, setLocation] = useState("");
  const [service, setService] = useState("");
  const [price, setPrice] = useState("");
  const [pricingModel, setPricingModel] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const {authUser,setAuthUser}= useAuth();
  const {serviceProvider, setServiceProvider}= useServiceProviderAuth();
  const navigate=useNavigate();


  const services = [
    "Mason",
    "Plumber",
    "Electrician",
    "Carpenter",
    "Painter",
    "House Cleaner",
    "Pest Control Specialist",
    "Interior Designer",
    "AC Repair Technician",
    "Car Washer",
    "Bike Mechanic",
    "Car Mechanic",
    // ... (rest of your services)
  ];
  const pricingModels = ["Hourly", "Fixed"];

  const boxRef = useRef(null);

  const toggleVisibility = () => {
    setVisible((prev) => !prev);
  };

  const resetForm = () => {
    setFirstName("");
    setLastName("");
    setEmail("");
    setPhone("");
    setPassword("");
    setProfileImage(null);
    setLocation("");
    setService("");
    setPrice("");
    setPricingModel("");
    setError("");
  };

  const submitHandler = async (e) => {
    e.preventDefault();
  
    if (!profileImage) {
      setError("Please select an image");
      return;
    }
  
    setError("");
    setLoading(true);
  
    // Create FormData object
    const formData = new FormData();
  
    // Add form fields
    formData.append("firstName", firstName); // Matches `req.body["fullName[firstName]"]` on the backend
    formData.append("lastName", lastName);   // Matches `req.body["fullName[lastName]"]`
    formData.append("email", email);                   // Matches `req.body.email`
    formData.append("phone", phone);                   // Matches `req.body.phone`
    formData.append("password", password);             // Matches `req.body.password`
    formData.append("location", location);             // Matches `req.body.location`
    formData.append("service[name]", service);         // Matches `req.body["service[name]"]`
    formData.append("service[pricingModel]", pricingModel); // Matches `req.body["service[pricingModel]"]`
    formData.append("service[price]", price);          // Matches `req.body["service[price]"]`
    formData.append("file", profileImage);             // Matches `req.file` on the backend
  
    try {
      
      
      const response = await axios.post(
        "http://localhost:3000/service/register", // Backend `register` route
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data", // Ensure proper content type
          },
        }
      );
  
      toast.success("Sign up Successful...");
      setServiceProvider(response.data.SPdb); // Updated to reflect `SPdb` key from backend response
      localStorage.setItem("token", response.data.token); // Save token
      console.log(response.data);
      resetForm();
      navigate("/home"); // Redirect to home on success
    } catch (error) {
      const errorMsg = error.response?.data?.error || error.message;
      setError(errorMsg);
      toast.error(errorMsg);
      console.error(error);
    } finally {
      setLoading(false); // Stop loading state
    }
  };
  

  
  const submithandler2 = async (e) => {
    e.preventDefault();
  
    // Check if the profile image is selected
    if (!profileImage) {
      setError("Please select an image");
      return;
    }
  
    setError("");
    setLoading(true);
  
    // Create FormData object
    const formData = new FormData();
  
    // Append form fields to FormData
    formData.append("fullname[firstName]", firstName); // Example: 'John'
    formData.append("fullname[lastName]", lastName);   // Example: 'Doe'
    formData.append("email", email);                   // Example: 'john.doe@example.com'
    formData.append("phone", phone);                   // Example: '9876543210'
    formData.append("password", password);             // Example: 'SecurePass123'
    formData.append("location", JSON.stringify(location)); // Example: { latitude: 23.0225, longitude: 72.5714 }
    formData.append("file", profileImage);             // The profile image file selected by the user
  
    try {
      const response = await axios.post(
        "http://localhost:3000/user/register", // Backend API URL
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data", // Ensure the correct content type
          },
        }
      );
      
      toast.success("User registered successfully");
      localStorage.setItem("token", response.data.token);
      resetForm();
      setAuthUser(response.data.Userdb);
      navigate("/home");
    } catch (error) {
      const errorMsg = error.response?.data?.error || "Something went wrong!";
      setError(errorMsg);
      toast.error(errorMsg);
      console.error(error);
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <div className="flex items-center justify-center h-full mb-10 bg-white">
      <div className="bg-white p-6 w-full max-w-md relative overflow-hidden mb-[50px]">
        <div
          className="border border-gray-200 rounded-md p-4"
          style={{ display: Visible ? "block" : "none" }}
        >
          <div className="relative w-full h-60 bg-yellow-400 rounded-br-full">
            <h2 className="text-4xl font-bold text-center text-white relative z-10">
              Create Account
            </h2>
            <p className="text-center text-black relative z-10">
              Please sign up to continue
            </p>
          </div>

          <form
            ref={boxRef}
            className="mt-[10px]"
            onSubmit={(e) => e.preventDefault()}
          >
            <label className="block mb-2 text-gray-600">Select Category</label>
            <select
              className="w-full p-3 border rounded-lg mb-3"
              value={userType}
              onChange={(e) => setUserType(e.target.value)}
            >
              <option value="Simple User">Simple User</option>
              <option value="Service Provider">Service Provider</option>
            </select>
            <button
              type="button"
              className="w-full bg-yellow-500 mb-9 mt-9 text-white py-3 rounded-lg hover:bg-yellow-600 transition"
              onClick={() => {
                setIsClick(true);
                toggleVisibility();
              }}
            >
              Next
            </button>
          </form>
        </div>

        {isClick && userType === "Simple User" && (
          <form
            className="mt-4 h-full"
            encType="multipart/form-data"
            onSubmit={submithandler2}
          >
            <button
              type="button"
              onClick={() => {
                setIsClick(false);
                toggleVisibility();
              }}
            >
              <IoChevronBackCircle />
            </button>
            <label className="block mb-2 text-black">First Name</label>
            <input
              type="text"
              className="w-full p-3 border rounded-lg mb-3"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              placeholder="Enter your first name"
              required
            />
            <label className="block mb-2 text-black">Last Name</label>
            <input
              type="text"
              className="w-full p-3 border rounded-lg mb-3"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              placeholder="Enter your last name"
              required
            />
            <label className="block mb-2 text-black">Email Address</label>
            <input
              type="email"
              className="w-full p-3 border rounded-lg mb-3"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
            />
            <label className="block mb-2 text-black">Mobile Number</label>
            <input
              type="tel"
              className="w-full p-3 border rounded-lg mb-3"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Enter your mobile number"
              required
            />
            <label className="mb-2 text-black">Address</label>
            <input
              type="text"
              className="w-full p-3 border rounded-lg mb-3"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Enter your address"
            />
            <label className="mb-2 text-black">Profile Image</label>
            <input
              type="file"
              className="w-full p-3 border rounded-lg mb-3"
              onChange={(e) => setProfileImage(e.target.files[0])}
              required
            />
            <label className="block mb-2 text-black">Password</label>
            <input
              type="password"
              className="w-full p-3 border rounded-lg mb-3"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
            {error && <p className="text-red-500 mb-3">{error}</p>}
            <button
              type="submit"
              disabled={loading}
              className={`w-full bg-yellow-500 text-white py-3 rounded-lg transition ${
                loading
                  ? "opacity-50 cursor-not-allowed"
                  : "hover:bg-yellow-600"
              }`}
            >
              {loading ? "Signing Up..." : "Sign Up"}
            </button>
          </form>
        )}

        {isClick && userType === "Service Provider" && (
          <div className="pt-2 pb-5 h-full">
            <button
              type="button"
              onClick={() => {
                setIsClick(false);
                toggleVisibility();
              }}
            >
              <IoChevronBackCircle />
            </button>
            <form
              className="mt-4"
              encType="multipart/form-data"
              onSubmit={submitHandler}
            >
              <label className="mb-2 text-black">First Name</label>
              <input
                type="text"
                className="w-full p-3 border rounded-lg mb-3"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="Enter your first name"
                required
              />
              <label className="mb-2 text-black">Last Name</label>
              <input
                type="text"
                className="w-full p-3 border rounded-lg mb-3"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="Enter your last name"
                required
              />
              <label className="mb-2 text-black">Mobile Number</label>
              <input
                type="tel"
                className="w-full p-3 border rounded-lg mb-3"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Enter your mobile number"
                required
              />
              <label className="mb-2 text-black">Address</label>
              <input
                type="text"
                className="w-full p-3 border rounded-lg mb-3"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Enter your address"
               
              />
              <label className="mb-2 text-black">Email Address</label>
              <input
                type="email"
                className="w-full p-3 border rounded-lg mb-3"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
              />
              <label className="mb-2 text-black">Profile Image</label>
              <input
                type="file"
                className="w-full p-3 border rounded-lg mb-3"
                onChange={(e) => setProfileImage(e.target.files[0])}
                required
              />
              <label className="mb-2 text-black">Password</label>
              <input
                type="password"
                className="w-full p-3 border rounded-lg mb-3"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
              />
              <div>
                <label className="block text-black">Service</label>
                <select
                  name="service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full p-2 border rounded-lg mb-3"
                  required
                >
                  <option value="">Select Service</option>
                  {services.map((service, index) => (
                    <option key={index} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-black">Pricing Model</label>
                <select
                  name="pricingModel"
                  value={pricingModel}
                  onChange={(e) => setPricingModel(e.target.value)}
                  className="w-full p-2 border rounded-lg mb-3"
                  required
                >
                  <option value="">Select Pricing Model</option>
                  {pricingModels.map((model, index) => (
                    <option key={index} value={model}>
                      {model}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-black">Price</label>
                <input
                  type="number"
                  name="price"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="w-full p-2 border rounded-lg mb-3"
                  required
                  placeholder="Enter Price"
                />
              </div>
              {error && <p className="text-red-500 mb-3">{error}</p>}
              <button
                type="submit"
                disabled={loading}
                className={`w-full bg-yellow-500 text-white py-3 rounded-lg transition ${
                  loading
                    ? "opacity-50 cursor-not-allowed"
                    : "hover:bg-yellow-600"
                }`}
              >
                {loading ? "Signing Up..." : "Sign Up"}
              </button>
            </form>
          </div>
        )}

        <p className="text-center mt-4">
          Already have an account?{" "}
          <Link to="/login" className="text-yellow-500">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;
