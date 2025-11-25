const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema( {
    username: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
     profileImage: { type: String, default: null },
    role: { type: String, enum: ['admin', 'organiser', 'registered'], default: 'registered' },
    resetPasswordToken: { type: String, default: undefined },
    resetPasswordExpires: { type: Date, default: undefined } 
});

module.exports = mongoose.model('User', UserSchema);
