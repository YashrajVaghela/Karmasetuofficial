import { API_URL } from "../config";
import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import { useServiceProviderAuth } from "../context/ServiceProviderContextProvider";
import { useAuth } from "../context/UserContextProvider";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Login() {
  const [userType, setUserType] = useState("Simple User");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const routerLocation = useLocation();
  const { setServiceProvider } = useServiceProviderAuth();
  const { setAuthUser } = useAuth();

  // If another page sent us here (like "Book Now"), go back there after login
  const redirectTo = routerLocation.state?.redirectTo || "/home";

  const submitHandlerSp = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`${API_URL}/service/login`, { email, password });
      toast.success("Service Provider Login Successfully...");
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", "provider");
      setServiceProvider(res.data.serviceProvider);
      setAuthUser(null);
      navigate("/home");
    } catch (err) {
      toast.error("Service Provider Login Failed: " + (err.response?.data?.error || err.message));
    }
  };

  const submithandler = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`${API_URL}/user/login`, { email, password });
      toast.success("User Login Successfully...");
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", "user");
      setAuthUser(res.data.User);
      setServiceProvider(null);
      navigate(redirectTo);
    } catch (err) {
      toast.error("User Login Failed: " + (err.response?.data?.error || err.message));
    }
  };

  const handleSubmit = (e) => {
    if (userType === "Simple User") {
      submithandler(e);
    } else {
      submitHandlerSp(e);
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <div className="bg-white shadow-md rounded-lg p-6 w-full max-w-sm">
        <h2 className="text-2xl font-bold text-center text-gray-700">Welcome Back</h2>
        <p className="text-center text-gray-500">Please sign in to continue</p>

        <form className="mt-4" onSubmit={handleSubmit}>
          <select
            className="w-full p-3 border rounded-lg mb-3"
            value={userType}
            onChange={(e) => setUserType(e.target.value)}
          >
            <option value="Simple User">Simple User</option>
            <option value="Service Provider">Service Provider</option>
          </select>

          <label className="block mb-2 text-gray-600">Email Address</label>
          <input
            type="email"
            className="w-full p-3 border rounded-lg mb-3"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label className="block mb-2 text-gray-600">Password</label>
          <input
            type="password"
            className="w-full p-3 border rounded-lg mb-3"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" className="w-full bg-yellow-500 text-white py-3 rounded-lg">
            Login
          </button>
        </form>

        <p className="text-center mt-4">
          Don't have an account? <Link to="/signup" className="text-yellow-500">Sign up</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;