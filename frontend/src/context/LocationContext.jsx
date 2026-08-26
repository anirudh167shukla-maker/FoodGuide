import React, { createContext, useContext, useState, useEffect } from 'react';
import { restaurantService } from '../services/api';

const LocationContext = createContext(null);

const DEFAULT_CITIES = ['All Cities', 'New York', 'San Francisco', 'Chicago', 'Austin', 'Los Angeles'];

export const LocationProvider = ({ children }) => {
  const [selectedCity, setSelectedCity] = useState(() => {
    return localStorage.getItem('foodguide_city') || 'All Cities';
  });

  const [availableCities, setAvailableCities] = useState(DEFAULT_CITIES);

  useEffect(() => {
    localStorage.setItem('foodguide_city', selectedCity);
  }, [selectedCity]);

  useEffect(() => {
    const fetchLocations = async () => {
      try {
        const res = await restaurantService.getLocations();
        if (res.success && Array.isArray(res.data) && res.data.length > 0) {
          const cities = ['All Cities', ...res.data];
          setAvailableCities(Array.from(new Set(cities)));
        }
      } catch {
        // Use default cities fallback
      }
    };
    fetchLocations();
  }, []);

  const changeCity = (city) => {
    setSelectedCity(city);
  };

  return (
    <LocationContext.Provider
      value={{
        selectedCity,
        availableCities,
        changeCity,
      }}
    >
      {children}
    </LocationContext.Provider>
  );
};

export const useLocation = () => {
  const context = useContext(LocationContext);
  if (!context) throw new Error('useLocation must be used within a LocationProvider');
  return context;
};
