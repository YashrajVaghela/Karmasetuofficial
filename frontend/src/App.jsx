import { Routes, Route, Navigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Start from "./pages/Start";
import Home from "./pages/home";
import Admin from "./pages/Admin";
import ServiceProviderProfile from "./pages/ServiceProviderProfile";
import CommunityPage from "./pages/CommunityPage";
import GetContect from "./pages/GetContect";
import User from "./pages/User";
import BookingPage from "./pages/Booking";
import HomeSevice from "./pages/homeSevice";
import ServiceDetails from "./pages/ServiceDetails";

// The auth providers are already added in main.jsx, so they are not repeated here
function App() {
  return (
    <>
      <ToastContainer />
      <Routes>
        <Route path="/" element={<Start />} />
        <Route path="/start" element={<Start />} />
        <Route path="/home" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/services" element={<CommunityPage />} />
        <Route path="/GetContect" element={<GetContect />} />
        <Route path="/booking/:uid/:sid" element={<BookingPage />} />
        <Route path="/user/:id" element={<User />} />
        <Route path="/homeSevice/:id" element={<HomeSevice />} />
        <Route path="/Service-provider-Profile/:id" element={<ServiceProviderProfile />} />
        <Route path="/Service-provider-Profile-Details/:id" element={<ServiceDetails />} />
        {/* Any unknown URL goes to home */}
        <Route path="*" element={<Navigate to="/home" />} />
      </Routes>
    </>
  );
}

export default App;
