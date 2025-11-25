import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import './Register.css';

const Register = () => {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            // Make the POST request to register a user
            await axios.post('http://localhost:8000/api/users/register', { username, email, password });

            // Notify user of successful registration
            toast.success('Registration successful! Please log in.');

            // Redirect user to the login page
            navigate('/login');
        } catch (error) {
            console.error('Registration error:', error);

            // Provide a specific error message or a generic one if the response isn't clear
            const errorMessage = error.response?.data?.message || 'Registration failed. Please try again.';

            // Notify user of the error
            toast.error(errorMessage);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="register-form">
            <div className="form-group">
                <label htmlFor="username">Username</label>
                <input
                    type="text"
                    id="username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                />
            </div>
            <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
            </div>
            <div className="form-group">
                <label htmlFor="password">Password</label>
                <input
                    type="password"
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
            </div>
            <button type="submit" className="submit-button">
                Register
            </button>
            <p>Already have an account? <a href="/login">Login</a></p>
        </form>
    );
};

export default Register;
