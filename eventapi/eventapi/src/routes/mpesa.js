const express = require('express');
const router = express.Router();

// Import the MpesaController
const MpesaController = require('../controllers/MpesaController');

// Route to initiate M-Pesa payment (STK Push)
router.post('/initiate-payment', MpesaController.initiatePayment);

// Route to handle M-Pesa callback


module.exports = router;
