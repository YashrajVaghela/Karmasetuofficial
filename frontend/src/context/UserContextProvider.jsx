import axios from "axios";
import React, { createContext, useContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export default function AuthProvider({ children }) {
  const [authUser, setAuthUser] = useState(null);
  

  

  useEffect(() => {
    const token = localStorage.getItem("token");
    console.log("Token on mount:", token);
    if (token) {
      console.log("data seved");
      
    } else {
      console.log("No token or authUser already set, skipping fetch");

    }
  }, []);

  

  return (
    <AuthContext.Provider value={{ authUser, setAuthUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);