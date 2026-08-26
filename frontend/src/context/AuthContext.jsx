import React, { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('foodguide_token') || null);
  const [loading, setLoading] = useState(true);

  // Initialize auth state
  useEffect(() => {
    const initAuth = async () => {
      const savedToken = localStorage.getItem('foodguide_token');
      const savedUser = localStorage.getItem('foodguide_user');
      
      if (savedToken && savedUser) {
        try {
          setUser(JSON.parse(savedUser));
          setToken(savedToken);
          // Verify with backend
          const res = await authService.getMe();
          if (res.success && res.data) {
            setUser(res.data);
            localStorage.setItem('foodguide_user', JSON.stringify(res.data));
          }
        } catch (err) {
          console.warn('Session verification fallback to stored user or login required');
        }
      }
      setLoading(false);
    };

    initAuth();
  }, []);

  const login = async (email, password) => {
    try {
      const res = await authService.login({ email, password });
      if (res.success && res.data) {
        const { token: newToken, user: authUser } = res.data;
        setToken(newToken);
        setUser(authUser);
        localStorage.setItem('foodguide_token', newToken);
        localStorage.setItem('foodguide_user', JSON.stringify(authUser));
        return { success: true, user: authUser };
      }
      return { success: false, message: res.message || 'Login failed' };
    } catch (error) {
      const message = error.response?.data?.message || error.message || 'Invalid email or password';
      return { success: false, message };
    }
  };

  const register = async (userData) => {
    try {
      const res = await authService.register(userData);
      if (res.success && res.data) {
        const { token: newToken, user: authUser } = res.data;
        setToken(newToken);
        setUser(authUser);
        localStorage.setItem('foodguide_token', newToken);
        localStorage.setItem('foodguide_user', JSON.stringify(authUser));
        return { success: true, user: authUser };
      }
      return { success: false, message: res.message || 'Registration failed' };
    } catch (error) {
      const message = error.response?.data?.message || error.message || 'Registration failed';
      return { success: false, message };
    }
  };

  // Quick 1-click Demo Login for effortless testing of all 3 roles
  const demoLogin = async (role) => {
    let email = 'customer1@example.com';
    if (role === 'RESTAURANT_OWNER') email = 'mario@bistro.com';
    if (role === 'ADMIN') email = 'admin@foodguide.com';
    return login(email, 'password123');
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('foodguide_token');
    localStorage.removeItem('foodguide_user');
  };

  const updateUserData = (updatedFields) => {
    setUser((prev) => {
      const updated = { ...prev, ...updatedFields };
      localStorage.setItem('foodguide_user', JSON.stringify(updated));
      return updated;
    });
  };

  const isCustomer = user?.role === 'CUSTOMER';
  const isOwner = user?.role === 'RESTAURANT_OWNER';
  const isAdmin = user?.role === 'ADMIN';

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        login,
        register,
        demoLogin,
        logout,
        updateUserData,
        isCustomer,
        isOwner,
        isAdmin,
        isAuthenticated: !!token && !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
