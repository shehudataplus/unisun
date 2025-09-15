// Paystack Configuration
// Replace these values with your actual Paystack credentials

const PAYSTACK_CONFIG = {
    // Your Paystack public key (get this from your Paystack dashboard)
    publicKey: 'pk_test_your_public_key_here',
    
    // Currency code (NGN for Nigerian Naira, USD for US Dollar, etc.)
    currency: 'NGN',
    
    // Test mode (set to false for production)
    testMode: true,
    
    // Company/Business information
    businessInfo: {
        name: 'Unisun Solar',
        email: 'orders@unisun-solar.com',
        phone: '+234-xxx-xxx-xxxx'
    }
};

// Export for use in other files
window.PAYSTACK_CONFIG = PAYSTACK_CONFIG;