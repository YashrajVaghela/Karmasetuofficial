import { API_URL } from "../config";
import axios from "axios";
import React, { createContext, useContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export default function AuthProvider({ children }) {
  const [authUser, setAuthUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");
    // Only check the token if a normal user is logged in
    if (token && role === "user") {
      axios
        .get(`${API_URL}/user/profile`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        .then((response) => setAuthUser(response.data.user))
        .catch(() => setAuthUser(null))
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  return (
    <AuthContext.Provider value={{ authUser, setAuthUser }}>
      {!loading && children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
