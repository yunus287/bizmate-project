import React, { createContext, useContext, useState } from "react";

// Simulated users DB
const fakeDb = [
  {
    fullName: "Test User",
    mobile: "9876543210",
    email: "test@example.com",
    password: "password123",
    city: "Mumbai",
    state: "Maharashtra",
    createdAt: new Date().toISOString()
  }
];

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);

  // Registration mock (for demonstration)
  const register = async (data) => {
    // In real app, post to server, here we store in local array
    const exists = fakeDb.find(
      u => u.email === data.email || u.mobile === data.mobile
    );
    if (exists) {
      return { success: false, error: "Email or mobile already registered." };
    }
    fakeDb.push({ ...data, createdAt: new Date().toISOString() });
    return { success: true };
  };

  // Login: accept either mobile or email
  const login = async ({ loginId, password }) => {
    const user = fakeDb.find(
      u =>
        (u.email === loginId || u.mobile === loginId) &&
        u.password === password
    );
    if (user) {
      setIsAuthenticated(true);
      setUser(user);
      return { success: true };
    }
    return {
      success: false,
      error: "Invalid login ID or password."
    };
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        user,
        login,
        register,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
