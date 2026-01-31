// University of Eldoret Leadership Club - JavaScript Functions

// Initialize data from localStorage
let users = JSON.parse(localStorage.getItem("users")) || [];
let events = JSON.parse(localStorage.getItem("events")) || [];
let messages = JSON.parse(localStorage.getItem("messages")) || [];
let currentUser = JSON.parse(localStorage.getItem("currentUser"));

// Create default admin account
if (!users.find(u => u.email === "admin@club.com")) {
    users.push({
        name: "Admin",
        email: "admin@club.com",
        pass: "admin123",
        role: "admin"
    });
    localStorage.setItem("users", JSON.stringify(users));
}

// User registration function
function registerUser(e) {
    e.preventDefault();
    
    // Check if email already exists
    if (users.find(u => u.email === document.getElementById("remail").value)) {
        alert("Email already registered. Please use a different email or login.");
        return;
    }
    
    users.push({
        name: document.getElementById("rname").value,
        email: document.getElementById("remail").value,
        pass: document.getElementById("rpass").value,
        role: "member"
    });
    
    localStorage.setItem("users", JSON.stringify(users));
    alert("Registration successful! Please login with your credentials.");
    e.target.reset();
    
    // Redirect to login page
    window.location.href = "login.html";
}

// User login function
function loginUser(e) {
    e.preventDefault();

    let email = document.getElementById("lemail").value;
    let pass = document.getElementById("lpass").value;

    let user = users.find(u => u.email === email && u.pass === pass);

    if (!user) {
        alert("Invalid email or password. Please try again.");
        return;
    }

    localStorage.setItem("currentUser", JSON.stringify(user));
    alert('Welcome');

    if (user.role === "admin") {
        window.location.href = "admin.html";
    } else {
        window.location.href = "dashboard.html";
    }
}

// Add event function (admin only)
function addEvent(e) {
    e.preventDefault();
    
    events.push({
        title: document.getElementById("etitle").value,
        date: document.getElementById("edate").value,
        desc: document.getElementById("edesc").value
    });
    
    localStorage.setItem("events", JSON.stringify(events));
    alert("Event added successfully!");
    e.target.reset();
    loadEvents();
}

// Load events function
function loadEvents() {
    let html = events.map(e => `
        <div class="card p-3 mb-3">
            <h5>${e.title}</h5>
            <small class="text-muted">📅 ${e.date}</small>
            <p class="mt-2">${e.desc}</p>
        </div>
    `).join("");
    
    let eventsDiv = document.getElementById("events");
    let adminEventsDiv = document.getElementById("adminEvents");
    
    if (eventsDiv) {
        eventsDiv.innerHTML = html || '<p class="text-muted">No upcoming events at the moment.</p>';
    }
    
    if (adminEventsDiv) {
        adminEventsDiv.innerHTML = html || '<p class="text-muted">No events added yet.</p>';
    }
}

// Save contact message function
function saveMessage(e) {
    e.preventDefault();
    
    messages.push({
        name: document.getElementById("cname").value,
        email: document.getElementById("cemail").value,
        message: document.getElementById("cmessage").value,
        date: new Date().toLocaleString()
    });
    
    localStorage.setItem("messages", JSON.stringify(messages));
    alert("Thank you! Your message has been sent successfully. We'll get back to you soon.");
    e.target.reset();
}

// Load messages function (admin only)
function loadMessages() {
    let messagesDiv = document.getElementById("messagesContainer");
    if (!messagesDiv) return;
    
    let html = messages.map(m => `
        <div class="card p-3 mb-3">
            <h6><strong>${m.name}</strong> (${m.email})</h6>
            <small class="text-muted">${m.date}</small>
            <p class="mt-2">${m.message}</p>
        </div>
    `).join("");
    
    messagesDiv.innerHTML = html || '<p class="text-muted">No messages received yet.</p>';
}

// Logout function
function logout() {
    localStorage.removeItem("currentUser");
    currentUser = null;
    alert("You have been logged out successfully.");
    window.location.href = "index.html";
}

// Auto-load events on dashboard/admin pages
if (document.getElementById("events") || document.getElementById("adminEvents")) {
    loadEvents();
}

// Auto-load messages on admin page
if (document.getElementById("messagesContainer")) {
    loadMessages();
}
