// Initialize students data from localStorage or use default data
var students = JSON.parse(localStorage.getItem('students')) || {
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

// Save updated students data
localStorage.setItem('students', JSON.stringify(students));

// Function to redirect to Gmail
function redirectToGmail() {
    const currentStudent = JSON.parse(sessionStorage.getItem('currentStudent'));
    if (currentStudent.attendance < 75) {
        alert('You need at least 75% attendance to send a letter.');
        return;
    }
    // Get the most recent event from localStorage
    const events = JSON.parse(localStorage.getItem('events') || '[]');
    let event = events.length > 0 ? events[events.length - 1] : null;
    let eventName = event ? event.name : '________';
    let eventPlace = event ? (event.venue || '________') : '________';
    // Compose the email subject and body with actual values
    const subject = 'Permission for attending event';
    const body = `Respected Sir/Mam,\n\nI am ${currentStudent.name} bearing Roll number ${currentStudent.id} studying in Btech ${currentStudent.year || ''} in ${currentStudent.department || ''}.\n\nI would like to request your permission to participate in ${eventName} at ${eventPlace}. As my attendance percentage is above 75%, which is ${currentStudent.attendance}%, I hope you will allow me to attend ${eventName}. I believe that this event gives me a great opportunity to showcase my skills.\n\nSo, I kindly request you to grant permission.\n\nThanking you in anticipation.\n\nYours Sincerely,\n${currentStudent.name}`;
    // Store the mail in localStorage for admin review (as an array)
    let mails = JSON.parse(localStorage.getItem('studentMails') || '{}');
    if (mails[currentStudent.id] && !Array.isArray(mails[currentStudent.id])) {
        mails[currentStudent.id] = [mails[currentStudent.id]];
    } else if (!mails[currentStudent.id]) {
        mails[currentStudent.id] = [];
    }
    const newMail = {
        subject,
        body,
        status: 'pending',
        sentAt: new Date().toISOString(),
        studentId: currentStudent.id,
        studentName: currentStudent.name
    };
    mails[currentStudent.id].push(newMail);
    localStorage.setItem('studentMails', JSON.stringify(mails));
    // Open Gmail compose with prefilled subject and body
    window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`, '_blank');
}

// Function to open edit profile modal
function openEditProfile() {
    const currentStudent = JSON.parse(sessionStorage.getItem('currentStudent'));
    if (!currentStudent) return;

    // Pre-fill the form with current values
    document.getElementById('editName').value = currentStudent.name;
    document.getElementById('editDepartment').value = currentStudent.department || 'cs';
    document.getElementById('editSemester').value = currentStudent.semester || '6';
    document.getElementById('editEmail').value = currentStudent.email;
    document.getElementById('editPhone').value = currentStudent.phone || '';
    
    // Clear password fields
    document.getElementById('editPassword').value = '';
    document.getElementById('editConfirmPassword').value = '';

    // Open the modal
    openModal('editProfileModal');
}

// Function to update profile information
function updateProfileInfo(currentStudent) {
    // Update profile button
    const profileInitials = document.getElementById('profileInitials');
    const profileName = document.getElementById('profileName');
    const modalAvatar = document.getElementById('modalAvatar');
    const modalName = document.getElementById('modalName');
    const modalEmail = document.getElementById('modalEmail');
    const modalContactEmail = document.getElementById('modalContactEmail');
    const modalStudentId = document.getElementById('modalStudentId');
    const modalAttendance = document.getElementById('modalAttendance');
    const modalDepartment = document.getElementById('modalDepartment');
    const modalSemester = document.getElementById('modalSemester');
    const modalPhone = document.getElementById('modalPhone');

    // Get latest attendance from students DB
    var studentsDB = JSON.parse(localStorage.getItem('students')) || {};
    let studentData = studentsDB[currentStudent.id] || studentsDB[currentStudent.name?.toLowerCase()] || currentStudent;
    let attendance = studentData.attendance !== undefined ? studentData.attendance : currentStudent.attendance;

    // Get initials from name
    const initials = currentStudent.name
        .split(' ')
        .map(word => word[0])
        .join('')
        .toUpperCase();

    // Update all profile elements
    profileInitials.textContent = initials;
    modalAvatar.textContent = initials;
    profileName.textContent = currentStudent.name;
    modalName.textContent = currentStudent.name;
    modalEmail.textContent = currentStudent.email;
    modalContactEmail.textContent = currentStudent.email;
    modalStudentId.textContent = currentStudent.id;
    modalAttendance.textContent = `${attendance}%`;
    modalDepartment.textContent = 'CSE (AIML)';
    modalSemester.textContent = '2nd';
    modalPhone.textContent = currentStudent.phone || 'Not provided';
}

// Helper function to get department name
function getDepartmentName(code) {
    const departments = {
        'cs': 'Computer Science',
        'ece': 'Electronics & Communication',
        'mech': 'Mechanical Engineering',
        'civil': 'Civil Engineering',
        'eee': 'Electrical Engineering'
    };
    return departments[code] || code;
}

// Helper function to get ordinal suffix
function getOrdinalSuffix(num) {
    const j = num % 10;
    const k = num % 100;
    if (j == 1 && k != 11) return "st";
    if (j == 2 && k != 12) return "nd";
    if (j == 3 && k != 13) return "rd";
    return "th";
}

// Handle edit profile form submission
document.getElementById('editProfileForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const currentStudent = JSON.parse(sessionStorage.getItem('currentStudent'));
    if (!currentStudent) return;

    // Get form values
    const newName = document.getElementById('editName').value;
    const newDepartment = document.getElementById('editDepartment').value;
    const newSemester = document.getElementById('editSemester').value;
    const newEmail = document.getElementById('editEmail').value;
    const newPhone = document.getElementById('editPhone').value;
    const newPassword = document.getElementById('editPassword').value;
    const confirmPassword = document.getElementById('editConfirmPassword').value;

    // Validate password if changed
    if (newPassword) {
        if (newPassword !== confirmPassword) {
            alert('Passwords do not match!');
            return;
        }
        if (newPassword.length < 6) {
            alert('Password must be at least 6 characters long!');
            return;
        }
    }

    // Update student data
    const updatedStudent = {
        ...currentStudent,
        name: newName,
        department: newDepartment,
        semester: newSemester,
        email: newEmail,
        phone: newPhone
    };

    // Update password if changed
    if (newPassword) {
        updatedStudent.password = newPassword;
    }

    // Update session storage
    sessionStorage.setItem('currentStudent', JSON.stringify(updatedStudent));

    // Update students in localStorage
    var students = JSON.parse(localStorage.getItem('students') || '{}');
    students[currentStudent.id] = {
        ...students[currentStudent.id],
        name: newName,
        department: newDepartment,
        semester: newSemester,
        email: newEmail,
        phone: newPhone
    };
    if (newPassword) {
        students[currentStudent.id].password = newPassword;
    }
    localStorage.setItem('students', JSON.stringify(students));

    // Update profile display
    updateProfileInfo(updatedStudent);

    // Close modal and show success message
    closeModal('editProfileModal');
    alert('Profile updated successfully!');
});

// Check if user is logged in
window.onload = function() {
    // Check if admin
    const isAdmin = sessionStorage.getItem('isAdmin') === 'true';
    if (isAdmin) {
        document.getElementById('adminSection').style.display = 'block';
        document.querySelector('.dashboard').style.display = 'none';
        renderAdminSection();
        return;
    }
    const currentStudent = JSON.parse(sessionStorage.getItem('currentStudent'));
    if (!currentStudent) {
        window.location.href = 'index.html';
        return;
    }

    // If the current student is 190318, ensure their attendance is 80
    if (currentStudent.id === '190318') {
        currentStudent.attendance = 80;
        sessionStorage.setItem('currentStudent', JSON.stringify(currentStudent));
    }

    // Update profile information
    updateProfileInfo(currentStudent);

    // Update attendance status
    const attendanceStatus = document.getElementById('attendanceStatus');
    const letterButton = document.getElementById('letterButton');
    const eventCard = document.getElementById('eventCard');
    
    if (currentStudent.attendance >= 75) {
        attendanceStatus.textContent = `Attendance: ${currentStudent.attendance}%`;
        attendanceStatus.className = 'attendance-status attendance-good';
        letterButton.disabled = false;
        eventCard.style.display = 'block'; // Show event participation option
    } else {
        attendanceStatus.textContent = `Attendance: ${currentStudent.attendance}% (Below 75%)`;
        attendanceStatus.className = 'attendance-status attendance-warning';
        letterButton.disabled = true;
        eventCard.style.display = 'none'; // Hide event participation option
    }

    // Handle event form submission
    document.getElementById('eventForm').addEventListener('submit', function(e) {
        e.preventDefault();

        const eventName = document.getElementById('eventName').value;
        const participationDate = document.getElementById('participationDate').value;
        const participationCert = document.getElementById('participationCert').files[0];
        const achievementCert = document.getElementById('achievementCert').files[0];

        if (!participationCert) {
            alert('Please upload a participation certificate.');
            return;
        }

        // In a real application, these files would be uploaded to a server
        alert('Event details submitted successfully!');
        this.reset();
        closeModal('eventModal');
    });

    renderOrganizerEventLinks();

    var students = JSON.parse(localStorage.getItem('students')) || {};
    let s = students[currentStudent.id];
    if (!s || !s.eventApproved) {
        document.getElementById('eventCard').style.display = 'none';
        // Optionally, hide upload certificate card as well
        document.querySelectorAll('.option-card').forEach(card => {
            if (card.textContent.includes('Upload Certificate')) card.style.display = 'none';
        });
    } else {
        document.getElementById('eventCard').style.display = 'block';
        document.querySelectorAll('.option-card').forEach(card => {
            if (card.textContent.includes('Upload Certificate')) card.style.display = '';
        });
    }
};

// Logout function
function logout() {
    if (confirm('Are you sure you want to log out?')) {
        sessionStorage.removeItem('currentStudent');
        sessionStorage.removeItem('isAdmin');
        sessionStorage.removeItem('isOrganizer');
        window.location.href = 'index.html';
    }
}

// Function to open modal
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
    
    // Initialize history if available
    if (modalId === 'letterModal') {
        updateLetterHistory();
    } else if (modalId === 'eventModal') {
        updateEventHistory();
        renderOrganizerEventLinksModal();
    }
}

// Function to close modal
function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.style.display = 'none';
    document.body.style.overflow = 'auto'; // Restore background scrolling
}

// Function to toggle team details
function toggleTeamDetails() {
    const teamDetails = document.getElementById('teamDetails');
    const participationType = document.getElementById('participationType');
    teamDetails.style.display = participationType.value === 'team' ? 'block' : 'none';
}

// Function to format text in the letter editor
function formatText(type) {
    const textarea = document.getElementById('message');
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const text = textarea.value;
    let formattedText = '';

    switch(type) {
        case 'bold':
            formattedText = text.substring(0, start) + '**' + text.substring(start, end) + '**' + text.substring(end);
            break;
        case 'italic':
            formattedText = text.substring(0, start) + '_' + text.substring(start, end) + '_' + text.substring(end);
            break;
        case 'underline':
            formattedText = text.substring(0, start) + '__' + text.substring(start, end) + '__' + text.substring(end);
            break;
        case 'list':
            const lines = text.substring(start, end).split('\n');
            formattedText = text.substring(0, start) + lines.map(line => '- ' + line).join('\n') + text.substring(end);
            break;
    }

    textarea.value = formattedText;
    textarea.focus();
    textarea.setSelectionRange(start + 2, end + 2);
}

// Function to update event types based on category
function updateEventTypes() {
    const category = document.getElementById('eventCategory').value;
    const eventTypeSelect = document.getElementById('eventType');
    eventTypeSelect.innerHTML = '<option value="">Select Type</option>';

    const eventTypes = {
        technical: ['Hackathon', 'Workshop', 'Seminar', 'Project Showcase', 'Technical Quiz'],
        cultural: ['Dance', 'Music', 'Drama', 'Art Exhibition', 'Literary Event'],
        sports: ['Cricket', 'Football', 'Basketball', 'Athletics', 'Indoor Games'],
        academic: ['Conference', 'Research Presentation', 'Debate', 'Quiz', 'Essay Competition'],
        other: ['Other']
    };

    if (category && eventTypes[category]) {
        eventTypes[category].forEach(type => {
            const option = document.createElement('option');
            option.value = type.toLowerCase();
            option.textContent = type;
            eventTypeSelect.appendChild(option);
        });
    }
}

// Function to handle letter submission
document.getElementById('letterForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const letterData = {
        department: document.getElementById('department').value,
        subject: document.getElementById('subject').value,
        type: document.getElementById('letterType').value,
        message: document.getElementById('message').value,
        attachments: Array.from(document.getElementById('attachments').files).map(file => file.name),
        date: new Date().toISOString()
    };

    // Store letter in history
    const letters = JSON.parse(localStorage.getItem('letters') || '[]');
    letters.push(letterData);
    localStorage.setItem('letters', JSON.stringify(letters));

    // Update letter history display
    updateLetterHistory();

    // In a real application, this would send the letter to the server
    alert('Letter submitted successfully!');
    this.reset();
    closeModal('letterModal');
});

// Function to handle event submission
document.getElementById('eventForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const eventData = {
        category: document.getElementById('eventCategory').value,
        type: document.getElementById('eventType').value,
        name: document.getElementById('eventName').value,
        participationType: document.getElementById('participationType').value,
        teamName: document.getElementById('teamName').value,
        teamMembers: document.getElementById('teamMembers').value,
        date: document.getElementById('participationDate').value,
        description: document.getElementById('eventDescription').value,
        achievements: document.getElementById('achievements').value,
        participationCert: document.getElementById('participationCert').files[0]?.name,
        achievementCert: document.getElementById('achievementCert').files[0]?.name,
        submissionDate: new Date().toISOString()
    };

    // Store event in history
    const events = JSON.parse(localStorage.getItem('events') || '[]');
    events.push(eventData);
    localStorage.setItem('events', JSON.stringify(events));

    // Update event history display
    updateEventHistory();

    // In a real application, these files would be uploaded to a server
    alert('Event details submitted successfully!');
    this.reset();
    closeModal('eventModal');
});

// Function to update letter history display
function updateLetterHistory() {
    const letterHistory = document.getElementById('letterHistory');
    const letters = JSON.parse(localStorage.getItem('letters') || '[]');
    
    letterHistory.innerHTML = letters.map(letter => `
        <div class="history-item">
            <h5>${letter.subject}</h5>
            <p>Department: ${letter.department}</p>
            <p>Type: ${letter.type}</p>
            <p>Date: ${new Date(letter.date).toLocaleDateString()}</p>
            ${letter.attachments.length > 0 ? `<p>Attachments: ${letter.attachments.join(', ')}</p>` : ''}
        </div>
    `).join('');
}

// Function to update event history display
function updateEventHistory() {
    const eventHistory = document.getElementById('eventHistory');
    const events = JSON.parse(localStorage.getItem('events') || '[]');
    const currentStudent = JSON.parse(sessionStorage.getItem('currentStudent'));
    if (!currentStudent) {
        eventHistory.innerHTML = '<p>Please log in to view your events.</p>';
        return;
    }
    // Show both self-submitted and admin-approved events for this student
    const myEvents = events.filter(event => event.studentId === currentStudent.id || event.studentId === currentStudent.name || event.studentId === currentStudent.email);
    if (myEvents.length === 0) {
        eventHistory.innerHTML = '<p>No events found for your account.</p>';
        return;
    }
    eventHistory.innerHTML = myEvents.map(event => `
        <div class="history-item">
            <h5>${event.name}</h5>
            ${event.category ? `<p>Category: ${event.category}</p>` : ''}
            ${event.type ? `<p>Type: ${event.type}</p>` : ''}
            ${event.date ? `<p>Date: ${event.date}</p>` : ''}
            ${event.achievements ? `<p>Achievements: ${event.achievements}</p>` : ''}
            ${event.participationType === 'team' ? `<p>Team: ${event.teamName}</p>` : ''}
            ${event.approved ? `<p style='color:green;'>Approved by Admin on ${event.approvedAt ? new Date(event.approvedAt).toLocaleString() : ''}</p>` : ''}
        </div>
    `).join('');
}

// Close modal when clicking outside
window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        closeModal(event.target.id);
    }
}

// Sample upcoming events data
var upcomingEvents = [
    {
        id: 1,
        name: "Annual Technical Symposium",
        category: "technical",
        date: "2024-04-15",
        description: "Showcase your technical projects and research work",
        venue: "Main Auditorium",
        registrationDeadline: "2024-04-10"
    },
    {
        id: 2,
        name: "Cultural Fest 2024",
        category: "cultural",
        date: "2024-05-20",
        description: "Annual cultural festival with dance, music, and drama competitions",
        venue: "Open Air Theatre",
        registrationDeadline: "2024-05-15"
    },
    {
        id: 3,
        name: "Inter-Department Sports Meet",
        category: "sports",
        date: "2024-04-25",
        description: "Annual sports competition between departments",
        venue: "Sports Complex",
        registrationDeadline: "2024-04-20"
    },
    {
        id: 4,
        name: "Research Paper Presentation",
        category: "academic",
        date: "2024-05-05",
        description: "Present your research work to faculty and peers",
        venue: "Conference Hall",
        registrationDeadline: "2024-05-01"
    }
];

// Function to filter events
function filterEvents() {
    const category = document.getElementById('eventFilter').value;
    const search = document.getElementById('eventSearch').value.toLowerCase();
    const eventsList = document.getElementById('upcomingEventsList');
    
    const filteredEvents = upcomingEvents.filter(event => {
        const matchesCategory = category === 'all' || event.category === category;
        const matchesSearch = event.name.toLowerCase().includes(search) || 
                            event.description.toLowerCase().includes(search);
        return matchesCategory && matchesSearch;
    });

    eventsList.innerHTML = filteredEvents.map(event => `
        <div class="event-card">
            <h4>${event.name}</h4>
            <p>${event.description}</p>
            <p class="event-date">Date: ${new Date(event.date).toLocaleDateString()}</p>
            <p>Venue: ${event.venue}</p>
            <p>Registration Deadline: ${new Date(event.registrationDeadline).toLocaleDateString()}</p>
            <span class="event-category">${event.category}</span>
            <button onclick="registerForEvent(${event.id})" class="submit-btn" style="margin-top: 10px;">Register</button>
        </div>
    `).join('');
}

// Function to register for an event
function registerForEvent(eventId) {
    const event = upcomingEvents.find(e => e.id === eventId);
    if (event) {
        openModal('eventModal');
        // Pre-fill the event form with the selected event details
        document.getElementById('eventName').value = event.name;
        document.getElementById('eventCategory').value = event.category;
        updateEventTypes(); // Update event types based on category
        document.getElementById('eventType').value = event.category;
    }
}

// Function to filter certificates
function filterCertificates() {
    const type = document.getElementById('certificateFilter').value;
    const currentStudent = JSON.parse(sessionStorage.getItem('currentStudent'));
    if (!currentStudent) return;
    var students = JSON.parse(localStorage.getItem('students')) || {};
    let s = students[currentStudent.id];
    if (!s) return;
    let certs = [];
    if (type === 'all' || type === 'participation') {
        if (s.participationCertificates) {
            certs = certs.concat(s.participationCertificates.map(c => ({...c, type: 'Participation'})));
        }
    }
    if (type === 'all' || type === 'achievement') {
        if (s.achievementCertificates) {
            certs = certs.concat(s.achievementCertificates.map(c => ({...c, type: 'Achievement'})));
        }
    }
    const certificatesList = document.getElementById('certificatesList');
    if (!certificatesList) return;
    if (certs.length === 0) {
        certificatesList.innerHTML = '<p>No certificates uploaded yet.</p>';
        return;
    }
    certificatesList.innerHTML = certs.map((cert, idx) => `
        <div class="certificate-card">
            <h4>${cert.name}</h4>
            <span class="certificate-type">${cert.type}</span>
            <p class="certificate-date">Uploaded: ${new Date(cert.uploadedAt).toLocaleString()}</p>
            ${cert.data && cert.data.startsWith('data:image') ? `<img src="${cert.data}" alt="${cert.name}" style="max-width:100%;max-height:200px;display:block;margin-bottom:10px;" />` : ''}
            <button onclick="downloadStudentCertificate('${cert.name}','${cert.type}')">Download</button>
            <button onclick="editStudentCertificate('${cert.name}','${cert.type}')">Edit</button>
            <button onclick="deleteStudentCertificate('${cert.name}','${cert.type}')">Delete</button>
        </div>
    `).join('');
}

// Download function for student certificates
window.downloadStudentCertificate = function(name, type) {
    const currentStudent = JSON.parse(sessionStorage.getItem('currentStudent'));
    if (!currentStudent) return;
    var students = JSON.parse(localStorage.getItem('students')) || {};
    let s = students[currentStudent.id];
    let cert = null;
    if (type === 'Participation' && s.participationCertificates) {
        cert = s.participationCertificates.find(c => c.name === name);
    } else if (type === 'Achievement' && s.achievementCertificates) {
        cert = s.achievementCertificates.find(c => c.name === name);
    }
    if (!cert) return;
    const a = document.createElement('a');
    a.href = cert.data;
    a.download = cert.name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
};

// Initialize event displays when modals are opened
document.getElementById('upcomingEventsModal').addEventListener('show', filterEvents);
document.getElementById('certificatesModal').addEventListener('show', filterCertificates);

function renderAdminSection() {
    var students = JSON.parse(localStorage.getItem('students')) || {};
    var mails = JSON.parse(localStorage.getItem('studentMails') || '{}');
    // Add logout button at the top
    let html = `<div style="display:flex;justify-content:flex-end;margin-bottom:20px;"><button class="logout-btn" onclick="logout()">Logout</button></div>`;
    html += `<h2>Admin Panel: All Student Details</h2>
        <input type="text" id="adminSearchBar" placeholder="Search by name, ID, or email..." style="width:100%;padding:10px;margin:15px 0 20px 0;border:1px solid #ccc;border-radius:5px;">
        <table style="width:100%;border-collapse:collapse;margin-top:0;">
        <thead><tr style="background:#667eea;color:#fff;"><th style='padding:10px;border:1px solid #ddd;'>Student ID</th><th style='padding:10px;border:1px solid #ddd;'>Name</th><th style='padding:10px;border:1px solid #ddd;'>Email</th><th style='padding:10px;border:1px solid #ddd;'>Attendance</th><th style='padding:10px;border:1px solid #ddd;'>Certificates</th><th style='padding:10px;border:1px solid #ddd;'>Approval</th><th style='padding:10px;border:1px solid #ddd;'>Actions</th></tr></thead><tbody id="adminTableBody">`;
    for (const [id, s] of Object.entries(students)) {
        let mailArr = mails[id];
        let hasMail = false;
        if (Array.isArray(mailArr)) {
            hasMail = mailArr.length > 0;
        } else if (mailArr) {
            hasMail = true;
        }
        html += `<tr><td style='padding:10px;border:1px solid #ddd;'>${s.id || id}</td><td style='padding:10px;border:1px solid #ddd;'>${s.name}</td><td style='padding:10px;border:1px solid #ddd;'>${s.email}</td><td style='padding:10px;border:1px solid #ddd;'>${s.attendance}%</td><td style='padding:10px;border:1px solid #ddd;'><button onclick=\"viewStudentCertificates('${id}')\">View Certificates</button></td><td style='padding:10px;border:1px solid #ddd;'><div style='display:flex;align-items:center;gap:12px;'>${s.eventApproved ? '<span style=\'color:green\'>Approved</span>' : '<span style=\'color:red\'>Not Approved</span>'}<button onclick=\"toggleEventApproval('${id}')\">${s.eventApproved ? 'Revoke' : 'Approve'}</button></div></td><td style='padding:10px;border:1px solid #ddd;'><button onclick=\"openAdminEditModal('${id}')\" style='margin-right:8px;'>Edit</button><button onclick=\"deleteStudent('${id}')\" style='background:#ff4444;'>Delete</button></td></tr>`;
    }
    html += '</tbody></table>';
    document.getElementById('adminSection').innerHTML = html;

    // Add search functionality
    document.getElementById('adminSearchBar').addEventListener('input', function() {
        const query = this.value.trim().toLowerCase();
        let filtered = Object.entries(students).filter(([id, s]) =>
            id.toLowerCase().includes(query) ||
            (s.name && s.name.toLowerCase().includes(query)) ||
            (s.email && s.email.toLowerCase().includes(query))
        );
        let tbody = '';
        for (const [id, s] of filtered) {
            let mailArr = mails[id];
            let hasMail = false;
            if (Array.isArray(mailArr)) {
                hasMail = mailArr.length > 0;
            } else if (mailArr) {
                hasMail = true;
            }
            tbody += `<tr><td style='padding:10px;border:1px solid #ddd;'>${id}</td><td style='padding:10px;border:1px solid #ddd;'>${s.name}</td><td style='padding:10px;border:1px solid #ddd;'>${s.email}</td><td style='padding:10px;border:1px solid #ddd;'>${s.attendance}%</td><td style='padding:10px;border:1px solid #ddd;'><button onclick=\"viewStudentCertificates('${id}')\">View Certificates</button></td><td style='padding:10px;border:1px solid #ddd;'><div style='display:flex;align-items:center;gap:12px;'>${s.eventApproved ? '<span style=\'color:green\'>Approved</span>' : '<span style=\'color:red\'>Not Approved</span>'}<button onclick=\"toggleEventApproval('${id}')\">${s.eventApproved ? 'Revoke' : 'Approve'}</button></div></td><td style='padding:10px;border:1px solid #ddd;'><button onclick=\"openAdminEditModal('${id}')\" style='margin-right:8px;'>Edit</button><button onclick=\"deleteStudent('${id}')\" style='background:#ff4444;'>Delete</button></td></tr>`;
        }
        document.getElementById('adminTableBody').innerHTML = tbody;
    });
}

// Open edit modal and fill with student data
window.openAdminEditModal = function(studentId) {
    var students = JSON.parse(localStorage.getItem('students')) || {};
    const s = students[studentId];
    if (!s) return;
    document.getElementById('editStudentId').value = s.id || studentId;
    document.getElementById('editStudentName').value = s.name;
    document.getElementById('editStudentEmail').value = s.email;
    document.getElementById('editStudentAttendance').value = s.attendance;
    document.getElementById('adminEditModal').style.display = 'flex';
    document.getElementById('adminEditForm').setAttribute('data-student-id', studentId);
};

window.closeAdminEditModal = function() {
    document.getElementById('adminEditModal').style.display = 'none';
};

// Save changes from admin edit modal
const adminEditForm = document.getElementById('adminEditForm');
adminEditForm.addEventListener('submit', function(e) {
    e.preventDefault();
    var students = JSON.parse(localStorage.getItem('students')) || {};
    const oldId = adminEditForm.getAttribute('data-student-id');
    const newId = document.getElementById('editStudentId').value;
    const name = document.getElementById('editStudentName').value;
    const email = document.getElementById('editStudentEmail').value;
    const attendance = parseInt(document.getElementById('editStudentAttendance').value, 10);

    // If ID changed, move the student object
    if (oldId !== newId) {
        students[newId] = { ...students[oldId], id: newId, name, email, attendance };
        delete students[oldId];
    } else {
        students[newId] = { ...students[newId], id: newId, name, email, attendance };
    }
    localStorage.setItem('students', JSON.stringify(students));
    renderAdminSection();
    closeAdminEditModal();
});

// Delete student
window.deleteStudent = function(studentId) {
    if (!confirm('Are you sure you want to delete this student?')) return;
    var students = JSON.parse(localStorage.getItem('students')) || {};
    delete students[studentId];
    localStorage.setItem('students', JSON.stringify(students));
    renderAdminSection();
};

// Handle Participation Certificate Upload
const participationUploadForm = document.getElementById('participationUploadForm');
if (participationUploadForm) {
    participationUploadForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const fileInput = document.getElementById('participationCertificate');
        const file = fileInput.files[0];
        if (!file) return;
        const currentStudent = JSON.parse(sessionStorage.getItem('currentStudent'));
        if (!currentStudent) return;
        var students = JSON.parse(localStorage.getItem('students')) || {};
        if (!students[currentStudent.id]) return;
        const reader = new FileReader();
        reader.onload = function(event) {
            if (!students[currentStudent.id].participationCertificates) students[currentStudent.id].participationCertificates = [];
            students[currentStudent.id].participationCertificates.push({
                name: file.name,
                data: event.target.result,
                uploadedAt: new Date().toISOString()
            });
            localStorage.setItem('students', JSON.stringify(students));
            closeModal('uploadParticipationModal');
            alert('Participation certificate uploaded successfully!');
            fileInput.value = '';
        };
        reader.readAsDataURL(file);
    });
}

// Handle Achievement Certificate Upload
const achievementUploadForm = document.getElementById('achievementUploadForm');
if (achievementUploadForm) {
    achievementUploadForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const fileInput = document.getElementById('achievementCertificate');
        const file = fileInput.files[0];
        if (!file) return;
        const currentStudent = JSON.parse(sessionStorage.getItem('currentStudent'));
        if (!currentStudent) return;
        var students = JSON.parse(localStorage.getItem('students')) || {};
        if (!students[currentStudent.id]) return;
        const reader = new FileReader();
        reader.onload = function(event) {
            if (!students[currentStudent.id].achievementCertificates) students[currentStudent.id].achievementCertificates = [];
            students[currentStudent.id].achievementCertificates.push({
                name: file.name,
                data: event.target.result,
                uploadedAt: new Date().toISOString()
            });
            localStorage.setItem('students', JSON.stringify(students));
            closeModal('uploadAchievementModal');
            alert('Achievement certificate uploaded successfully!');
            fileInput.value = '';
        };
        reader.readAsDataURL(file);
    });
}

// Update viewStudentCertificates to show image if available
window.viewStudentCertificates = function(studentId) {
    var students = JSON.parse(localStorage.getItem('students')) || {};
    const s = students[studentId];
    if (!s) return;
    let certHtml = '';
    // Participation Certificates
    if (s.participationCertificates && s.participationCertificates.length > 0) {
        certHtml += `<h4>Participation Certificates</h4>`;
        s.participationCertificates.forEach(cert => {
            certHtml += `<div class="certificate-card" style="margin-bottom:20px;">`;
            certHtml += `<strong>${cert.name}</strong><br/>`;
            certHtml += `<span class="certificate-date">Uploaded: ${new Date(cert.uploadedAt).toLocaleDateString()}</span><br/>`;
            if (cert.data && cert.data.startsWith('data:image')) {
                certHtml += `<img src="${cert.data}" alt="${cert.name}" style="max-width:100%;max-height:200px;display:block;margin-bottom:10px;" />`;
            }
            certHtml += `<button style='margin-bottom:10px;' onclick="downloadAdminStudentCertificate('${studentId}','Participation','${cert.name}')">Download</button>`;
            certHtml += `</div>`;
        });
    } else {
        certHtml += `<p><strong>Participation Certificates:</strong> None uploaded</p>`;
    }
    // Achievement Certificates
    if (s.achievementCertificates && s.achievementCertificates.length > 0) {
        certHtml += `<h4>Achievement Certificates</h4>`;
        s.achievementCertificates.forEach(cert => {
            certHtml += `<div class="certificate-card" style="margin-bottom:20px;">`;
            certHtml += `<strong>${cert.name}</strong><br/>`;
            certHtml += `<span class="certificate-date">Uploaded: ${new Date(cert.uploadedAt).toLocaleDateString()}</span><br/>`;
            if (cert.data && cert.data.startsWith('data:image')) {
                certHtml += `<img src="${cert.data}" alt="${cert.name}" style="max-width:100%;max-height:200px;display:block;margin-bottom:10px;" />`;
            }
            certHtml += `<button style='margin-bottom:10px;' onclick="downloadAdminStudentCertificate('${studentId}','Achievement','${cert.name}')">Download</button>`;
            certHtml += `</div>`;
        });
    } else {
        certHtml += `<p><strong>Achievement Certificates:</strong> None uploaded</p>`;
    }
    document.getElementById('adminCertificatesContent').innerHTML = certHtml;
    document.getElementById('adminCertificatesModal').style.display = 'flex';
};

// Download function for admin to download student certificates
window.downloadAdminStudentCertificate = function(studentId, type, certName) {
    var students = JSON.parse(localStorage.getItem('students')) || {};
    const s = students[studentId];
    let cert = null;
    if (type === 'Participation' && s.participationCertificates) {
        cert = s.participationCertificates.find(c => c.name === certName);
    } else if (type === 'Achievement' && s.achievementCertificates) {
        cert = s.achievementCertificates.find(c => c.name === certName);
    }
    if (!cert) return;
    const a = document.createElement('a');
    a.href = cert.data;
    a.download = cert.name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
};

window.showUploadedCertificate = function(fileName) {
    alert('Uploaded file: ' + fileName);
};

window.closeAdminCertificatesModal = function() {
    document.getElementById('adminCertificatesModal').style.display = 'none';
};

// Add this function to render organizer event links in the student dashboard
function renderOrganizerEventLinks() {
    const links = JSON.parse(localStorage.getItem('eventLinks') || '[]');
    const eventCard = document.getElementById('eventCard');
    if (!eventCard) return;
    let container = document.getElementById('organizerEventLinks');
    if (!container) {
        container = document.createElement('div');
        container.id = 'organizerEventLinks';
        eventCard.appendChild(container);
    }
    if (links.length === 0) {
        container.innerHTML = '';
        return;
    }
    container.innerHTML = '<h4 style="margin-top:20px;">🔗 Event Registration Links</h4>' +
        links.map(link => `<div style='margin-bottom:10px;'><strong>${link.title}</strong>: <a href="${link.url}" target="_blank">Register</a></div>`).join('');
}

// Render organizer event links in the event modal
function renderOrganizerEventLinksModal() {
    const links = JSON.parse(localStorage.getItem('eventLinks') || '[]');
    const container = document.getElementById('organizerEventLinksModal');
    if (!container) return;
    if (links.length === 0) {
        container.innerHTML = '';
        return;
    }
    container.innerHTML = '<h4>🔗 Event Registration Links</h4>' +
        links.map(link => `<div style='margin-bottom:10px;'><strong>${link.title}</strong>: <a href="${link.url}" target="_blank">Register</a></div>`).join('');
}

// Add toggleEventApproval function
window.toggleEventApproval = function(studentId) {
    var students = JSON.parse(localStorage.getItem('students')) || {};
    if (!students[studentId]) return;
    students[studentId].eventApproved = !students[studentId].eventApproved;
    localStorage.setItem('students', JSON.stringify(students));
    renderAdminSection();
};

// Delete certificate function
window.deleteStudentCertificate = function(name, type) {
    const currentStudent = JSON.parse(sessionStorage.getItem('currentStudent'));
    if (!currentStudent) return;
    var students = JSON.parse(localStorage.getItem('students')) || {};
    let s = students[currentStudent.id];
    if (type === 'Participation' && s.participationCertificates) {
        s.participationCertificates = s.participationCertificates.filter(c => c.name !== name);
    } else if (type === 'Achievement' && s.achievementCertificates) {
        s.achievementCertificates = s.achievementCertificates.filter(c => c.name !== name);
    }
    students[currentStudent.id] = s;
    localStorage.setItem('students', JSON.stringify(students));
    filterCertificates();
};

// Edit certificate function (open modal)
window.editStudentCertificate = function(name, type) {
    const currentStudent = JSON.parse(sessionStorage.getItem('currentStudent'));
    if (!currentStudent) return;
    var students = JSON.parse(localStorage.getItem('students')) || {};
    let s = students[currentStudent.id];
    let cert = null;
    if (type === 'Participation' && s.participationCertificates) {
        cert = s.participationCertificates.find(c => c.name === name);
    } else if (type === 'Achievement' && s.achievementCertificates) {
        cert = s.achievementCertificates.find(c => c.name === name);
    }
    if (!cert) return;
    // Fill modal fields
    document.getElementById('editCertName').value = cert.name;
    document.getElementById('editCertType').value = type;
    document.getElementById('editCertOldName').value = cert.name;
    document.getElementById('editCertOldType').value = type;
    document.getElementById('editCertificateModal').style.display = 'flex';
};

// Save changes from edit modal
const editCertificateForm = document.getElementById('editCertificateForm');
if (editCertificateForm) {
    editCertificateForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const currentStudent = JSON.parse(sessionStorage.getItem('currentStudent'));
        if (!currentStudent) return;
        var students = JSON.parse(localStorage.getItem('students')) || {};
        let s = students[currentStudent.id];
        const oldName = document.getElementById('editCertOldName').value;
        const oldType = document.getElementById('editCertOldType').value;
        const newName = document.getElementById('editCertName').value;
        const newFile = document.getElementById('editCertFile').files[0];
        let certArr = (oldType === 'Participation') ? s.participationCertificates : s.achievementCertificates;
        let cert = certArr.find(c => c.name === oldName);
        if (!cert) return;
        cert.name = newName;
        if (newFile) {
            const reader = new FileReader();
            reader.onload = function(event) {
                cert.data = event.target.result;
                cert.uploadedAt = new Date().toISOString();
                localStorage.setItem('students', JSON.stringify(students));
                document.getElementById('editCertificateModal').style.display = 'none';
                filterCertificates();
            };
            reader.readAsDataURL(newFile);
        } else {
            localStorage.setItem('students', JSON.stringify(students));
            document.getElementById('editCertificateModal').style.display = 'none';
            filterCertificates();
        }
    });
}

// Close edit modal
window.closeEditCertificateModal = function() {
    document.getElementById('editCertificateModal').style.display = 'none';
};

// Modal for showing mail content
if (!document.getElementById('studentMailModal')) {
    const modal = document.createElement('div');
    modal.id = 'studentMailModal';
    modal.style.display = 'none';
    modal.style.position = 'fixed';
    modal.style.top = '0';
    modal.style.left = '0';
    modal.style.width = '100vw';
    modal.style.height = '100vh';
    modal.style.background = 'rgba(0,0,0,0.3)';
    modal.style.zIndex = '9999';
    modal.innerHTML = `<div id='studentMailModalContent' style='background:#fff;max-width:500px;margin:60px auto;padding:30px;border-radius:10px;position:relative;box-shadow:0 2px 16px rgba(0,0,0,0.2);'><span id='closeStudentMailModal' style='position:absolute;top:10px;right:20px;font-size:28px;cursor:pointer;'>&times;</span><div id='studentMailModalBody'></div></div>`;
    document.body.appendChild(modal);
    document.getElementById('closeStudentMailModal').onclick = function() {
        modal.style.display = 'none';
    };
}

window.showStudentMail = function(studentId) {
    var mails = JSON.parse(localStorage.getItem('studentMails') || '{}');
    let mailArr = mails[studentId];
    if (mailArr && !Array.isArray(mailArr)) {
        mailArr = [mailArr];
    }
    let mail = null;
    if (Array.isArray(mailArr) && mailArr.length > 0) {
        mail = mailArr.slice().sort((a, b) => new Date(b.sentAt) - new Date(a.sentAt))[0];
    }
    if (!mail) {
        alert('No mail found for this student.');
        return;
    }
    const modal = document.getElementById('studentMailModal');
    const body = document.getElementById('studentMailModalBody');
    body.style.maxHeight = '';
    body.style.overflowY = '';
    body.innerHTML = `<h3>${mail.subject}</h3><pre style='white-space:pre-wrap;'>${mail.body}</pre><div style='margin-top:10px;font-size:12px;'>Sent: ${new Date(mail.sentAt).toLocaleString()}</div><div style='margin-top:10px;font-size:12px;'>Status: <b>${mail.status}</b></div>`;
    modal.style.display = 'block';
};

window.approveStudentMail = function(studentId) {
    var mails = JSON.parse(localStorage.getItem('studentMails') || '{}');
    let mailArr = mails[studentId];
    if (mailArr && !Array.isArray(mailArr)) {
        mailArr = [mailArr];
        mails[studentId] = mailArr;
    }
    let mail = null;
    if (Array.isArray(mailArr) && mailArr.length > 0) {
        mail = mailArr.slice().sort((a, b) => new Date(b.sentAt) - new Date(a.sentAt))[0];
    }
    if (!mail) return;
    mail.status = 'approved';
    localStorage.setItem('studentMails', JSON.stringify(mails));
    let eventName = '';
    const match = mail.body.match(/participate in ([^\n]+?) at/);
    if (match && match[1]) {
        eventName = match[1].trim();
    }
    if (eventName) {
        let events = JSON.parse(localStorage.getItem('events') || '[]');
        if (!events.some(e => e.name === eventName && e.studentId === studentId)) {
            events.push({
                name: eventName,
                studentId: studentId,
                approved: true,
                approvedAt: new Date().toISOString()
            });
            localStorage.setItem('events', JSON.stringify(events));
        }
    }
    renderAdminSection();
};

window.rejectStudentMail = function(studentId) {
    var mails = JSON.parse(localStorage.getItem('studentMails') || '{}');
    let mailArr = mails[studentId];
    if (mailArr && !Array.isArray(mailArr)) {
        mailArr = [mailArr];
        mails[studentId] = mailArr;
    }
    let mail = null;
    if (Array.isArray(mailArr) && mailArr.length > 0) {
        mail = mailArr.slice().sort((a, b) => new Date(b.sentAt) - new Date(a.sentAt))[0];
    }
    if (!mail) return;
    mail.status = 'rejected';
    localStorage.setItem('studentMails', JSON.stringify(mails));
    renderAdminSection();
};

// Ensure My Events history is updated when the modal is opened
const eventHistoryModal = document.getElementById('eventHistoryModal');
if (eventHistoryModal) {
    eventHistoryModal.addEventListener('show', updateEventHistory);
}
// If using openModal, also call updateEventHistory when opening eventHistoryModal
const originalOpenModal = window.openModal;
window.openModal = function(modalId) {
    if (modalId === 'eventHistoryModal') {
        updateEventHistory();
    }
    if (typeof originalOpenModal === 'function') {
        originalOpenModal(modalId);
    } else {
        document.getElementById(modalId).style.display = 'flex';
    }
};

// Function to remove all mails sent by a student
window.deleteAllStudentMails = function(studentId) {
    var mails = JSON.parse(localStorage.getItem('studentMails') || '{}');
    if (mails[studentId]) {
        delete mails[studentId];
        localStorage.setItem('studentMails', JSON.stringify(mails));
        alert('All mails for student ' + studentId + ' have been deleted.');
        // If the mail modal is open and showing this student's mails, clear it
        const modal = document.getElementById('studentMailModal');
        if (modal && modal.style.display !== 'none') {
            const body = document.getElementById('studentMailModalBody');
            if (body) {
                body.innerHTML = '<p style="padding:24px;text-align:center;">No mail found for this student.</p>';
            }
        }
    } else {
        alert('No mails found for this student.');
    }
}; 