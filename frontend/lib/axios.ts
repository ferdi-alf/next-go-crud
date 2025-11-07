import axios from "axios";

const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
});

axiosInstance.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response) {
      const message =
        error.response.data?.message || "Terjadi Kesalahan pada Server";
      return Promise.reject(new Error(message));
    } else if (error.request) {
      return Promise.reject(new Error("Tidak dapat terhubung ke server"));
    } else {
      return Promise.reject(new Error("Terjadi Kesalahan"));
    }
  }
);

export default axiosInstance;
