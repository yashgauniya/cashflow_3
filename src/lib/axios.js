import axios from "axios";

// Yahan fallback URL zaroor daalein taaki agar .env fail ho toh ye chale
const BASE_URL = import.meta.env.VITE_API_BASE_URL || "https://flexrewards.net/Backend_new/api";

console.log("Current API Base URL:", BASE_URL); 

const axiosInstance = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  // withCredentials: true,
});

export default axiosInstance;