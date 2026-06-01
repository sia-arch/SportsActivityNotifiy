import axios from "axios";

// Create an Axios instance
const axiosInstance = axios.create({
  baseURL: 'http://127.0.0.1:8000',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add a request interceptor to add authentication tokens (if needed)
axiosInstance.interceptors.request.use(
  (config) => {
    // Add token if available (e.g., from localStorage)
    const token = localStorage.getItem('token');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add a response interceptor to handle responses or errors globally
axiosInstance.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // Handle global errors (e.g., show a toast notification)
    console.error('API Error:', error);
    return Promise.reject(error);
  }
);

export default axiosInstance;
