
let complaints = JSON.parse(localStorage.getItem("unifixComplaints")) || [];

function saveComplaints() {
    localStorage.setItem("unifixComplaints", JSON.stringify(complaints));
}

function showPage(pageId, clickedLink) {
    document.querySelectorAll(".page").forEach(page => {
        page.classList.add("hidden");
    });

    document.getElementById(pageId).classList.remove("hidden");

    document.querySelectorAll("nav a").forEach(link => {
        link.classList.remove("active");
    });

    if (clickedLink) {
        clickedLink.classList.add("active");
    }

    renderComplaints();
    updateDashboard();
}

document.getElementById("complaintForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const complaint = {
        id: Date.now(),
        title: document.getElementById("title").value,
        category: document.getElementById("category").value,
        location: document.getElementById("location").value,
        priority: document.getElementById("priority").value,
        description: document.getElementById("description").value,
        status: "Pending"
    };

    complaints.push(complaint);
    saveComplaints();

    this.reset();

    alert("Complaint submitted successfully!");

    showPage("complaints");
});

function renderComplaints() {
    const list = document.getElementById("complaintList");
    const adminList = document.getElementById("adminList");

    if (complaints.length === 0) {
        list.innerHTML = "<p>No complaints submitted yet.</p>";
        adminList.innerHTML = "<p>No complaints available.</p>";
        return;
    }

    list.innerHTML = complaints.map(item => `
        <div class="complaint-card">
            <h3>${escapeHTML(item.title)}</h3>
            <p>Category: ${escapeHTML(item.category)}</p>
            <p>Location: ${escapeHTML(item.location)}</p>
            <p>Priority: ${escapeHTML(item.priority)}</p>
            <p>Description: ${escapeHTML(item.description)}</p>
            <span class="status">${escapeHTML(item.status)}</span>
            <p>Complaint ID: ${item.id}</p>
        </div>
    `).join("");

    adminList.innerHTML = complaints.map(item => `
        <div class="complaint-card">
            <h3>${escapeHTML(item.title)}</h3>
            <p>${escapeHTML(item.category)} | ${escapeHTML(item.location)}</p>
            <p>Priority: ${escapeHTML(item.priority)}</p>
            <p>Status: ${escapeHTML(item.status)}</p>

            <div class="admin-controls">
                <select id="status-${item.id}">
                    <option ${item.status === "Pending" ? "selected" : ""}>Pending</option>
                    <option ${item.status === "In Progress" ? "selected" : ""}>In Progress</option>
                    <option ${item.status === "Resolved" ? "selected" : ""}>Resolved</option>
                </select>

                <button onclick="updateStatus(${item.id})">Update Status</button>
            </div>
        </div>
    `).join("");
}

function updateStatus(id) {
    const complaint = complaints.find(item => item.id === id);

    if (!complaint) return;

    complaint.status = document.getElementById("status-" + id).value;

    saveComplaints();
    renderComplaints();
    updateDashboard();

    alert("Complaint status updated!");
}

function updateDashboard() {
    document.getElementById("totalCount").textContent = complaints.length;

    document.getElementById("pendingCount").textContent =
        complaints.filter(item => item.status === "Pending").length;

    document.getElementById("progressCount").textContent =
        complaints.filter(item => item.status === "In Progress").length;

    document.getElementById("resolvedCount").textContent =
        complaints.filter(item => item.status === "Resolved").length;
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

renderComplaints();
updateDashboard();
