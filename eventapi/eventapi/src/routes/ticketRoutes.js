const express = require('express');
const router = express.Router();
const { purchaseTicket, cancelTicket, getUserTickets,getAllTickets } = require('../controllers/ticketController');
const authMiddleware = require('../middlewares/authMiddleware'); // Middleware to authenticate the user

// Route to purchase a ticket
router.post('/purchase', authMiddleware, purchaseTicket);

// Route to cancel a ticket
router.delete('/cancel/:ticketId', authMiddleware, cancelTicket);

// Route to retrieve all tickets for the authenticated user
router.get('/my-tickets', authMiddleware, getUserTickets);
router.get("/all-tickets", authMiddleware, getAllTickets); 

module.exports = router;
