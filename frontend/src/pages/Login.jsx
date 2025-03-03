import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import UserContext from "../context/UserContext";

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { setUser } = useContext(UserContext);
  const navigate = useNavigate(); 
  const submithandler = (e) => {
    e.preventDefault();
    setUser({ email, password });
    navigate("/Home"); 
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <div className="bg-white shadow-md rounded-lg p-6 w-full max-w-sm">
        <h2 className="text-2xl font-bold text-center text-gray-700">Welcome Back</h2>
        <p className="text-center text-gray-500">Please sign in to continue</p>
        <form className="mt-4" onSubmit={submithandler}>
          <label className="block mb-2 text-gray-600">Email or Mobile Number</label>
          <input 
            type="text" 
            className="w-full p-3 border rounded-lg mb-3" 
            placeholder="Enter your email or mobile" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          
          <label className="block mb-2 text-gray-600">Password</label>
          <input 
            type="password" 
            className="w-full p-3 border rounded-lg mb-3" 
            placeholder="Enter your password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          
          <button type="submit" className="w-full bg-yellow-500 text-white py-3 rounded-lg">Login</button>
        </form>
        <p className="text-center mt-4">Don't have an account? <Link to="/signup" className="text-yellow-500">Sign up</Link></p>
      </div>
    </div>
  );
}

export default Login;
