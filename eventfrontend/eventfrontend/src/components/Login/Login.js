import React, { useState, useContext } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import AuthContext from '../../utils/authcontext'; // Access your AuthContext
import './Login.css';

const Login = () => {
    const [email, setEmail] = useState(''); // State for email input
    const [password, setPassword] = useState(''); // State for password input
    const navigate = useNavigate(); // Hook for navigation
    const { setUser } = useContext(AuthContext); // Get setUser function from AuthContext to update the user state

    const handleSubmit = async (e) => {
        e.preventDefault(); // Prevent default form submission behavior

        try {
            // Make the POST request to login the user
            const response = await axios.post('http://localhost:8000/api/users/login', { email, password });

            const { token } = response.data; // Extract token from response

            // Store token in localStorage (your project uses 'x-auth-token')
            localStorage.setItem('x-auth-token', token);

            // Set the authorization header for future requests using Axios defaults
            axios.defaults.headers.common['x-auth-token'] = token;

            // Fetch user profile data (assuming /me endpoint returns user profile)
            const userResponse = await axios.get('http://localhost:8000/api/users/me');

            // Update the user in AuthContext to reflect login
            setUser(userResponse.data); // Assuming userResponse.data contains the user info

            // Notify the user of successful login
            toast.success('Login successful! Redirecting to the homepage.');

            // Redirect to the homepage after successful login
            navigate('/'); // Change this line to redirect to the homepage
        } catch (error) {
            console.error('Login error:', error);

            // Provide specific error message or a generic one
            const errorMessage = error.response?.data?.message || 'Login failed. Please check your credentials and try again.';

            // Notify the user of the error
            toast.error(errorMessage);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="login-form">
            <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)} // Update email state
                    required
                />
            </div>
            <div className="form-group">
                <label htmlFor="password">Password</label>
                <input
                    type="password"
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)} // Update password state
                    required
                />
            </div>
            <button type="submit" className="submit-button">
                Login
            </button>
            <p>
                Don't have an account? <a href="/register">Sign up</a>
            </p>
            <p>
                <a href="/forgot-password">Forgot password?</a>
            </p>
        </form>
    );
};

export default Login;
