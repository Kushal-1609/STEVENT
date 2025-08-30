const express = require('express');
const cors = require('cors');
const path = require('path');
const { sendEmail } = require('./email-service');

const app = express();
const PORT = process.env.PORT || 3000;

// Enable CORS
app.use(cors());

// Parse JSON bodies
app.use(express.json());

// Serve static files
app.use(express.static(path.join(__dirname)));

// Serve index.html for the root route
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Email sending endpoint
app.post('/send-email', async (req, res) => {
    try {
        const { to, subject, body } = req.body;
        await sendEmail(to, subject, body);
        res.json({ success: true, message: 'Email sent successfully' });
    } catch (error) {
        console.error('Error sending email:', error);
        res.status(500).json({ success: false, message: 'Failed to send email' });
    }
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log(`You can access the website at:`);
    console.log(`1. Local: http://localhost:${PORT}`);
    console.log(`2. Network: http://${getLocalIP()}:${PORT}`);
});

// Function to get local IP address
function getLocalIP() {
    const { networkInterfaces } = require('os');
    const nets = networkInterfaces();
    const results = {};

    for (const name of Object.keys(nets)) {
        for (const net of nets[name]) {
            // Skip over non-IPv4 and internal (i.e. 127.0.0.1) addresses
            if (net.family === 'IPv4' && !net.internal) {
                if (!results[name]) {
                    results[name] = [];
                }
                results[name].push(net.address);
            }
        }
    }
    
    // Return the first available IP address
    for (const name of Object.keys(results)) {
        return results[name][0];
    }
    return 'localhost';
} 