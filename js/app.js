/* CloudOps IT Service Desk - frontend demo application */

const defaultTickets = [
  { id: "INC-1001", subject: "Unable to connect to VPN", category: "Network", priority: "High", status: "Open" },
  { id: "INC-1002", subject: "Laptop performance issue", category: "Hardware", priority: "Medium", status: "In Progress" },
  { id: "INC-1003", subject: "Email access problem", category: "Software", priority: "Low", status: "Resolved" },
  { id: "INC-1004", subject: "Cloud dashboard access", category: "Cloud Infrastructure", priority: "Critical", status: "Open" }
];

const services = [
  { name: "Network Infrastructure", icon: "🌐", description: "Network connectivity and infrastructure services.", status: "Operational" },
  { name: "Cloud Infrastructure", icon: "☁️", description: "Cloud resources and hosting environment.", status: "Operational" },
  { name: "Email Services", icon: "✉️", description: "Corporate email and communication services.", status: "Operational" },
  { name: "Authentication", icon: "🔐", description: "Identity and access management services.", status: "Operational" },
  { name: "IT Helpdesk", icon: "🎧", description: "Technical support and ticket management.", status: "Operational" },
  { name: "Storage Services", icon: "💾", description: "File storage and backup services.", status: "Operational" }
];

const articles = [
  { title: "How to troubleshoot network connectivity", category: "Networking", description: "Basic steps to diagnose internet and network connectivity problems." },
  { title: "How to reset your password", category: "Account Management", description: "Understand the basic password recovery process." },
  { title: "Troubleshooting slow computers", category: "Hardware", description: "Learn common steps to identify performance issues." },
  { title: "Understanding cloud infrastructure", category: "Cloud", description: "An introduction to cloud infrastructure and cloud services." },
  { title: "How to troubleshoot email issues", category: "Software", description: "Identify common email delivery and access problems." },
  { title: "Basic VPN troubleshooting", category: "Networking", description: "Learn how to diagnose common VPN connection issues." }
];

function loadTickets() {
  try {
    const saved = localStorage.getItem("cloudopsTickets");
    if (saved === null) return [...defaultTickets];
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed)) throw new Error("Invalid ticket data");
    return parsed;
  } catch (error) {
    console.error("Could not load saved tickets:", error);
    return [...defaultTickets];
  }
}

let tickets = loadTickets();

function saveTickets() {
  try {
    localStorage.setItem("cloudopsTickets", JSON.stringify(tickets));
  } catch (error) {
    console.error("Could not save tickets:", error);
    alert("Unable to save ticket data in this browser.");
  }
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function statusClass(status) {
  if (status === "Open") return "status-open";
  if (status === "In Progress") return "status-progress";
  return "status-resolved";
}

function priorityClass(priority) {
  return "priority-" + priority.toLowerCase();
}

function updateStatistics() {
  document.getElementById("totalTickets").textContent = tickets.length;
  document.getElementById("openTickets").textContent = tickets.filter(t => t.status === "Open").length;
  document.getElementById("progressTickets").textContent = tickets.filter(t => t.status === "In Progress").length;
  document.getElementById("resolvedTickets").textContent = tickets.filter(t => t.status === "Resolved").length;
}

function renderTickets() {
  const recent = document.getElementById("recentTickets");
  const all = document.getElementById("allTickets");
  const search = (document.getElementById("ticketSearch")?.value || "").toLowerCase();
  const filter = document.getElementById("statusFilter")?.value || "all";

  const filtered = tickets.filter(ticket => {
    const matchesSearch = [ticket.id, ticket.subject, ticket.category, ticket.priority]
      .join(" ").toLowerCase().includes(search);
    const matchesStatus = filter === "all" || ticket.status === filter;
    return matchesSearch && matchesStatus;
  });

  const row = ticket => `
    <tr>
      <td>${escapeHTML(ticket.id)}</td>
      <td>${escapeHTML(ticket.subject)}</td>
      <td>${escapeHTML(ticket.category)}</td>
      <td><span class="priority ${priorityClass(ticket.priority)}">${escapeHTML(ticket.priority)}</span></td>
      <td><span class="status ${statusClass(ticket.status)}">${escapeHTML(ticket.status)}</span></td>
    </tr>`;

  recent.innerHTML = tickets.length
    ? tickets.slice(0, 5).map(row).join("")
    : `<tr><td colspan="5" class="empty-state">No tickets available.</td></tr>`;

  all.innerHTML = filtered.length
    ? filtered.map(row).join("")
    : `<tr><td colspan="5" class="empty-state">No matching tickets found.</td></tr>`;

  updateStatistics();
}

function renderServices() {
  document.getElementById("dashboardServices").innerHTML = services.slice(0, 4).map(service => `
    <div class="service-item">
      <div><strong>${service.icon} ${escapeHTML(service.name)}</strong><small>${escapeHTML(service.description)}</small></div>
      <span class="service-status">● Operational</span>
    </div>`).join("");

  document.getElementById("allServices").innerHTML = services.map(service => `
    <article class="service-card">
      <div class="service-icon">${service.icon}</div>
      <h3>${escapeHTML(service.name)}</h3>
      <p>${escapeHTML(service.description)}</p>
      <span class="service-status">● ${escapeHTML(service.status)}</span>
    </article>`).join("");
}

function renderArticles(searchText = "") {
  const filtered = articles.filter(article =>
    `${article.title} ${article.category} ${article.description}`.toLowerCase().includes(searchText.toLowerCase())
  );

  document.getElementById("articles").innerHTML = filtered.length
    ? filtered.map(article => `
      <article class="article-card">
        <span class="eyebrow">${escapeHTML(article.category.toUpperCase())}</span>
        <h3 style="margin-top:12px">${escapeHTML(article.title)}</h3>
        <p>${escapeHTML(article.description)}</p>
        <span class="text-btn">Troubleshooting guide</span>
      </article>`).join("")
    : `<div class="panel empty-state">No articles found.</div>`;
}

function showPage(pageName) {
  if (!document.getElementById(pageName)) return;

  document.querySelectorAll(".page").forEach(page => {
    page.classList.toggle("active", page.id === pageName);
  });

  document.querySelectorAll(".nav-link").forEach(link => {
    link.classList.toggle("active", link.dataset.page === pageName);
  });

  const title = pageName === "new-ticket" ? "Create Ticket"
    : pageName.charAt(0).toUpperCase() + pageName.slice(1);

  document.getElementById("pageName").textContent = title;
  document.getElementById("pageTitle").textContent = title;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll("[data-page]").forEach(button => {
  button.addEventListener("click", () => showPage(button.dataset.page));
});

document.querySelectorAll("[data-go]").forEach(button => {
  button.addEventListener("click", () => showPage(button.dataset.go));
});

document.getElementById("ticketSearch").addEventListener("input", renderTickets);
document.getElementById("statusFilter").addEventListener("change", renderTickets);
document.getElementById("articleSearch").addEventListener("input", event => renderArticles(event.target.value));

document.getElementById("ticketForm").addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;

  const subject = document.getElementById("subject").value.trim();
  const category = document.getElementById("category").value;
  const priority = document.getElementById("priority").value;
  if (!subject || !category || !priority) return;

  const highestId = tickets.reduce((highest, ticket) => {
    const number = Number(String(ticket.id).replace("INC-", "")) || 1000;
    return Math.max(highest, number);
  }, 1000);

  const newTicket = {
    id: `INC-${highestId + 1}`,
    subject,
    category,
    priority,
    status: "Open"
  };

  tickets.unshift(newTicket);
  saveTickets();
  renderTickets();
  document.getElementById("formMessage").textContent =
    `Success! Your ticket ${newTicket.id} has been created.`;
  form.reset();
  showPage("tickets");
});

// Fetch and display the EC2 instance ID in the website header
async function loadServerInfo() {
    const serverLabel = document.getElementById("serverInstance");

    try {
        const response = await fetch("/server-info.txt", {
            cache: "no-store"
        });

        if (!response.ok) {
            throw new Error("Unable to retrieve server information");
        }

        const instanceInfo = await response.text();
        serverLabel.textContent = instanceInfo.trim();

    } catch (error) {
        console.error("Server information error:", error);
        serverLabel.textContent = "Server information unavailable";
    }
}

function initializeApp() {
  renderTickets();
  renderServices();
  renderArticles();
  loadServerInfo();  // Load information about the EC2 server
}

initializeApp();
