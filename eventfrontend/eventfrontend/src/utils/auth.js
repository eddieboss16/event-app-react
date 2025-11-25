import axios from 'axios';

// Function to save the token to localStorage
export const saveToken = (token) => {
    localStorage.setItem('x-auth-token', token);
};

// Function to remove the token from localStorage
export const removeToken = () => {
    localStorage.removeItem('x-auth-token');
};

// Function to set the token in the axios default headers
export const setAuthToken = (token) => {
    if (token) {
        // If token exists, set it in the headers
        axios.defaults.headers.common['x-auth-token'] = token;
    } else {
        // If no token, remove it from headers
        delete axios.defaults.headers.common['x-auth-token'];
    }
};
