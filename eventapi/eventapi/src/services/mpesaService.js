const axios = require('axios');
const dotenv = require('dotenv');

// Load environment variables from .env file
dotenv.config();

class MpesaService {
    // Method to get the access token
    async getAccessToken() {
        try {
            const consumerKey = process.env.MPESA_CONSUMER_KEY;
            const consumerSecret = process.env.MPESA_CONSUMER_SECRET;

            const credentials = Buffer.from(`${consumerKey}:${consumerSecret}`).toString('base64');
            const url = `${process.env.MPESA_BASE_URL}/oauth/v1/generate?grant_type=client_credentials`;

            const response = await axios.get(url, {
                headers: {
                    Authorization: `Basic ${credentials}`,
                }
            });

            if (response.status === 200 && response.data.access_token) {
                return response.data.access_token;
            } else {
                throw new Error(`Failed to generate access token: ${response.data}`);
            }
        } catch (error) {
            console.error('Failed to get access token', error);
            throw new Error('Failed to generate access token');
        }
    }

    // Method to generate STK push password and timestamp
    generateStkPushPassword() {
        const shortcode = process.env.MPESA_SHORT_CODE;
        const shortcodePassword = process.env.MPESA_SHORTCODE_PASSWORD;
    
        // The password is base64 encoded, so we just use it directly
        const password = shortcodePassword;
    
        // Hardcoded timestamp in the format 'yyyyMMddHHmmss'
        const timestamp = '20240101123456'; // Example: January 1, 2024 at 12:34:56
    
        return {
            password: password,
            timestamp: timestamp,
        };
    }
    

    // Method to initiate STK push
    async initiateStkPush(amount, phone) {
        try {
            const accessToken = await this.getAccessToken();
            const passwordData = this.generateStkPushPassword();

            const response = await axios.post(
                `${process.env.MPESA_BASE_URL}/mpesa/stkpush/v1/processrequest`,
                {
                    BusinessShortCode: process.env.MPESA_SHORT_CODE,
                    Password:'MTc0Mzc5YmZiMjc5ZjlhYTliZGJjZjE1OGU5N2RkNzFhNDY3Y2QyZTBjODkzMDU5YjEwZjc4ZTZiNzJhZGExZWQyYzkxOTIwMTYwMjE2MTY1NjI3',
                    Timestamp: '20160216165627',
                    TransactionType: 'CustomerPayBillOnline',
                    Amount: amount,
                    PartyA: phone,
                    PartyB: process.env.MPESA_SHORT_CODE,
                    PhoneNumber: phone,
                    CallBackURL: process.env.MPESA_CALLBACK_URL,
                    AccountReference: 'Test',
                    TransactionDesc: 'Test',
                },
                {
                    headers: {
                        Authorization: `Bearer ${accessToken}`,
                    }
                }
            );

            const responseData = response.data;

            // Log the response
            if (Array.isArray(responseData)) {
                console.log('M-Pesa STK Push Response', responseData);
            } else {
                console.warn('M-Pesa STK Push response is not an array', responseData);
            }

            // Check if response contains CheckoutRequestID
            if (response.status === 200 && responseData.CheckoutRequestID) {
                return responseData;
            }

            console.error('Error processing M-Pesa payment', response.data);
            throw new Error(`Error processing M-Pesa payment: ${response.data}`);
        } catch (error) {
            console.error('Error initiating STK Push:', error);
            throw new Error('Error initiating M-Pesa payment');
        }
    }
}

module.exports = new MpesaService();
