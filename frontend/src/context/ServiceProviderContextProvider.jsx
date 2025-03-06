import React, { createContext, useContext, useState, useEffect } from "react";

export const ServiceProviderAuthContext = createContext();

export default function ServiceProviderAuthProvider({ children }) {
  const [serviceProvider, setServiceProvider] = useState(null);

  return (
    <ServiceProviderAuthContext.Provider value={{ serviceProvider, setServiceProvider }}>
      {children}
    </ServiceProviderAuthContext.Provider>
  );
}

export const useServiceProviderAuth = () => useContext(ServiceProviderAuthContext);
