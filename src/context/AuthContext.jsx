import React, { createContext, useState, useEffect } from "react";
import axiosInstance from "../lib/axios";
import { logoutUser, forgotPasswordUser } from "../services/authService";
import Cookies from "js-cookie";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

  //// STATE ////
  const [user, setUser] = useState(null);

  //// LOGIN CONTEXT ////
  const loginContext = (userData) => {
    setUser(userData);
  };

  //// USER PROFILE FETCH ////
  const dataFetch = async () => {
    try {
      const res = await axiosInstance.get("/profile");

      if (res.data.status) {
        setUser(res.data.data);
        console.log(`context data  is:`,user)
      }
    } catch (error) {
      console.log("Profile error is:", error);
    }
  };

  //// LOGOUT CONTEXT ////
  const logoutContext = async () => {
    try {
      await logoutUser(); // backend logout
    } catch (err) {
      console.log("Logout API error:", err);
    } finally {
      Cookies.remove("authToken"); //  token clear
      setUser(null);               //  auth clear
    }
  };

  //// FORGOT PASSWORD CONTEXT ////
  const forgotPasswordContext = async (email) => {
    try {
      const res = await forgotPasswordUser(email);
      return res; // { status: true, message: "..." }
    } catch (error) {
      console.log("Forgot password error:", error);
      throw error;
    }
  };

  //// USE EFFECT ////
  useEffect(() => {
    dataFetch();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        loginContext,
        logoutContext,
        forgotPasswordContext, 
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
