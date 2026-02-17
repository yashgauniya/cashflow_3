
import React, { createContext, useState, useEffect } from "react";
import axiosInstance from "../lib/axios";
import { logoutUser, forgotPasswordUser } from "../services/authService";
import Cookies from "js-cookie";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // ================= STATE =================
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  // ================= LOGIN =================
  const loginContext = async (userData) => {
    setUser(userData); // login ke time user set

    // login ke turant baad profile fetch
    try {
      const res = await axiosInstance.get("/profile");
      console.log("Profile fetch after login:", res.data);

      if (res.data?.status) {
        setProfile(res.data.data);
      }
    } catch (error) {
      console.error("Profile fetch after login error:", error);
    }
  };

  // ================= PROFILE FETCH =================
  const fetchProfile = async () => {
    try {
      const res = await axiosInstance.get("/profile");
      console.log(" /profile API response:", res.data);

      if (res.data?.status) {
        setUser(res.data.data); // full user
        setProfile(res.data.data);
      } else {
        throw new Error("Profile fetch failed");
      }
    } catch (error) {
      console.error(" Profile fetch error:", error);
      Cookies.remove("authToken");
      setUser(null);
      setProfile(null);
    }
  };

  // ================= LOGOUT =================
  const logoutContext = async () => {
    try {
      await logoutUser();
    } catch (err) {
      console.log("Logout API error:", err);
    } finally {
      Cookies.remove("authToken");
      setUser(null);
      setProfile(null);

      // cross-tab logout
      localStorage.setItem("logout", Date.now());
    }
  };

  // ================= FORGOT PASSWORD =================
  const forgotPasswordContext = async (email) => {
    try {
      return await forgotPasswordUser(email);
    } catch (error) {
      throw error;
    }
  };

  // ================= INIT AUTH (ON REFRESH) =================
  useEffect(() => {
    const token = Cookies.get("authToken");

    if (!token) {
      setAuthLoading(false);
      return;
    }

    // token hai → profile lao → user restore
    fetchProfile().finally(() => {
      setAuthLoading(false);
    });
  }, []);

  // ================= CROSS-TAB LOGOUT SYNC =================
  useEffect(() => {
    const syncLogout = (event) => {
      if (event.key === "logout") {
        setUser(null);
        setProfile(null);
        console.log("User logged out in another tab.");
      }
    };

    window.addEventListener("storage", syncLogout);

    return () => window.removeEventListener("storage", syncLogout);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        authLoading,
        loginContext,
        logoutContext,
        forgotPasswordContext,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

