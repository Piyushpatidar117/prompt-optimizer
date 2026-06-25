import React, { createContext, useState, useContext } from 'react';
import axios from 'axios';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // The login function will be called from the Login component
  const login = (userData) => {
    setUser(userData);
    // In a real-world app, you would also handle JWT tokens.
    // For example, store the token in localStorage and set it in axios headers.
    // localStorage.setItem('token', userData.token);
    // axios.defaults.headers.common['Authorization'] = `Bearer ${userData.token}`;
  };

  // The logout function can be called from a navbar or profile button
  const logout = () => {
    setUser(null);
    // localStorage.removeItem('token');
    // delete axios.defaults.headers.common['Authorization'];
  };

  // The value object contains the state and functions to be shared
  const value = { user, isAuthenticated: !!user, login, logout };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// This is a custom hook that makes it easy to use the auth context
export const useAuth = () => {
  return useContext(AuthContext);
};