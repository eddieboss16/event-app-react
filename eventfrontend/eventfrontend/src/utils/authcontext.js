import React, { createContext, useState, useEffect } from 'react';
import api from '../utils/api'; 
import { saveToken, removeToken, setAuthToken } from './auth'; 
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true); 

    useEffect(() => {
        const token = localStorage.getItem('x-auth-token');
        if (token) {
            setAuthToken(token);
            fetchUser(); 
        } else {
            setLoading(false); 
        }
    }, []);

    const fetchUser = async () => {
        try {
            const token = localStorage.getItem('x-auth-token');
            const response = await api.get('/users/me', {
                headers: {
                    'x-auth-token': token 
                }
            });
            setUser(response.data); 
            toast.success('User data loaded successfully!');
        } catch (error) {
            console.error('Error fetching user:', error);
            setUser(null); 
            toast.error('Failed to fetch user details.');
        } finally {
            setLoading(false); 
        }
    };

    const login = async (email, password, navigate) => {
        try {
            setLoading(true);
            const response = await api.post('/auth/login', { email, password });
            const { token, userData } = response.data;

            saveToken(token); 
            setAuthToken(token); 
            setUser(userData); 
            toast.success('Login successful!');

            navigate(userData.role === 'admin' ? '/admin-dashboard' : '/me');
        } catch (error) {
            console.error('Login failed:', error);
            toast.error(error.response?.data?.message || 'Login failed. Please check your credentials.');
        } finally {
            setLoading(false);
        }
    };

    const logout = () => {
        removeToken(); 
        setUser(null); 
        delete api.defaults.headers.common['x-auth-token']; 
        toast.success('Logout successful!'); 
    };

    const register = async (username, email, password) => {
        try {
            setLoading(true); 
            await api.post('/auth/register', { username, email, password });
            toast.success('Registration successful!');
        } catch (error) {
            console.error('Registration failed:', error);
            toast.error(error.response?.data?.message || 'Registration failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const updateUserProfile = async (userData) => {
        try {
            setLoading(true); 
            const response = await api.put('/users/me', userData, {
                headers: {
                    'x-auth-token': localStorage.getItem('x-auth-token') 
                }
            });
            setUser(response.data); 
            toast.success('Profile updated successfully!');
        } catch (error) {
            console.error('Error updating profile:', error);
            toast.error(error.response?.data?.message || 'Profile update failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const deleteAccount = async () => {
        try {
            setLoading(true); 
            await api.delete('/users/me', {
                headers: {
                    'x-auth-token': localStorage.getItem('x-auth-token') 
                }
            });
            logout(); 
            toast.success('Account deleted successfully!');
        } catch (error) {
            console.error('Error deleting account:', error);
            toast.error(error.response?.data?.message || 'Failed to delete account. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const updatePassword = async (oldPassword, newPassword) => {
        try {
            setLoading(true);
            await api.put('/users/me/password', { oldPassword, newPassword }, {
                headers: {
                    'x-auth-token': localStorage.getItem('x-auth-token') 
                }
            });
            toast.success('Password updated successfully!');
        } catch (error) {
            console.error('Failed to update password:', error);
            toast.error(error.response?.data?.message || 'Failed to update password.');
        } finally {
            setLoading(false);
        }
    };
    
    
    return (
        <AuthContext.Provider value={{
            user,
            setUser,
            login,
            logout,
            register,
            loading,
            updateUserProfile,
            deleteAccount,
            updatePassword, // Added here
        }}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthContext;
