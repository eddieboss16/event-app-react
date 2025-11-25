const Event = require('../models/Event');
const { eventSchema } = require('../utils/validationSchemas');
const { sendEmail } = require('../utils/mailer'); // For sending email notifications
const generateTicketPdf = require('../utils/generateTicketPdf'); // For generating PDFs (if needed)

// Create a new event
exports.createEvent = async (req, res) => {
    try {
        // Validate the request body against the schema
        const { error } = eventSchema.validate(req.body);
        if (error) return res.status(400).json({ error: error.details[0].message });

        // Allow both organizers and admins to create events
        if (req.user.role !== 'organiser' && req.user.role !== 'admin') {
            return res.status(403).json({ message: 'Not authorized' });
        }

        // Extract event details from request body
        const { title, description, date, time, venue, category, picture, ticketTypes } = req.body;

        // Validate ticket types and quantities
        if (!ticketTypes || !ticketTypes.length) {
            return res.status(400).json({ message: 'At least one ticket type is required' });
        }

        // Create a new event with the provided details
        const event = new Event({
            title,
            description,
            date,
            time,
            venue,
            category,
            picture,
            ticketTypes,
            organiser: req.user._id,
            approved: true // Automatically approve events created by organizers
        });

        await event.save();

        // Send an email notification when an event is created
        await sendEmail(
            req.user.email,
            'Event Created',
            `Your event "${title}" has been successfully created and approved.`,
            `<p>Your event <strong>${title}</strong> has been successfully created and approved.</p>`
        );

        res.status(201).json(event);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// Update an existing event
exports.updateEvent = async (req, res) => {
    try {
        const { id } = req.params;
        const event = await Event.findById(id);

        if (!event) return res.status(404).json({ message: 'Event not found' });

        // Check if the user is authorized to update the event
        if (req.user.role !== 'admin' && req.user._id.toString() !== event.organiser.toString()) {
            return res.status(403).json({ message: 'Not authorized' });
        }

        // Validate the request body against the schema
        const { error } = eventSchema.validate(req.body);
        if (error) return res.status(400).json({ error: error.details[0].message });

        // Update the event with new data
        Object.assign(event, req.body);
        event.approved = true; // Ensure the event remains approved after update

        await event.save();

        // Send an email notification when an event is updated
        await sendEmail(
            req.user.email,
            'Event Updated',
            `Your event "${event.title}" has been successfully updated.`,
            `<p>Your event <strong>${event.title}</strong> has been successfully updated.</p>`
        );

        res.json(event);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// Delete an event
exports.deleteEvent = async (req, res) => {
    try {
        const { id } = req.params;
        const event = await Event.findById(id);

        if (!event) return res.status(404).json({ message: 'Event not found' });

        // Allow deletion if the user is an admin or the event organizer
        if (req.user.role !== 'admin' && req.user._id.toString() !== event.organiser.toString()) {
            return res.status(403).json({ message: 'Access denied' });
        }

        // Use findByIdAndDelete to remove the event
        await Event.findByIdAndDelete(id);

        // Send an email notification when an event is deleted
        await sendEmail(
            req.user.email,
            'Event Deleted',
            `Your event "${event.title}" has been successfully deleted.`,
            `<p>Your event <strong>${event.title}</strong> has been successfully deleted.</p>`
        );

        res.json({ message: 'Event deleted' });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};
