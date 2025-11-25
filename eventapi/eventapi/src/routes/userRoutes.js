const express = require('express');
const {
    registerUser,
    loginUser,
    promoteToOrganiser,
    getUserDetails,
    updateUser,
    updatePassword,
    deleteUser,
    requestPasswordReset,
    resetPassword,
    uploadProfileImage // Import your new controller function
} = require('../controllers/userController');
const authMiddleware = require('../middlewares/authMiddleware');
const roleMiddleware = require('../middlewares/roleMiddleware');
const multer = require('multer');  // Import multer for file upload
const User = require('../models/user');

const router = express.Router();

// Set up multer for file uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/'); // Specify the folder to store uploaded images
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + '-' + file.originalname); // Rename file to avoid name collisions
    }
});

const upload = multer({ storage });

// User Registration and Login
router.post('/register', registerUser);
router.post('/login', loginUser);

// Route to promote a user to organiser
router.put('/promote/:userId', authMiddleware, roleMiddleware('admin'), promoteToOrganiser);

// Routes for the authenticated user
router.get('/me', authMiddleware, getUserDetails);
router.put('/me', authMiddleware, updateUser);
router.delete('/me', authMiddleware, deleteUser);
router.put('/me/password', authMiddleware, updatePassword);

// Route to upload profile image (protected)
// This is the endpoint where the image will be uploaded and saved to the database
router.post('/upload-profile-image', upload.single('profileImage'), uploadProfileImage);

// Route to request a password reset
router.post('/reset-request', requestPasswordReset);

// Route to reset the password using the reset code
router.post('/reset-password', resetPassword);

// Route to get all users (admin only)
router.get('/', authMiddleware, roleMiddleware('admin'), async (req, res) => {
    try {
        const users = await User.find(); // Fetch all users
        res.status(200).json(users);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Route to delete a user by admin
router.delete('/:userId', authMiddleware, roleMiddleware('admin'), async (req, res) => {
    try {
        const { userId } = req.params;
        const user = await User.findByIdAndDelete(userId);
        if (!user) return res.status(404).json({ message: 'User not found' });
        res.status(200).json({ message: 'User deleted', user });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Logout Route
router.post('/logout', authMiddleware, (req, res) => {
    // Since you're using JWT, there's no session to destroy on the server side.
    // Just return a success message.
    res.status(200).json({ message: 'Logout successful' });
});

module.exports = router;
