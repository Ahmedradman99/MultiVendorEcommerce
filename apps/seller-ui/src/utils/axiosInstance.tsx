import axios from "axios";

const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_SERVER_URI,
  withCredentials: true,
});

let isRefreshing = false;
let refreshSubscribers: (() => void)[] = [];

// Handle logout and prevent infinite loops
const handleLogout = () => {
  if (window.location.pathname !== "/login") {
    window.location.href = "/login";
  }
};

// Handle adding a new access token to queued requests

const subscribeTokenRefresh = (callback: () => void) => {
  refreshSubscribers.push(callback);
};

// Execute queued requests after refresh
const onRefreshSuccess = () => {
  refreshSubscribers.forEach((callback) => callback());
  refreshSubscribers = [];
};

// Handle API requests
axiosInstance.interceptors.request.use(
  (config) => config,
  (error) => Promise.reject(error)
);


// Handle expired tokens and refresh logic

axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    // const originalRequest = error.config;
    const originalRequest = error.config as any;
    0

    // prevent infinite retry loop
    // if (error.response?.status === 401 && !originalRequest._retry)
    if (
      error.response?.status === 401 &&
      !originalRequest._retry &&
      !originalRequest.url.includes("/refresh-token")
    ) {
      if (isRefreshing) {
        return new Promise((resolve) => {
          subscribeTokenRefresh(() =>
            resolve(
              axiosInstance({
                ...originalRequest,
                withCredentials: true,
              })
            )
          );

        });
      };

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        await axiosInstance.post(
          "/api/refresh-token",
          {},
          { withCredentials: true }
        );


        isRefreshing = false;
        onRefreshSuccess();

        return axiosInstance({
          ...originalRequest,
          withCredentials: true,
        });


      } catch (error) {
        isRefreshing = false;
        refreshSubscribers = [];
        handleLogout();
        return Promise.reject(error);
      }

    }
    return Promise.reject(error);
  }
);


export default axiosInstance;
