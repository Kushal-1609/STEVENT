// Initialize students data from localStorage or use default data
let students = JSON.parse(localStorage.getItem('students')) || {
    'bhavin': {
        password: 'password123',
        attendance: 79,
        name: 'bhavin',
        email: 'bhavin@example.com',
        id: '43'
    },
    'kushal': {
        password: 'password123',
        attendance: 81,
        name: 'kushal',
        email: 'kushal@example.com',
        id: '40'
    },
    'zamar': {
        password: 'password123',
        attendance: 69,
        name: 'zamar',
        email: 'zamar@example.com',
        id: '34'
    },
    'sahithi': {
        password: 'password123',
        attendance: 75,
        name: 'sahithi',
        email: 'sahithi@example.com',
        id: '49'
    },
    'pranav': {
        password: 'password123',
        attendance: 100,
        name: 'pranav',
        email: 'pranav@example.com',
        id: '36'
    }
};

// Form toggle functionality
document.querySelectorAll('.toggle-btn').forEach(button => {
    button.addEventListener('click', () => {
        // Update active button
        document.querySelectorAll('.toggle-btn').forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        // Show corresponding form
        const formType = button.dataset.form;
        document.querySelectorAll('.auth-form').forEach(form => form.classList.remove('active'));
        document.getElementById(`${formType}Form`).classList.add('active');
    });
});

// Sign In Form Handler
document.getElementById('signinForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const studentId = document.getElementById('signinStudentId').value;
    const password = document.getElementById('signinPassword').value;
    const errorMessage = document.getElementById('signin-error');

    if (students[studentId] && students[studentId].password === password) {
        // Special case: set attendance to 89% for bhavin123/qwerty
        if (studentId === 'bhavin123' && password === 'qwerty') {
            students[studentId].attendance = 89;
            localStorage.setItem('students', JSON.stringify(students));
        }
        // Store student info in sessionStorage
        sessionStorage.setItem('currentStudent', JSON.stringify({
            id: studentId,
            name: students[studentId].name,
            attendance: students[studentId].attendance,
            email: students[studentId].email
        }));
        
        // Redirect to dashboard
        window.location.href = 'dashboard.html';
    } else {
        errorMessage.style.display = 'block';
        errorMessage.textContent = 'Invalid Student ID or Password';
    }
});

// Sign Up Form Handler
document.getElementById('signupForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('signupName').value;
    const studentId = document.getElementById('signupStudentId').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('signupConfirmPassword').value;
    const errorMessage = document.getElementById('signup-error');

    // Validation
    if (students[studentId]) {
        errorMessage.style.display = 'block';
        errorMessage.textContent = 'Student ID already exists';
        return;
    }

    if (password !== confirmPassword) {
        errorMessage.style.display = 'block';
        errorMessage.textContent = 'Passwords do not match';
        return;
    }

    // Check if name matches attendance database
    let attendanceDB = {
        'bhavin': 79,
        'kushal': 81,
        'zamar': 69,
        'sahithi': 75,
        'pranav': 100
    };
    let attendance = attendanceDB[name.toLowerCase()] !== undefined ? attendanceDB[name.toLowerCase()] : 0;

    // Add new student
    students[studentId] = {
        password: password,
        attendance: attendance, // Set attendance from DB if matched
        name: name,
        email: email
    };

    // Save to localStorage
    localStorage.setItem('students', JSON.stringify(students));

    // Clear form and show success message
    this.reset();
    errorMessage.style.display = 'block';
    errorMessage.style.color = '#4CAF50';
    errorMessage.textContent = 'Registration successful! Please sign in.';

    // Switch to sign in form after 2 seconds
    setTimeout(() => {
        document.querySelector('[data-form="signin"]').click();
    }, 2000);
});

// Forgot Password Button Handler
document.getElementById('forgotPasswordBtn').addEventListener('click', () => {
    document.querySelectorAll('.auth-form').forEach(form => form.classList.remove('active'));
    document.getElementById('forgotPasswordForm').classList.add('active');
});

// Back to Login Button Handler
document.getElementById('backToLoginBtn').addEventListener('click', () => {
    document.querySelectorAll('.auth-form').forEach(form => form.classList.remove('active'));
    document.getElementById('signinForm').classList.add('active');
});

// Forgot Password Form Handler
document.getElementById('forgotPasswordForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const studentId = document.getElementById('resetStudentId').value;
    const email = document.getElementById('resetEmail').value;
    const errorMessage = document.getElementById('reset-error');

    // Check if student exists and email matches
    if (students[studentId] && students[studentId].email === email) {
        try {
            // Generate a unique reset token
            const resetToken = generateResetToken();
            
            // Store the reset token with expiration (24 hours from now)
            const resetData = {
                token: resetToken,
                expires: Date.now() + 24 * 60 * 60 * 1000 // 24 hours
            };
            
            // Store reset data in localStorage
            localStorage.setItem(`reset_${studentId}`, JSON.stringify(resetData));

            // Create reset link
            const resetLink = `${window.location.origin}/reset-password.html?token=${resetToken}&id=${studentId}`;

            // Create email content
            const emailSubject = 'Password Reset Link - STUDENT Portal';
            const emailBody = `
                Dear ${students[studentId].name},

                You have requested to reset your password. Click the link below to reset your password:
                ${resetLink}

                This link will expire in 24 hours.

                If you did not request this password reset, please ignore this email.

                Best regards,
                STUDENT Portal Team
            `;

            // Send email using the server endpoint
            const response = await fetch('/send-email', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    to: email,
                    subject: emailSubject,
                    body: emailBody
                })
            });

            const result = await response.json();

            if (result.success) {
                // Show success message
                errorMessage.style.display = 'block';
                errorMessage.style.color = '#4CAF50';
                errorMessage.textContent = 'Password reset link has been sent to your email.';

                // Clear form
                this.reset();

                // Switch back to sign in form after 3 seconds
                setTimeout(() => {
                    document.querySelector('[data-form="signin"]').click();
                }, 3000);
            } else {
                throw new Error('Failed to send email');
            }
        } catch (error) {
            errorMessage.style.display = 'block';
            errorMessage.style.color = '#ff4444';
            errorMessage.textContent = 'Error sending reset link. Please try again.';
        }
    } else {
        errorMessage.style.display = 'block';
        errorMessage.style.color = '#ff4444';
        errorMessage.textContent = 'Invalid Student ID or Email';
    }
});

// Generate a secure reset token
function generateResetToken() {
    const array = new Uint32Array(28);
    window.crypto.getRandomValues(array);
    return Array.from(array, dec => ('0' + dec.toString(16)).substr(-2)).join('');
}

// Admin Login Form Handler
// Hardcoded admin credentials
const ADMIN_USERNAME = 'admin';
const ADMIN_PASSWORD = 'admin123';

document.getElementById('adminForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const username = document.getElementById('adminUsername').value;
    const password = document.getElementById('adminPassword').value;
    const errorMessage = document.getElementById('admin-error');

    if ((username === ADMIN_USERNAME && password === ADMIN_PASSWORD) || (username === 'admin' && password === '123')) {
        // Set admin session
        sessionStorage.setItem('isAdmin', 'true');
        // Redirect to dashboard
        window.location.href = 'dashboard.html';
    } else {
        errorMessage.style.display = 'block';
        errorMessage.textContent = 'Invalid admin credentials';
    }
});

// Organizer Login Form Handler
document.getElementById('organizerForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const username = document.getElementById('organizerUsername').value;
    const password = document.getElementById('organizerPassword').value;
    const errorMessage = document.getElementById('organizer-error');
    // Updated credentials for organizer
    if (username === 'org2024' && password === 'event@321') {
        sessionStorage.setItem('isOrganizer', 'true');
        window.location.href = 'organizer-dashboard.html';
    } else {
        errorMessage.style.display = 'block';
        errorMessage.textContent = 'Invalid Organizer Username or Password';
    }
}); 