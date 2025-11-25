const User = require('../models/user');
const bcrypt = require('bcryptjs');
const jwt = require ('jsonwebtoken');
const crypto = require('crypto');
const { registerUserSchema, loginUserSchema, passwordResetSchema } = require('../utils/validationSchemas');
const { sendEmail } = require('../utils/mailer'); // For sending email notifications

// Register a new user
exports.registerUser = async (req, res) => {
    try {
        // Validate request body
        const { error } = registerUserSchema.validate(req.body);
        if (error) return res.status(400).json({ message: error.details[0].message });

        const { username, email, password } = req.body;

        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) return res.status(400).json({ message: 'User already exists' });

        // Hash the password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Create a new user
        const user = new User({ username, email, password: hashedPassword });
        await user.save();

        // Send a welcome email
        await sendEmail(
            email,
            'Welcome to Event Manager',
            'Thank you for registering on our platform.',
            `<p>Dear ${username},</p><p>Thank you for registering on our platform. We're excited to have you on board!</p>`
        );

        res.status(201).json({ message: 'User registered successfully' });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// Login a user
exports.loginUser = async (req, res) => {
    try {
        // Validate request body
        const { error } = loginUserSchema.validate(req.body);
        if (error) return res.status(400).json({ message: error.details[0].message });

        const { email, password } = req.body;

        // Find the user
        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ message: 'Invalid credentials' });

        // Check if password matches
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });

        // Generate a token
        const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1h' });
        res.json({ token });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// Promote a user to 'organiser'
exports.promoteToOrganiser = async (req, res) => {
    try {
        const { userId } = req.params;

        // Find the user by ID
        const user = await User.findById(userId);
        if (!user) return res.status(404).json({ message: 'User not found' });

        // Check if the user is already an organiser
        if (user.role === 'organiser') return res.status(400).json({ message: 'User is already an organiser' });

        // Update the user's role to 'organiser'
        user.role = 'organiser';
        await user.save();

        // Send a notification email to the user about the promotion
        await sendEmail(
            user.email,
            'Promotion to Organiser',
            'You have been promoted to an organiser.',
            `<p>Dear ${user.username},</p><p>Congratulations! You have been promoted to an organiser on our platform.</p>`
        );

        res.status(200).json({ message: 'User promoted to organiser', user });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// Get user details
exports.getUserDetails = async (req, res) => {
    try {
        const user = await User.findById(req.user._id); // Assuming `req.user._id` is set by auth middleware
        if (!user) return res.status(404).json({ message: 'User not found' });
        res.json(user);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// Update user details
exports.updateUser = async (req, res) => {
    try {
        const user = await User.findById(req.user._id); // Assuming `req.user._id` is set by auth middleware
        if (!user) return res.status(404).json({ message: 'User not found' });
        
        Object.assign(user, req.body);
        await user.save();
        res.json(user);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// Update user password
exports.updatePassword = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);
        if (!user) return res.status(404).json({ message: 'User not found' });

        const { oldPassword, newPassword } = req.body;

        // Validate old password
        const isMatch = await bcrypt.compare(oldPassword, user.password);
        if (!isMatch) return res.status(400).json({ message: 'Old password is incorrect' });

        // Hash the new password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(newPassword, salt);

        // Update the user's password
        user.password = hashedPassword;
        await user.save();

        // Send a notification email about the password change
        await sendEmail(
            user.email,
            'Password Updated',
            'Your password has been successfully updated.',
            `<p>Dear ${user.username},</p><p>Your password has been successfully updated.</p>`
        );

        res.status(200).json({ message: 'Password updated successfully' });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// Request password reset
exports.requestPasswordReset = async (req, res) => {
    try {
        const { email } = req.body;

        const user = await User.findOne({ email });
        if (!user) return res.status(404).json({ message: 'User not found' });

        // Generate a reset token and expiration
        const resetToken = crypto.randomBytes(32).toString('hex');
        user.resetPasswordToken = resetToken;
        user.resetPasswordExpires = Date.now() + 3600000; // Expires in 1 hour

        await user.save();

        // Construct the reset URL
        const resetURL = `${process.env.FRONTEND_URL}/reset-password/${resetToken}`;
        
        // Send password reset email
        await sendEmail(
            email,
            'Password Reset Request',
            `Dear ${user.username}, you requested a password reset.`,
            `<p>Click the link below to reset your password:</p><a href="${resetURL}">Reset Password</a>`
        );

        res.status(200).json({ message: 'Password reset email sent' });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// Reset password
exports.resetPassword = async (req, res) => {
    try {
        const { token, newPassword } = req.body;

        // Find user by token and check if it's still valid
        const user = await User.findOne({
            resetPasswordToken: token,
            resetPasswordExpires: { $gt: Date.now() }
        });
        if (!user) return res.status(400).json({ message: 'Invalid or expired token' });

        // Hash new password
        const hashedPassword = await bcrypt.hash(newPassword, 10);
        user.password = hashedPassword;
        user.resetPasswordToken = undefined;
        user.resetPasswordExpires = undefined;

        await user.save();

        // Notify user about successful password reset
        await sendEmail(
            user.email,
            'Password Reset Successful',
            `Dear ${user.username}, your password has been successfully reset.`,
            `<p>You can now log in with your new password.</p>`
        );

        res.status(200).json({ message: 'Password reset successful' });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// Delete a user
exports.deleteUser = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);
        if (!user) return res.status(404).json({ message: 'User not found' });

        // Delete user account
        await User.findByIdAndDelete(req.user._id);

        // Send notification about account deletion
        await sendEmail(
            user.email,
            'Account Deleted',
            `Dear ${user.username}, your account has been successfully deleted.`,
            `<p>If this was a mistake, please contact support.</p>`
        );

        res.status(200).json({ message: 'User deleted successfully' });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};exports.uploadProfileImage = async (req, res) => {
    try {
        // Check if an image was uploaded
        if (!req.file) {
            return res.status(400).json({ message: 'No image uploaded' });
        }

        // Get the uploaded file path
        const imagePath = req.file.path;

        // If the user is authenticated, update their profile with the image path
        if (req.user) {
            const userId = req.user.id;
            const user = await User.findByIdAndUpdate(userId, { profileImage: imagePath }, { new: true });

            if (!user) {
                return res.status(404).json({ message: 'User not found' });
            }

            return res.status(200).json({ message: 'Profile image uploaded successfully', user });
        }

        // If the user is not authenticated (unauthenticated users)
        // For unauthenticated users, you may either store the image URL temporarily or not store it at all.
        // For simplicity, you can return the image URL in the response.

        return res.status(200).json({ message: 'Profile image uploaded successfully', profileImageUrl: imagePath });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error while uploading image' });
    }
};
