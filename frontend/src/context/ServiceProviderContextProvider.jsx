import { API_URL } from "../config";
import React, { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

export const ServiceProviderAuthContext = createContext();

export default function ServiceProviderAuthProvider({ children }) {
  const [serviceProvider, setServiceProvider] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");
    // Only check the token if a service provider is logged in
    if (token && role === "provider") {
      axios
        .get(`${API_URL}/service/prof2`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        .then((response) => setServiceProvider(response.data.serviceProvider))
        .catch(() => setServiceProvider(null))
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  return (
    <ServiceProviderAuthContext.Provider value={{ serviceProvider, setServiceProvider }}>
      {!loading && children}
    </ServiceProviderAuthContext.Provider>
  );
}

export const useServiceProviderAuth = () => useContext(ServiceProviderAuthContext);
