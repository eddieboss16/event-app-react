const mongoose = require('mongoose');

const EventSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String },
    date: { type: Date, required: true },
    time: { type: String }, // Time in HH:mm format
    venue: { type: String },
    category: { 
        type: String, 
        enum: [
            'music', 'concert', 'comedy', 'education', 'technology', 'sports', 'art', 'health', 'business', 'fashion', 
            'kids entertainment', 'festivals'
        ], 
        required: true 
    },
    picture: { type: String }, // URL or path to the event picture
    ticketTypes: [
        {
            type: { type: String, enum: ['VIP', 'Regular', 'VVIP'], required: true },
            price: { type: Number, required: true },
            quantity: { type: Number, required: true }
        }
    ],
    organiser: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    approved: { type: Boolean, default: false }
});

module.exports = mongoose.model('Event', EventSchema);
