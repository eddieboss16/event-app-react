const express = require('express');
const Event = require('../models/Event');
const { createEvent, updateEvent, deleteEvent } = require('../controllers/eventController');
const authMiddleware = require('../middlewares/authMiddleware');
const roleMiddleware = require('../middlewares/roleMiddleware');
const router = express.Router();

// Route to create an event
router.post('/', authMiddleware, roleMiddleware('organiser'), createEvent);

// Route to update an event
router.put('/:id', authMiddleware, roleMiddleware('organiser'), updateEvent);

// Route to delete an event
router.delete('/:id', authMiddleware, roleMiddleware('organiser', 'admin'), deleteEvent);

// Route to get events by category
router.get('/category/:category', async (req, res) => {
    try {
        const events = await Event.find({ category: req.params.category });
        res.status(200).json(events);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Route to get upcoming events with category filter
router.get('/upcoming', async (req, res) => {
    try {
        const now = new Date();
        const categoryFilter = req.query.category ? { category: req.query.category } : {}; // Apply category filter if provided

        const events = await Event.find({
            ...categoryFilter, // Spread category filter
            date: { $gte: now } // Filter for upcoming events
        }).sort({ date: 1 });

        res.status(200).json(events);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Route to get past events with category filter
router.get('/past', async (req, res) => {
    try {
        const now = new Date();
        const categoryFilter = req.query.category ? { category: req.query.category } : {}; // Apply category filter if provided

        const events = await Event.find({
            ...categoryFilter, // Spread category filter
            date: { $lt: now } // Filter for past events
        }).sort({ date: -1 });

        res.status(200).json(events);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Route to get event by ID (for details)
router.get('/:id', async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);
        if (!event) return res.status(404).json({ message: 'Event not found' });
        res.status(200).json(event);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

module.exports = router;
