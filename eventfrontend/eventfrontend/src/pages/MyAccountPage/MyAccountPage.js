import React, { useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthContext from '../../utils/authcontext';
import { toast } from 'react-toastify';
import './MyAccountPage.css';
import axios from 'axios';

const MyAccountPage = () => {
    const { user, updateUserProfile, deleteAccount, logout, updatePassword } = useContext(AuthContext);
    const [formData, setFormData] = useState({
        username: '',
        email: '',
    });
    const [loading, setLoading] = useState(true);
    const [passwordData, setPasswordData] = useState({
        oldPassword: '',
        newPassword: '',
    });
    const [profilePicture, setProfilePicture] = useState(null);
    const [loadingPassword, setLoadingPassword] = useState(false);
    const [imageFile, setImageFile] = useState(null); // Track image file for upload
    const navigate = useNavigate();

    const fileInputRef = React.useRef(null); // Create a reference for the file input

    useEffect(() => {
        if (user) {
            setFormData({
                username: user.username || '',
                email: user.email || '',
            });
            setProfilePicture(user.profilePicture || null);
            setLoading(false);
        } else {
            setLoading(false);
        }
    }, [user]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({ ...prevData, [name]: value }));
    };

    const handlePasswordChange = (e) => {
        const { name, value } = e.target;
        setPasswordData((prevData) => ({ ...prevData, [name]: value }));
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await updateUserProfile(formData);
            toast.success('Profile updated with love! ❤️');
        } catch (error) {
            toast.error('Oops! Something went wrong. Try again.');
        } finally {
            setLoading(false);
        }
    };

    const handlePasswordUpdate = async (e) => {
        e.preventDefault();
        setLoadingPassword(true);
        try {
            await updatePassword(passwordData.oldPassword, passwordData.newPassword);
            setPasswordData({ oldPassword: '', newPassword: '' });
            toast.success('Password changed successfully! 🌟');
        } catch (error) {
            toast.error('Oops! Couldn’t change your password. Try again.');
        } finally {
            setLoadingPassword(false);
        }
    };

    const handleDelete = async () => {
        const confirmDelete = window.confirm("Are you sure you want to say goodbye? 💔");
        if (confirmDelete) {
            try {
                await deleteAccount();
                toast.success('Your account has been deleted. We’ll miss you! 😢');
                logout();
                navigate('/login');
            } catch (error) {
                toast.error('Something went wrong. Try again later!');
            }
        }
    };

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const handlePictureChange = (e) => {
        const file = e.target.files[0];
        if (!file) {
            console.error("No file selected.");
            toast.error("Please select an image.");
            return;
        }

        // Preview image instantly
        setImageFile(file);
        setProfilePicture(URL.createObjectURL(file));
    };

    const handleProfileImageUpload = async (e) => {
        e.preventDefault();

        if (!imageFile) {
            toast.error("Please select an image before uploading.");
            return;
        }

        const formData = new FormData();
        formData.append("profileImage", imageFile);

        try {
            const response = await axios.post("http://localhost:8000/api/users/upload-profile-image", formData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            });

            if (response.data.profileImageUrl) {
                setProfilePicture(response.data.profileImageUrl);
                toast.success("Profile image uploaded successfully!");
            } else {
                toast.error("Upload successful, but no image URL received.");
            }
        } catch (error) {
            console.error("Error during upload:", error);
            toast.error("Something went wrong. Please try again later.");
        }
    };

    const triggerFileInput = () => {
        fileInputRef.current.click(); // Programmatically trigger file input when the profile picture is clicked
    };

    if (loading) {
        return <div>Loading...</div>;
    }

    return (
        <div className="my-account-container">
            <div className="profile-header">
                <div className="profile-picture" onClick={triggerFileInput}>
                    <img
                        src={profilePicture || 'https://media.istockphoto.com/id/2149798261/photo/portrait-of-cheerful-man-using-smartphone-to-read-news-or-scroll-social-networks.jpg?s=612x612&w=0&k=20&c=wgQYga4wv7L7iX2qK7j_uDJDxtuPEJ5EADP5nqfnyu4='}
                        alt="Profile"
                        className="profile-img"
                    />
                    <input
                        type="file"
                        id="profilePic"
                        accept="image/*"
                        onChange={handlePictureChange}
                        ref={fileInputRef}  // Reference to trigger file input
                        className="file-input"
                        style={{ display: 'none' }} // Hide the input element
                    />
                  <button 
  onClick={handleProfileImageUpload} 
  className="upload-button" 
  disabled={!imageFile} // Disable the button if no image is selected
>
  Upload Profile Image
</button>

                </div>
                <div className="profile-info">
                    <h2>{formData.username || 'Username'}</h2>
                    <p>{formData.email || 'Email'}</p>
                </div>
            </div>

            <div className="profile-form">
                <h3>✨ Update Your Profile ✨</h3>
                <form onSubmit={handleUpdate}>
                    <label htmlFor="username">Username</label>
                    <input
                        type="text"
                        id="username"
                        name="username"
                        value={formData.username}
                        onChange={handleChange}
                        className="input-field"
                    />

                    <label htmlFor="email">Email</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="input-field"
                    />

                    <button type="submit" className="button update-button" disabled={loading}>
                        {loading ? 'Updating... 🐣' : 'Update Profile 💖'}
                    </button>
                </form>
            </div>

            <div className="password-form">
                <h3>🔒 Change Your Password 🔒</h3>
                <form onSubmit={handlePasswordUpdate}>
                    <label htmlFor="oldPassword">Old Password</label>
                    <input
                        type="password"
                        id="oldPassword"
                        name="oldPassword"
                        value={passwordData.oldPassword}
                        onChange={handlePasswordChange}
                        className="input-field"
                    />

                    <label htmlFor="newPassword">New Password</label>
                    <input
                        type="password"
                        id="newPassword"
                        name="newPassword"
                        value={passwordData.newPassword}
                        onChange={handlePasswordChange}
                        className="input-field"
                    />

                    <button type="submit" className="button change-password-button" disabled={loadingPassword}>
                        {loadingPassword ? 'Changing... 💖' : 'Change Password 🌼'}
                    </button>
                </form>
            </div>

            <div className="button-group">
                <button className="button logout-button" onClick={handleLogout}>
                    🚪 Logout
                </button>
                <button className="button delete-account-button" onClick={handleDelete}>
                    💔 Delete Account
                </button>
            </div>
        </div>
    );
};

export default MyAccountPage;
