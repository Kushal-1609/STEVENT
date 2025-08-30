# STUDENT Portal Website

A web application for students to manage their academic activities, including:
- Login/Signup system
- Password reset functionality
- Letter submission to department head
- Event participation and certificate upload
- Attendance tracking

## Setup Instructions

1. Make sure you have Node.js installed on your computer
   - Download from: https://nodejs.org/

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the server:
   ```bash
   npm start
   ```

4. Access the website:
   - Local: http://localhost:3000
   - Network: http://[your-local-ip]:3000

## Default Test Accounts

1. Student with 80% attendance:
   - Student ID: STU001
   - Password: password123

2. Student with 70% attendance:
   - Student ID: STU002
   - Password: password123

## Features

- Secure login and signup system
- Password reset via email
- Attendance-based letter submission
- Event participation tracking
- Certificate upload system
- Responsive design

## Note

This is a demonstration website using local storage. In a production environment, you would need:
- A proper database
- Secure server-side authentication
- Email service integration
- File storage system
- HTTPS implementation 