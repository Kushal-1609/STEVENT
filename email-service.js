const nodemailer = require('nodemailer');

// Create a transporter using Gmail
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'your-email@gmail.com', // Replace with your Gmail address
        pass: 'your-app-password'     // Replace with your Gmail app password
    }
});

// Function to send email
async function sendEmail(to, subject, body) {
    try {
        const mailOptions = {
            from: 'your-email@gmail.com', // Replace with your Gmail address
            to: to,
            subject: subject,
            text: body
        };

        const info = await transporter.sendMail(mailOptions);
        console.log('Email sent:', info.response);
        return true;
    } catch (error) {
        console.error('Error sending email:', error);
        throw error;
    }
}

module.exports = { sendEmail }; 