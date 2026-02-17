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
    throw error;
  }
};

// Logout API
export const logoutUser = async () => {
  const response = await axiosInstance.post("/logout");
  return response.data;
};

//  Forgot Password API
export const forgotPasswordUser = async (email) => {
  const response = await axiosInstance.post("/forgot-password", {
    email: email,
  });
  return response.data;
};

// Reset Password API
export const resetPasswordUser = async (data) => {
  const response = await axiosInstance.post("/reset-password", data);
  return response.data;
};