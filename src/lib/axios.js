import axios from "axios";
import Cookies from "js-cookie";

// Yahan fallback URL zaroor daalein taaki agar .env fail ho toh ye chale
const BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  "https://flexrewards.net/Backend_new/api";


const axiosInstance = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// ✅ Request Interceptor (Har request se pehle chalega)
axiosInstance.interceptors.request.use(
  (config) => {
    const token = Cookies.get("authToken"); // Cookie se token uthaya

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default axiosInstance;
