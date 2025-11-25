const cron = require('node-cron');
const { sendEmail } = require('./mailer');
const Ticket = require('../models/Ticket'); // Assuming you have a Ticket model

// Scheduled job to send reminders
cron.schedule('0 9 * * *', async () => {
    try {
        const tickets = await Ticket.find({ date: { $gte: new Date() } }); // Find tickets for upcoming events
        tickets.forEach(ticket => {
            sendEmail(ticket.user.email, 'Event Reminder', 'You have an upcoming event!', '<p>Event details here</p>');
        });
    } catch (error) {
        console.error('Error sending event reminders:', error);
    }
});
