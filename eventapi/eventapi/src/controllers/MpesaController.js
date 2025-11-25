const MpesaService = require('../services/mpesaService');  // Import the MpesaService 
const Payment = require('../models/Payment');  // Import the Payment model

class MpesaController {
  // Method to initiate the STK Push payment with parameters amount and phone only
  async initiatePayment(amount, phone) {
    try {
      // Default to a Kenyan phone number if none is provided
      phone = phone || '254702430127'; 
      phone = phone.trim();

      // Validate phone number format (Kenyan phone numbers)
      const phoneRegex = /^2547[0-9]{8}$/;

      if (!phone || !phoneRegex.test(phone)) {
        throw new Error('Invalid phone number format. It must be a Kenyan number starting with 2547.');
      }

      // Validate amount
      if (!amount || isNaN(amount) || amount <= 0) {
        throw new Error('Amount must be a valid positive number.');
      }

      // Call the service to initiate the STK push
      const response = await MpesaService.initiateStkPush(amount, phone);

      // Ensure the response is valid (Checking for required properties)
      if (!response || !response.CheckoutRequestID || !response.CheckoutURL) {
        throw new Error('Error initiating payment. Please try again.');
      }

      // Save payment details in the database
      const payment = new Payment({
        transactionId: response.CheckoutRequestID,
        phone: phone,
        amount: amount,
        status: 'Pending', // Initial status
      });

      await payment.save();

      // Return the response from Safaricom M-Pesa API
      return {
        message: 'Payment initiated successfully. Please complete the payment on your phone.',
        checkoutUrl: response.CheckoutURL,  // Provide the checkout URL to the user
      };

    } catch (error) {
     

      // Return a user-friendly error message
      throw new Error(`Error initiating payment: ${error.message || 'Please try again later.'}`);
    }
  }
}

module.exports = new MpesaController();
