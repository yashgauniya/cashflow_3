import React, { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedName = localStorage.getItem("username");
    if (savedName) setUser({ username: savedName });
  }, []);

  const loginContext = (userData) => {
    setUser(userData);
    localStorage.setItem("username", userData.username);
  };

  return (
    <AuthContext.Provider value={{ user, loginContext }}>
      {children}
    </AuthContext.Provider>
  );
};