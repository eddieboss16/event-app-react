import axios from 'axios';
import { toast } from 'react-toastify'; // Import Toastify
import 'react-toastify/dist/ReactToastify.css'; // Import Toastify styles

const api = axios.create({
  baseURL: 'http://localhost:8000/api',
});

// Request Interceptor: Set x-auth-token for all requests if available
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token'); // Get token from local storage
    if (token) {
      config.headers['x-auth-token'] = token; // Add the x-auth-token header
    }
    return config;
  },
  (error) => {
    toast.error('Error setting up the request.');
    return Promise.reject(error);
  }
);

// Response Interceptor: Handle global errors
api.interceptors.response.use(
  (response) => response, // Return response if it's OK
  (error) => {
    if (error.response) {
      // Handle specific status codes
      if (error.response.status === 401) {
        toast.error('Unauthorized. Please log in.');
      } else if (error.response.status === 403) {
        toast.error('Access denied.');
      } else if (error.response.status === 404) {
        toast.error('Resource not found.');
      } else if (error.response.status >= 500) {
        toast.error('Server error. Please try again later.');
      } else {
        toast.error(error.response.data.message || 'An error occurred.');
      }
    } else if (error.request) {
      toast.error('No response received. Please check your connection.');
    } else {
      toast.error('Error setting up request.');
    }
    return Promise.reject(error);
  }
);

export default api;
