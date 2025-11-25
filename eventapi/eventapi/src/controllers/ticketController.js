const Ticket = require('../models/Ticket');
const Event = require('../models/Event');
const { purchaseTicketSchema } = require('../utils/validationSchemas');
const generateTicketPdf = require('../utils/generateTicketPdf');
const { sendEmail } = require('../utils/mailer');
const tmp = require('tmp');
const fs = require('fs');
const Payment = require('../models/Payment');
const MpesaController = require('../controllers/MpesaController');

// Purchase a ticket
const purchaseTicket = async (req, res) => {
    try {
        // Validate request body
        const { error } = purchaseTicketSchema.validate(req.body);
        if (error) return res.status(400).json({ message: error.details[0].message });

        const { eventId, tickets } = req.body; // No phone number or amount here
        const { phone } = req.user; // Assume phone is fetched from the authenticated user's profile

        // Check if the event exists
        const event = await Event.findById(eventId);
        if (!event) return res.status(404).json({ error: 'Event not found' });

        let totalAmount = 0;

        // Loop through tickets and process them
        for (const { type, quantity } of tickets) {
            const ticketType = event.ticketTypes.find(ticket => ticket.type === type);
            if (!ticketType) return res.status(400).json({ error: 'Invalid ticket type' });
            if (ticketType.quantity < quantity) return res.status(400).json({ error: 'Not enough tickets available' });

            // Update ticket quantity in the event
            ticketType.quantity -= quantity;
            await event.save();

            // Calculate the total amount for the tickets
            totalAmount += ticketType.price * quantity;

            // Save the ticket in the Ticket Model
            const ticket = new Ticket({
                event: eventId,
                user: req.user._id,
                type,
                quantity,
                purchasedAt: new Date(),
            });
            await ticket.save();

            // Generate and email the ticket PDF
            const tempFile = tmp.fileSync({ postfix: '.pdf' });
            const filePath = tempFile.name;

            try {
                await generateTicketPdf({
                    event: event.title,
                    user: req.user.username,
                    type: ticket.type,
                    quantity: ticket.quantity,
                    date: event.date,
                }, filePath);

                // Ensure the file exists before sending the email
                if (fs.existsSync(filePath)) {
                    await sendEmail(
                        req.user.email,
                        'Your Event Ticket',
                        'Thank you for your purchase! Please find your ticket attached.',
                        '<p>Thank you for your purchase! Please find your ticket attached.</p>',
                        [{ filename: `ticket-${ticket._id}.pdf`, path: filePath }]
                    );
                }
            } catch (pdfError) {
                console.error('Error generating or sending ticket:', pdfError);
                tempFile.removeCallback();
                return res.status(500).json({ error: 'Error generating or sending ticket' });
            }

            tempFile.removeCallback(); // Clean up temp file
        }

        // Initiate M-Pesa payment for the total amount
       // Use initiatePayment directly without passing req, res
const mpesaResponse = await MpesaController.initiatePayment(totalAmount, phone);


        // Save the payment in the Payment Model
        const payment = new Payment({
            transactionId: mpesaResponse.CheckoutRequestID,
            phone,
            amount: totalAmount,
            status: 'Pending', // Payment status starts as pending
        });
        await payment.save();

        // Respond with success and the M-Pesa checkout URL
        res.status(201).json({
            message: 'Tickets purchased successfully. Please complete payment.',
            checkoutUrl: mpesaResponse.CheckoutURL, // Provide the user with the M-Pesa checkout URL
        });

    } catch (error) {
        res.status(500).json({ error: 'Error purchasing ticket', details: error.message });
    }
};


// Cancel a ticket
const cancelTicket = async (req, res) => {
    try {
        const { ticketId } = req.params;

        // Find the ticket
        const ticket = await Ticket.findById(ticketId);
        if (!ticket) return res.status(404).json({ error: 'Ticket not found' });

        // Ensure the user is authorized to cancel this ticket
        if (req.user._id.toString() !== ticket.user.toString()) {
            return res.status(403).json({ error: 'Not authorized to cancel this ticket' });
        }

        // Increase the available quantity of the ticket type
        const event = await Event.findById(ticket.event);
        const ticketType = event.ticketTypes.find(t => t.type === ticket.type);
        if (ticketType) {
            ticketType.quantity += ticket.quantity;
            await event.save();
        }

        // Delete the ticket
        await Ticket.findByIdAndDelete(ticketId);

        res.json({ message: 'Ticket cancelled successfully' });
    } catch (error) {
        console.error('Error cancelling ticket:', error);
        res.status(500).json({ error: 'Error cancelling ticket', details: error.message });
    }
};

// Retrieve all tickets for the authenticated user
const getUserTickets = async (req, res) => {
    try {
        const tickets = await Ticket.find({ user: req.user._id }).populate('event');
        if (tickets.length === 0) return res.status(404).json({ message: 'No tickets found' });

        res.json(tickets);
    } catch (error) {
        console.error('Error retrieving tickets:', error);
        res.status(500).json({ error: 'Error retrieving tickets', details: error.message });
    }
};
const getAllTickets = async (req, res) => {
    try {
        if (req.user.role !== "admin") {
            return res.status(403).json({ message: "Access denied. Admins only." });
        }

        // Ensure user is being populated correctly
        const tickets = await Ticket.find().populate("event").populate("user", "name email");

        if (tickets.length === 0) {
            return res.status(404).json({ message: "No tickets booked yet." });
        }

        res.json(tickets);
    } catch (error) {
        console.error("Error retrieving all tickets:", error);
        res.status(500).json({ error: "Error retrieving all tickets", details: error.message });
    }
};



module.exports = {
    purchaseTicket,
    cancelTicket,
    getUserTickets,
    getAllTickets
};
