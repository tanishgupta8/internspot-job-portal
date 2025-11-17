import React, { createContext, useState, useContext, useEffect } from 'react';
import { authAPI } from '../services/api';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Check if user is logged in on app load
  useEffect(() => {
    const checkAuthStatus = async () => {
      try {
        const res = await authAPI.checkAuth();
        if (res.data && res.data.isAuthenticated) {
          setUser(res.data.user);
        }
      } catch (err) {
        // Ignore auth check errors
      } finally {
        setLoading(false);
      }
    };

    checkAuthStatus();
  }, []);

  // Login function
  const login = async (email, password) => {
    setError(null);
    try {
      const result = await authAPI.login({ email, password });
      if (result.success) {
        setUser(result.user);
        return { success: true, user: result.user };
      } else {
        const message = result.message || 'Login failed';
        setError(message);
        return { success: false, message };
      }
    } catch (err) {
      const message = err.response?.data?.message || 'Network error. Please try again.';
      setError(message);
      return { success: false, message };
    }
  };

  // Signup function
  const signup = async (userData) => {
    setError(null);
    try {
      const result = await authAPI.signup(userData);
      if (result.success) {
        setUser(result.user);
        return { success: true, user: result.user };
      }
      return { success: false, message: result.message || 'Signup failed' };
    } catch (err) {
      setError(err.response?.data?.message || 'Signup failed');
      return { success: false, message: err.response?.data?.message || 'Signup failed' };
    }
  };

  // Logout function
  const logout = async () => {
    try {
      await authAPI.logout();
      setUser(null);
    } catch (err) {
      setError(err.response?.data?.message || 'Logout failed');
    }
  };

  const value = {
    user,
    loading,
    error,
    login,
    signup,
    logout,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};