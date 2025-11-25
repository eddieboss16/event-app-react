const mpesaService = require('../services/mpesaService'); // Import the instance of MpesaService
const Payment = require('../models/Payment'); // Import the Payment model

class MpesaController {
  // Method to initiate the STK Push payment
  async initiatePayment(req, res) {
    try {
      const { phone, amount } = req.body;

      // Validate phone number format (Kenyan phone numbers)
      const phoneRegex = /^2547[0-9]{8}$/;
      if (!phone || !phoneRegex.test(phone)) {
        return res.status(400).json({ error: 'Invalid phone number format. It must be a Kenyan number starting with 2547.' });
      }

      // Validate amount
      if (!amount || isNaN(amount) || amount <= 0) {
        return res.status(400).json({ error: 'Amount must be a valid positive number.' });
      }

      // Call the service to initiate the STK push
      const response = await mpesaService.initiateStkPush(amount, phone);

      // Save payment details in the database
      const payment = new Payment({
        transactionId: response.CheckoutRequestID,
        phone: phone,
        amount: amount,
        status: 'Pending', // Initial status
      });

      await payment.save();

      // Return the response from Safaricom M-Pesa API
      return res.json(response);

    } catch (error) {
      console.error('Error initiating payment:', error);
      return res.status(500).json({ error: error.message });
    }
  }

  // Method to handle the M-Pesa callback after payment is completed
  async mpesaCallback(req, res) {
    try {
      const callbackData = req.body;

      const { CheckoutRequestID, ResultCode, ResultDesc, PhoneNumber, Amount } = callbackData;

      if (ResultCode === 0) {
        // Payment was successful
        const payment = await Payment.findOneAndUpdate(
          { transactionId: CheckoutRequestID },
          { status: 'Paid' },
          { new: true }
        );

        if (!payment) {
          return res.status(404).json({ message: 'Payment not found' });
        }

        return res.status(200).json({ message: 'Payment successful' });
      } else if (ResultCode === 1) {
        // Payment failed
        const payment = await Payment.findOneAndUpdate(
          { transactionId: CheckoutRequestID },
          { status: 'Failed' },
          { new: true }
        );
        return res.status(200).json({ message: 'Payment failed' });
      } else {
        // Payment cancelled or unknown status
        const payment = await Payment.findOneAndUpdate(
          { transactionId: CheckoutRequestID },
          { status: 'Cancelled' },
          { new: true }
        );
        return res.status(200).json({ message: 'Payment cancelled or unknown' });
      }
    } catch (error) {
      console.error('Error processing M-Pesa callback:', error);
      return res.status(500).json({ error: 'Internal server error' });
    }
  }
}

module.exports = new MpesaController();
