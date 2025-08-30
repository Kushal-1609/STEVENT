// Gmail API Configuration
const GMAIL_CONFIG = {
    // Replace these with your Gmail API credentials
    clientId: 'YOUR_CLIENT_ID',
    clientSecret: 'YOUR_CLIENT_SECRET',
    redirectUri: 'http://localhost:3000/oauth2callback',
    scopes: ['https://www.googleapis.com/auth/gmail.send']
};

module.exports = GMAIL_CONFIG; 