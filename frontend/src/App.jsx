
import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Start from "./pages/Start";
import Home from "./pages/home";
import Admin from "./pages/Admin";
import ServiceProviderProfile from "./pages/ServiceProviderProfile";
import CommunityPage from "./pages/CommunityPage";
import UserContextProvider from "./context/UserContextProvider";
import Contact from "./pages/Contact";
import { ToastContainer } from "react-toastify";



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
      <Route path="/community" element={<CommunityPage/>} />
      <Route path="/Service-provider-Profile" element={<ServiceProviderProfile/>} />
      <Route path="/contact" element={<Contact/>} />

    </Routes>
    </UserContextProvider>
  );
}

export default App;
