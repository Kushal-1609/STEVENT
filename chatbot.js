// Expanded Rule-based FAQ Chatbot for the website (no API key required)

const WEBSITE_FAQ = [
  // Login & Registration
  { q: /login|sign\s?in|how.*log.?in/i, a: 'To log in, use your Student ID and password on the login page. If you are an admin or organizer, use the respective login forms.' },
  { q: /register|sign\s?up|create.*account/i, a: 'To register, click the Sign Up button and fill in your details. You will need a unique Student ID, your name, email, and a password.' },
  { q: /student id.*find|where.*student id/i, a: 'Your Student ID is provided by your institution. If you do not know it, please contact your college admin.' },
  { q: /admin.*login|admin.*sign.?in/i, a: 'Admins can log in using the Admin Login form with their admin credentials.' },
  { q: /organizer.*login|organizer.*sign.?in/i, a: 'Organizers can log in using the Organizer Login form with their organizer credentials.' },
  { q: /can.?t log.?in|unable.*login|login.*not working/i, a: 'If you cannot log in, check your Student ID and password. If you forgot your password, use the Forgot Password link.' },

  // Password & Security
  { q: /forgot.*password|reset.*password/i, a: 'Click the "Forgot Password?" link on the login page, enter your Student ID and registered email, and follow the instructions to reset your password.' },
  { q: /change.*password/i, a: 'To change your password, use the Forgot Password feature or update it in your profile if available.' },
  { q: /password.*not working|invalid.*password/i, a: 'Make sure you are entering the correct password. If you forgot it, use the Forgot Password link to reset.' },

  // Attendance
  { q: /attendance/i, a: 'Your attendance percentage is shown on your dashboard after you log in. You need at least 75% attendance to participate in events.' },
  { q: /how.*attendance.*calculated/i, a: 'Attendance is managed by your institution and displayed on your dashboard. For details, contact your admin.' },
  { q: /attendance.*below|less.*attendance/i, a: 'If your attendance is below 75%, you may not be able to participate in events. Please contact your faculty for help.' },

  // Events & Participation
  { q: /event.*participate|how.*event/i, a: 'To participate in an event, go to the dashboard, click on "Register for Event", and fill in the event details. You may need to upload a participation certificate.' },
  { q: /register.*event|event.*register/i, a: 'Click on "Register for Event" in your dashboard and fill out the event form.' },
  { q: /event.*history|my events|previous events/i, a: 'You can view your event participation history in the dashboard under "My Events".' },
  { q: /event.*certificate|certificate.*event/i, a: 'Upload your event participation or achievement certificates from the dashboard under the relevant event section.' },
  { q: /event.*approved|event.*approval/i, a: 'Event approval is managed by the admin. You can see your event approval status in your dashboard.' },
  { q: /upcoming events|future events|next events/i, a: 'Upcoming events are listed in the dashboard under "Upcoming Events". You can browse and register for them there.' },
  { q: /event.*place|event.*venue/i, a: 'The event place or venue is shown in the event details when you register or view upcoming events.' },

  // Certificates
  { q: /upload.*certificate/i, a: 'You can upload your participation or achievement certificates from the dashboard under the relevant event section.' },
  { q: /download.*certificate/i, a: 'You can download your uploaded certificates from the dashboard in the certificates section.' },
  { q: /edit.*certificate/i, a: 'To edit a certificate, go to the certificates section in your dashboard and click the Edit button next to the certificate.' },
  { q: /delete.*certificate/i, a: 'To delete a certificate, go to the certificates section in your dashboard and click the Delete button next to the certificate.' },

  // Email & Permission
  { q: /send.*email|email.*permission|permission.*email/i, a: 'To send a permission email, click the "Open Gmail" button on your dashboard after registering for an event and meeting the attendance requirement.' },
  { q: /email.*not working|email.*problem/i, a: 'If you are having trouble sending emails, make sure you are logged in and meet the attendance requirement. If the problem persists, contact your admin.' },

  // Admin & Organizer
  { q: /admin.*dashboard|admin.*panel/i, a: 'Admins can log in using the Admin Login form. The admin dashboard allows you to view and manage all students and events.' },
  { q: /organizer.*dashboard|organizer.*panel/i, a: 'Organizers can log in using the Organizer Login form. The organizer dashboard allows you to add and manage event registration links.' },
  { q: /admin.*add.*student/i, a: 'Admins can add, edit, or delete students from the admin dashboard.' },
  { q: /admin.*approve.*event/i, a: 'Admins can approve or revoke event participation for students from the admin dashboard.' },

  // Profile & Account
  { q: /edit.*profile|update.*profile/i, a: 'You can edit your profile information from the dashboard by clicking the Edit Profile button.' },
  { q: /change.*email/i, a: 'To change your email, edit your profile in the dashboard.' },
  { q: /change.*phone/i, a: 'To change your phone number, edit your profile in the dashboard.' },
  { q: /delete.*account|remove.*account/i, a: 'To delete your account, please contact your admin.' },

  // General & Troubleshooting
  { q: /features|what.*can.*do|help|how.*use/i, a: 'This website lets you log in, register, reset your password, track attendance, participate in events, upload certificates, and more. Ask me about any feature!' },
  { q: /contact|support|problem|issue|bug/i, a: 'If you have a problem or need support, please contact your college admin or the website administrator.' },
  { q: /mobile|responsive|phone|tablet/i, a: 'Yes, this website is fully responsive and works on mobile phones and tablets.' },
  { q: /logout|sign.*out/i, a: 'To log out, click the Logout button in the dashboard or admin/organizer panel.' },
  { q: /language|change.*language/i, a: 'Currently, the website is available in English only.' },
  { q: /dark mode|theme/i, a: 'Dark mode is not available yet, but you can suggest it to the admin for future updates.' },
  { q: /browser|which.*browser/i, a: 'The website works best on modern browsers like Chrome, Firefox, Edge, and Safari.' },
  { q: /who.*made|developer|about.*website/i, a: 'This website was developed as a student portal for managing academic activities, events, and certificates.' },
  { q: /data.*secure|privacy|security/i, a: 'Your data is stored locally in your browser for demo purposes. For real deployments, a secure backend and database are recommended.' },
  { q: /reset.*site|clear.*data/i, a: 'To reset your site data, clear your browser local storage. This will remove all your saved information.' },
  { q: /why.*attendance.*needed|attendance.*event/i, a: 'Attendance is required to ensure students meet participation criteria for events as per college policy.' },
  { q: /event.*team|team.*event/i, a: 'For team events, you can enter your team name and members in the event registration form.' },
  { q: /event.*individual|individual.*event/i, a: 'For individual events, select "Individual" as the participation type in the event registration form.' },
  { q: /event.*category|category.*event/i, a: 'Event categories include Technical, Cultural, Sports, Academic, and Other. Choose the appropriate category when registering.' },
  { q: /event.*type|type.*event/i, a: 'Event types depend on the selected category. For example, Technical events include Hackathon, Workshop, Seminar, etc.' },
  { q: /event.*date|date.*event/i, a: 'You can select the date of participation when registering for an event.' },
  { q: /event.*achievement|achievement.*event/i, a: 'You can describe your achievements in the event registration form and upload achievement certificates if any.' },
  { q: /event.*history|history.*event/i, a: 'Your event history is shown in the dashboard under "My Events" or "Event History".' },
  { q: /event.*register.*deadline|deadline.*event/i, a: 'Event registration deadlines are shown in the event details or upcoming events section.' },
  { q: /event.*organizer|organizer.*event/i, a: 'Event organizers can add event links and manage events from the organizer dashboard.' },
  { q: /event.*certificate.*upload|upload.*event.*certificate/i, a: 'Upload event certificates from the dashboard in the certificates section.' },
  { q: /event.*certificate.*download|download.*event.*certificate/i, a: 'Download event certificates from the dashboard in the certificates section.' },
  { q: /event.*certificate.*edit|edit.*event.*certificate/i, a: 'Edit event certificates from the dashboard in the certificates section.' },
  { q: /event.*certificate.*delete|delete.*event.*certificate/i, a: 'Delete event certificates from the dashboard in the certificates section.' },
  { q: /event.*venue|venue.*event/i, a: 'The event venue is shown in the event details or upcoming events section.' },
  { q: /event.*description|description.*event/i, a: 'You can add a description of the event in the event registration form.' },
  { q: /event.*achievement.*upload|upload.*achievement.*certificate/i, a: 'Upload achievement certificates from the dashboard in the certificates section.' },
  { q: /event.*achievement.*download|download.*achievement.*certificate/i, a: 'Download achievement certificates from the dashboard in the certificates section.' },
  { q: /event.*achievement.*edit|edit.*achievement.*certificate/i, a: 'Edit achievement certificates from the dashboard in the certificates section.' },
  { q: /event.*achievement.*delete|delete.*achievement.*certificate/i, a: 'Delete achievement certificates from the dashboard in the certificates section.' },
  { q: /event.*team.*add|add.*team.*event/i, a: 'Add your team name and members in the event registration form for team events.' },
  { q: /event.*team.*edit|edit.*team.*event/i, a: 'Edit your team details in the event registration form before submitting.' },
  { q: /event.*team.*delete|delete.*team.*event/i, a: 'To change your team, edit the event registration form before submitting.' },
  { q: /event.*team.*history|history.*team.*event/i, a: 'Team event history is shown in the dashboard under "My Events".' },
  { q: /event.*team.*certificate|certificate.*team.*event/i, a: 'Upload team event certificates from the dashboard in the certificates section.' },
  { q: /event.*team.*achievement|achievement.*team.*event/i, a: 'Upload team achievement certificates from the dashboard in the certificates section.' },
  { q: /event.*team.*organizer|organizer.*team.*event/i, a: 'Team event organizers can manage teams from the organizer dashboard.' },
  { q: /event.*team.*register|register.*team.*event/i, a: 'Register your team for events using the event registration form.' },
  { q: /event.*team.*participate|participate.*team.*event/i, a: 'Participate in team events by registering your team in the event registration form.' },
  { q: /event.*team.*approval|approval.*team.*event/i, a: 'Team event approval is managed by the admin and shown in your dashboard.' },
  { q: /event.*team.*history|history.*team.*event/i, a: 'Team event history is shown in the dashboard under "My Events".' },
  { q: /event.*team.*certificate|certificate.*team.*event/i, a: 'Upload team event certificates from the dashboard in the certificates section.' },
  { q: /event.*team.*achievement|achievement.*team.*event/i, a: 'Upload team achievement certificates from the dashboard in the certificates section.' },
  { q: /event.*team.*organizer|organizer.*team.*event/i, a: 'Team event organizers can manage teams from the organizer dashboard.' },
  { q: /event.*team.*register|register.*team.*event/i, a: 'Register your team for events using the event registration form.' },
  { q: /event.*team.*participate|participate.*team.*event/i, a: 'Participate in team events by registering your team in the event registration form.' },
  { q: /event.*team.*approval|approval.*team.*event/i, a: 'Team event approval is managed by the admin and shown in your dashboard.' },
  // Fallback
  { q: /.*/, a: 'Sorry, I can only answer questions about this website and its features. Please ask about login, registration, attendance, events, certificates, or dashboard features.' }
];

const chatbotButton = document.getElementById('chatbot-button');
const chatbotWindow = document.getElementById('chatbot-window');
const chatbotClose = document.getElementById('chatbot-close');
const chatbotForm = document.getElementById('chatbot-form');
const chatbotInput = document.getElementById('chatbot-input');
const chatbotMessages = document.getElementById('chatbot-messages');

chatbotButton.onclick = () => {
  chatbotWindow.style.display = 'flex';
  // Greet the user if no messages yet
  if (!chatbotMessages.hasChildNodes()) {
    addMessage('Hello! I am your AI assistant. Ask me anything about this website or its features.', 'bot');
  }
  chatbotInput.focus();
};
chatbotClose.onclick = () => chatbotWindow.style.display = 'none';

function addMessage(text, sender) {
  const msg = document.createElement('div');
  msg.style.margin = '8px 0';
  msg.style.padding = '8px 12px';
  msg.style.borderRadius = '12px';
  msg.style.maxWidth = '80%';
  msg.style.background = sender === 'user' ? '#e0e7ff' : '#f8f9fa';
  msg.style.alignSelf = sender === 'user' ? 'flex-end' : 'flex-start';
  msg.textContent = text;
  chatbotMessages.appendChild(msg);
  chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
}

function correctInput(input) {
  // Simple typo corrections for common words
  return input
    .replace(/logn|lgin|loggin/gi, 'login')
    .replace(/regster|regstr|rgister|regist/gi, 'register')
    .replace(/pasword|passwrod|pssword/gi, 'password')
    .replace(/attendence|attndance|attandance/gi, 'attendance')
    .replace(/cerificate|certifcate|certificat/gi, 'certificate')
    .replace(/evnt|evnet|evant/gi, 'event')
    .replace(/admn|adimn|admnin/gi, 'admin')
    .replace(/orgnizer|organzier|orgaiser/gi, 'organizer')
    .replace(/emial|emil|emai/gi, 'email');
}

chatbotForm.onsubmit = (e) => {
  e.preventDefault();
  let question = chatbotInput.value.trim();
  if (!question) return;
  addMessage(question, 'user');
  question = correctInput(question);
  chatbotInput.value = '';
  setTimeout(() => {
    addMessage(getFAQAnswer(question), 'bot');
  }, 400);
};

function getFAQAnswer(q) {
  for (const {q: regex, a} of WEBSITE_FAQ) {
    if (regex.test(q)) return a;
  }
  return 'Sorry, I can only answer questions about this website and its features.';
}

// Expanded FAQ/rule-based chatbot logic
const steventFAQ = [
  // Certificates
  { q: /certificate|certificates|upload.*certificate|my certificate|where.*certificate/i, a: "You can upload your participation or achievement certificates using the 'Upload Certificate' option on your dashboard. To view your certificates, click on 'My Certificates'." },
  { q: /download.*certificate/i, a: "To download a certificate, go to 'My Certificates', find the certificate you want, and click the 'Download' button." },
  { q: /edit.*certificate/i, a: "To edit a certificate, go to 'My Certificates', click 'Edit' on the certificate you want to update, and make your changes." },
  { q: /delete.*certificate/i, a: "To delete a certificate, go to 'My Certificates', click 'Delete' on the certificate you want to remove." },
  // Attendance
  { q: /attendance|my attendance|how much.*attendance|what.*attendance/i, a: "Your attendance percentage is shown on your dashboard. You need at least 75% attendance to send a letter for event participation." },
  { q: /how to improve.*attendance/i, a: "To improve your attendance, make sure to attend all your classes regularly. If you have a valid reason for absence, contact your department head." },
  // Event Participation
  { q: /event.*participation|participate.*event|register.*event|how.*participate.*event/i, a: "To participate in an event, click on 'Register for Event' in your dashboard, fill in the event details, and submit the form." },
  { q: /my events|view.*events|event history/i, a: "You can view your event participation history by clicking on 'My Events' and then 'View History' in your dashboard." },
  { q: /upcoming events|future events|next events/i, a: "To see upcoming events, click on 'Upcoming Events' in your dashboard. You can browse and register for events there." },
  // Sending Mail / Permission Letter
  { q: /send.*mail|send.*letter|permission.*letter|how.*send.*mail|how.*send.*letter|mail.*department|mail.*hod|mail.*head of department|letter.*department|letter.*hod|letter.*head of department/i, a: "To send a permission letter or mail to the department head, click on 'Send Letter to Department Head' in your dashboard. Fill in the subject and message, then click 'Open Gmail' to send your mail. Note: You need at least 75% attendance to send a letter." },
  { q: /mail.*status|mail.*approved|mail.*rejected|mail.*pending/i, a: "After sending a mail, the admin will review it. You can check the status in your dashboard or contact the admin for updates." },
  // Login
  { q: /login|log in|sign in|how.*login|can't login|cannot login|forgot password/i, a: "To log in, use your student ID and password on the login page. If you forgot your password, use the 'Reset Password' option." },
  { q: /admin login|organizer login/i, a: "Admins and organizers can log in using their respective credentials on the login page. If you need access, contact the site administrator." },
  // General Website
  { q: /dashboard|home page|main page/i, a: "The dashboard is your main page after login. From there, you can access all features like certificates, events, attendance, and more." },
  { q: /profile|edit profile|update profile/i, a: "To edit your profile, click on your name or profile icon in the dashboard and select 'Edit Profile'." },
  { q: /logout|log out|sign out/i, a: "To log out, click the 'Logout' button in the dashboard or profile section." },
  { q: /contact|support|help/i, a: "For help or support, use the chatbot or contact your department head or the site administrator." },
  // Fallback
  { q: /.*/, a: "I'm here to help with anything related to certificates, attendance, event participation, login, sending mail, and all features of this website. Please ask your question!" }
];

function getSteventChatbotAnswer(userInput) {
  userInput = userInput.trim();
  for (const entry of steventFAQ) {
    if (entry.q.test(userInput)) {
      return entry.a;
    }
  }
  return steventFAQ[steventFAQ.length - 1].a;
} 