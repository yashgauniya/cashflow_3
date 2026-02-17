import axios from "axios";
import Cookies from "js-cookie";

//  Safe Base URL
const BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  "https://flexrewards.net/Backend_new/api";

const axiosInstance = axios.create({
  baseURL: BASE_URL,
  //  cookies ke liye mandatory
  headers: {
    "Content-Type": "application/json",
  },
  
});


  //  REQUEST INTERCEPTOR

axiosInstance.interceptors.request.use(
  (config) => {
    const token = Cookies.get("authToken");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

/*   RESPONSE INTERCEPTOR */
axiosInstance.interceptors.response.use(
  (response) => response,

  async (error) => {
    const status = error.response?.status;

    //  Token invalid / expired / tempering
    if (status === 401) {
      Cookies.remove("authToken");

      // force logout
      window.location.href = "/";
    }

    //  Validation error
    if (status === 422) {
      console.error("Validation Error:", error.response.data);
    }

    return Promise.reject(error);
  }
);





export default axiosInstance;
