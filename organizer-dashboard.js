// Utility to get and set event links in localStorage
function getEventLinks() {
    return JSON.parse(localStorage.getItem('eventLinks') || '[]');
}
function setEventLinks(links) {
    localStorage.setItem('eventLinks', JSON.stringify(links));
}

function renderEventLinks() {
    const links = getEventLinks();
    const tbody = document.getElementById('eventLinksTableBody');
    tbody.innerHTML = '';
    links.forEach((link, idx) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><span class="event-title">${link.title}</span></td>
            <td><a href="${link.url}" target="_blank">${link.url}</a></td>
            <td class="event-link-actions">
                <button onclick="editEventLink(${idx})">Edit</button>
                <button onclick="removeEventLink(${idx})" style="background:#ff4444;">Remove</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

// Add new event link
const addEventLinkForm = document.getElementById('addEventLinkForm');
addEventLinkForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const title = document.getElementById('eventTitle').value;
    const url = document.getElementById('eventLink').value;
    const links = getEventLinks();
    links.push({ title, url });
    setEventLinks(links);
    renderEventLinks();
    addEventLinkForm.reset();
});

// Edit event link
window.editEventLink = function(idx) {
    const links = getEventLinks();
    const link = links[idx];
    const newTitle = prompt('Edit Event Title:', link.title);
    if (newTitle === null) return;
    const newUrl = prompt('Edit Event Link:', link.url);
    if (newUrl === null) return;
    links[idx] = { title: newTitle, url: newUrl };
    setEventLinks(links);
    renderEventLinks();
};

// Remove event link
window.removeEventLink = function(idx) {
    if (!confirm('Are you sure you want to remove this event link?')) return;
    const links = getEventLinks();
    links.splice(idx, 1);
    setEventLinks(links);
    renderEventLinks();
};

// Initial render
renderEventLinks(); 