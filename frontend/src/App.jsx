
import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Start from "./pages/Start";
import Home from "./pages/home";
import Admin from "./pages/Admin";
import ServiceProviderProfile from "./pages/ServiceProviderProfile";
import CommunityPage from "./pages/CommunityPage";
import UserContextProvider from "./context/UserContextProvider";
import  GetContect  from "./pages/GetContect";
import User from "./pages/User";
import BookingPage from "./pages/Booking";
import HomeSevice from "./pages/homeSevice";
import { ToastContainer } from "react-toastify";
import ServiceDetails from "./pages/ServiceDetails";


function App() {
  return (
    <UserContextProvider>
      <ToastContainer />
      <Routes>
      
      <Route path="/Home" element={<Home/>} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/start" element={<Start/>} />
      <Route path="/admin" element={<Admin/>}/>
      <Route path="/services" element={<CommunityPage/>} />
      <Route path="/GetContect"  element={<GetContect/>}/>
      <Route path="/booking/:uid/:sid" element={<BookingPage/>} />
      <Route path="/user/:id" element={<User/>} />
      <Route path="/homeSevice/:id" element={<HomeSevice/>} />
      <Route path="/Service-provider-Profile/:id" element={<ServiceProviderProfile />} />
      <Route path="/Service-provider-Profile-Details/:id" element={<ServiceDetails/>} />
       
    </Routes>
    </UserContextProvider>
  );
}

export default App;
