const axios = require('axios');
require('dotenv').config();

const baseUrl = 'https://sandbox.safaricom.co.ke/mpesa/stkpush/v1/processrequest'; // Correct base URL for STK Push

// Function to get the access token
const getAccessToken = async () => {
    try {
        const auth = Buffer.from(`${process.env.M_PESA_API_KEY}:${process.env.M_PESA_API_SECRET}`).toString('base64');
        const response = await axios.get('https://sandbox.safaricom.co.ke/oauth/v1/generate?grant_type=client_credentials', {
            headers: {
                'Authorization': `Basic ${auth}`
            }
        });
        return response.data.access_token;
    } catch (error) {
        console.error('Error fetching access token:', error.response ? error.response.data : error.message);
        throw new Error('Error fetching access token');
    }
};

// Function to initiate a payment
const initiatePayment = async (phoneNumber, amount) => {
    try {
        const token = await getAccessToken();

        // Normalize the phone number: remove non-numeric characters except '+'
        const normalizedPhoneNumber = phoneNumber
            .replace(/\D/g, '') // Remove all non-digit characters
            .replace(/^0/, '254'); // Replace leading 0 with country code

        // Validate the phone number to ensure it has 12 digits
        if (normalizedPhoneNumber.length !== 12) {
            throw new Error('Invalid phone number format. Expected 12 digits after normalization.');
        }

        const timestamp = new Date().toISOString().replace(/[-:TZ]/g, '').slice(0, 14); // Format YYYYMMDDHHMMSS
        const callbackUrl = `${process.env.APP_URL}/api/tickets/callback`;

        // Log details for debugging
        console.log('Access Token:', token);
        console.log('Normalized Phone Number:', normalizedPhoneNumber);
        console.log('Callback URL:', callbackUrl);
        console.log('Timestamp:', timestamp);

        const response = await axios.post(
            baseUrl,
            {
                "BusinessShortCode": process.env.M_PESA_SHORTCODE.trim(), // Remove extra spaces if any
                "Password": Buffer.from(`${process.env.M_PESA_SHORTCODE.trim()}:${process.env.M_PESA_LIPA_PASSKEY}:${timestamp}`).toString('base64'),
                "Timestamp": timestamp,
                "TransactionType": "CustomerPayBillOnline",
                "Amount": amount,
                "PartyA": normalizedPhoneNumber,
                "PartyB": process.env.M_PESA_SHORTCODE.trim(),
                "PhoneNumber": normalizedPhoneNumber,
                "CallBackURL": callbackUrl,
                "AccountReference": "TicketPurchase",
                "TransactionDesc": "Payment for event ticket"
            },
            {
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                }
            }
        );

        // Log the response data for debugging
        console.log('Payment initiation response:', response.data);

        return response.data;
    } catch (error) {
        // Log more detailed information about the error
        console.error('Error initiating payment:', {
            message: error.message,
            response: error.response ? error.response.data : 'No response data',
            stack: error.stack
        });
        throw new Error('Error initiating payment');
    }
};

module.exports = { initiatePayment };
