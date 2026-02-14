import axiosInstance from "../lib/axios";

// Signup API
export const signupUser = async (data) => {
  const response = await axiosInstance.post("/sign-up", data);
  return response.data;
};

// Login API
export const loginUser = async (userData) => {
  try {
    const response = await axiosInstance.post("/sign-in", userData);
    return response; 
  } catch (error) {
    throw error; // Taaki Login.jsx ka catch block ise pakad sake
  }
};