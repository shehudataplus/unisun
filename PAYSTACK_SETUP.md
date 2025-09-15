# Paystack Payment Gateway Setup

This guide will help you configure Paystack as the payment gateway for your Unisun Solar e-commerce website.

## Prerequisites

1. A Paystack account (sign up at https://paystack.com)
2. Your Paystack API keys (available in your Paystack dashboard)

## Configuration Steps

### 1. Get Your Paystack Keys

1. Log in to your Paystack dashboard
2. Navigate to Settings > API Keys & Webhooks
3. Copy your **Public Key** (starts with `pk_test_` for test mode or `pk_live_` for live mode)

### 2. Update Configuration

Open the file `assets/js/paystack-config.js` and update the following:

```javascript
const PAYSTACK_CONFIG = {
    // Replace with your actual Paystack public key
    publicKey: 'pk_test_your_actual_key_here',
    
    // Set your preferred currency (NGN, USD, GHS, etc.)
    currency: 'NGN',
    
    // Set to false when going live
    testMode: true,
    
    // Update your business information
    businessInfo: {
        name: 'Your Business Name',
        email: 'your-business@email.com',
        phone: 'your-phone-number'
    }
};
```

### 3. Test the Integration

1. Open your website
2. Add items to cart
3. Proceed to checkout
4. Select "Pay with Paystack"
5. Use Paystack test cards for testing:
   - **Successful payment**: 4084084084084081
   - **Insufficient funds**: 4084084084084081 (amount > 300000)
   - **Invalid card**: 4084084084084082

### 4. Going Live

When ready for production:

1. Replace `publicKey` with your live public key (starts with `pk_live_`)
2. Set `testMode: false`
3. Update business information with actual details

## Payment Verification

**Important**: This integration includes client-side payment processing only. For production use, you should:

1. Set up a backend server
2. Implement payment verification using Paystack's API
3. Store order details in a database
4. Send confirmation emails

## Supported Features

- ✅ Card payments
- ✅ Bank transfers
- ✅ Mobile money (where available)
- ✅ Customer metadata collection
- ✅ Order reference generation
- ✅ Payment success/failure handling

## Troubleshooting

### Payment popup doesn't appear
- Check browser console for errors
- Ensure Paystack script is loaded
- Verify your public key is correct

### "Invalid key" error
- Double-check your public key
- Ensure you're using the correct key for test/live mode

### Currency issues
- Verify the currency code is supported by Paystack
- Check your Paystack account's allowed currencies

## Support

For Paystack-specific issues, visit:
- Documentation: https://paystack.com/docs
- Support: https://paystack.com/support

For website integration issues, check the browser console for error messages.