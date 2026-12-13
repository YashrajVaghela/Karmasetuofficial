import { API_URL } from "../config";
import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { IoChevronBackCircle } from "react-icons/io5";
import { toast } from "react-toastify";
import axios from "axios";
import { useServiceProviderAuth } from "../context/ServiceProviderContextProvider";
import { useAuth } from "../context/UserContextProvider";
import { LocationPicker } from "../assets/commponents/MapView";

function Signup() {
   const { setServiceProvider } = useServiceProviderAuth();
    const { setAuthUser } = useAuth();
  const [userType, setUserType] = useState("Simple User");
  const [isClick, setIsClick] = useState(false);
  const [Visible, setVisible] = useState(true);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [profileImage, setProfileImage] = useState(null);
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [servicename, setServicename] = useState("");
  const [district, setDistrict] = useState("");
  const [experience, setExperience] = useState("");
  const [latitude, setLatitude] = useState(null);
  const [longitude, setLongitude] = useState(null);
  const [price, setPrice] = useState("");
  const [pricingModel, setPricingModel] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // All services come from the backend (same list as the database)
  const [services, setServices] = useState([]);
  useEffect(() => {
    axios
      .get(`${API_URL}/service/get-services`)
      .then((res) => setServices(res.data.result.map((s) => s.name)))
      .catch(() => setServices([]));
  }, []);

  // Called by the map when the user picks a location
  const handlePickLocation = (lat, lng) => {
    setLatitude(lat);
    setLongitude(lng);
  };
  const pricingModels = ["Hourly", "Fixed"];

  const boxRef = useRef(null);
  const navigate = useNavigate();

  const toggleVisibility = () => setVisible((prev) => !prev);

  const resetForm = () => {
    setFirstName("");
    setLastName("");
    setEmail("");
    setPhone("");
    setPassword("");
    setProfileImage(null);
    setCity("");
    setState("");
    setDistrict("");
    setServicename("");
    setPrice("");
    setPricingModel("");
    setError("");
    setExperience("");
    setLatitude(null);
    setLongitude(null);
  };

  const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  const validatePhone = (phone) => {
    const regex = /^[0-9]{10}$/;
    return regex.test(phone);
  };

  const validatePassword = (password) => {
    const regex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    return regex.test(password);
  };

  const validateForm = () => {
    if (!validateEmail(email)) {
      setError("Invalid email address");
      return false;
    }
    if (!validatePhone(phone)) {
      setError("Mobile number must be 10 digits only");
      return false;
    }
    if (!validatePassword(password)) {
      setError(
        "Password must be at least 8 characters, include uppercase, lowercase, number, and special character"
      );
      return false;
    }
    return true;
  };

  const submithandler = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    if (!profileImage) {
      setError("Please select an image");
      return;
    }
    if (!city || !state) {
      setError("City and State are required");
      return;
    }

    setError("");
    setLoading(true);

    const formData = new FormData();
    formData.append("file", profileImage);
    formData.append("firstName", firstName);
    formData.append("lastName", lastName);
    formData.append("email", email);
    formData.append("phone", phone);
    formData.append("password", password);
    formData.append("Local", city);
    formData.append("State", state);
    formData.append("District", district);
    if (latitude !== null) {
      formData.append("latitude", latitude);
      formData.append("longitude", longitude);
    }
    formData.append("serviceName", servicename);
    formData.append("pricingModel", pricingModel);
    formData.append("price", price);
    formData.append("experience", experience);

    try {
      const response = await axios.post(
        `${API_URL}/service/register`,
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("role", "provider");
      setServiceProvider(response.data.SPdb);
      setAuthUser(null);
      toast.success("Service Provider registration successful");
      resetForm();
      navigate("/home"); 
    } catch (error) {
      const errorMsg = error.response?.data?.error || error.message;
      setError(errorMsg);
      toast.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const submithandler2 = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    if (!profileImage) {
      setError("Please select an image");
      return;
    }
    if (!city || !state) {
      setError("City and State are required");
      return;
    }

    setError("");
    setLoading(true);

    const formData = new FormData();
    formData.append("file", profileImage);
    formData.append("firstName", firstName);
    formData.append("lastName", lastName);
    formData.append("email", email);
    formData.append("phone", phone);
    formData.append("password", password);
    formData.append("Local", city);
    formData.append("State", state);
    formData.append("District", district);
    if (latitude !== null) {
      formData.append("latitude", latitude);
      formData.append("longitude", longitude);
    }

    try {
      const response = await axios.post(
        `${API_URL}/user/register`,
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("role", "user");
      setAuthUser(response.data.User);
      setServiceProvider(null);
      toast.success("User registration successful");
      resetForm();
      navigate("/home"); 
    } catch (error) {
      const errorMsg = error.response?.data?.error || error.message;
      setError(errorMsg);
      toast.error(errorMsg);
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

            <div className="flex items-center justify-center gap-5">
              <div className="w-1/3">
                <label className="mb-2 text-black">City</label>
                <input
                  type="text"
                  className="w-full p-3 border rounded-lg mb-3"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Enter your address"
                  required
                />
              </div>
              <div className="w-1/3">
                <label className="mb-2 text-black">State</label>
                <input
                  type="text"
                  className="w-full p-3 border rounded-lg mb-3"
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  placeholder="Enter your address"
                  required
                />
              </div>
              <div className="w-1/3">
                <label className="mb-2 text-black">District</label>
                <input
                  type="text"
                  className="w-full p-3 border rounded-lg mb-3"
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  placeholder="Enter your address"
                  required
                />
              </div>
            </div>

            <LocationPicker lat={latitude} lng={longitude} onChange={handlePickLocation} />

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
              onSubmit={submithandler}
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
              <label className="mb-2 text-black">Email Address</label>
              <input
                type="email"
                className="w-full p-3 border rounded-lg mb-3"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
              />

              <div className="flex items-center justify-center gap-5">
                <div className="w-1/3">
                  <label className="mb-2 text-black">City</label>
                  <input
                    type="text"
                    className="w-full p-3 border rounded-lg mb-3"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Enter your address"
                    required
                  />
                </div>
                <div className="w-1/3">
                  <label className="mb-2 text-black">State</label>
                  <input
                    type="text"
                    className="w-full p-3 border rounded-lg mb-3"
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    placeholder="Enter your address"
                    required
                  />
                </div>
                <div className="w-1/3">
                  <label className="mb-2 text-black">District</label>
                  <input
                    type="text"
                    className="w-full p-3 border rounded-lg mb-3"
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    placeholder="Enter your address"
                    required
                  />
                </div>
              </div>
              <LocationPicker lat={latitude} lng={longitude} onChange={handlePickLocation} />

              <label className="block text-black">Experience (years)</label>
              <input
                type="number"
                name="experience"
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
                className="w-full p-2 border rounded-lg mb-3"
                required
                min="0"
                placeholder="Enter years of experience"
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
                  name="servicename"
                  value={servicename}
                  onChange={(e) => setServicename(e.target.value)}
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
