
const navLinks = document.querySelectorAll(".nav-link");
const roleSelector = document.getElementById("role-selector");

const pageTitle = document.getElementById("page-title");
const pageDescription = document.getElementById("page-description");
const pageBreadcrumb = document.getElementById("page-breadcrumb");
const moduleContent = document.getElementById("module-content");

const roleDescription = document.getElementById("role-description");
const userRole = document.getElementById("user-role");

let currentModule = "home";



function renderHomeDashboard() {
    const statsContainer = document.getElementById("dashboard-stats");
    const attentionContainer = document.getElementById("attention-list");
    const messagesContainer = document.getElementById("message-list");

    if (!statsContainer || !attentionContainer || !messagesContainer) return;

    statsContainer.innerHTML = dashboardData.stats.map(stat => `
        <div class="dashboard-stat-card">
            <p>${stat.label}</p>
            <h2>${stat.value}</h2>
            <span>${stat.detail}</span>
        </div>
    `).join("");

    attentionContainer.innerHTML = dashboardData.attention.map(item => `
        <div class="attention-item">
            <div>
                <h3>${item.title}</h3>
                <p>${item.client} · ${item.module}</p>
                <span>${item.detail}</span>
            </div>
            <span class="status status-${item.priority}">${item.status}</span>
        </div>
    `).join("");

    messagesContainer.innerHTML = dashboardData.messages.map(message => `
        <div class="message-item">
            <div class="message-heading">
                <h3>${message.client}</h3>
                <span>${message.time}</span>
            </div>
            <p>${message.sender}</p>
            <span>${message.message}</span>
        </div>
    `).join("");
}



function renderClientCallScreen() {
    const client = clientCallData;

    moduleContent.innerHTML = `
        <div class="client-call">

            <!-- Last client message FIRST -->
            <section class="dashboard-panel last-message">
                <div class="panel-header">
                    <div>
                        <h2>Last client message</h2>
                        <p>Latest communication from ${client.contact}</p>
                    </div>
                    <span>${client.lastMessage.time}</span>
                </div>
                <p class="message-sender">${client.lastMessage.sender}</p>
                <p class="message-content">${client.lastMessage.message}</p>
            </section>

            <!-- Client profile -->
            <section class="client-profile dashboard-panel">
                <div>
                    <span class="status status-success">${client.status}</span>
                    <h2>${client.name}</h2>
                    <p>${client.contact} · ${client.email}</p>
                    <span class="client-since">Client since ${client.since}</span>
                </div>
                <div class="client-value">
                    <span>Total project value</span>
                    <h2>${client.overview.totalValue}</h2>
                </div>
            </section>

            <!-- Client overview -->
            <section class="client-overview">
                <div class="dashboard-stat-card">
                    <p>Active projects</p>
                    <h2>${client.overview.activeProjects}</h2>
                </div>
                <div class="dashboard-stat-card">
                    <p>Pending invoices</p>
                    <h2>${client.overview.pendingInvoices}</h2>
                </div>
            </section>

            <!-- Active projects -->
            <section class="dashboard-panel">
                <div class="panel-header">
                    <div>
                        <h2>Active projects</h2>
                        <p>Current work for this client.</p>
                    </div>
                </div>
                <div class="client-project-list">
                    ${client.projects.map(project => `
                        <div class="client-project">
                            <div class="project-heading">
                                <h3>${project.name}</h3>
                                <span>${project.status}</span>
                            </div>
                            <div class="progress-track">
                                <div class="progress-fill" style="width: ${project.progress}%"></div>
                            </div>
                            <p>${project.progress}% complete</p>
                        </div>
                    `).join("")}
                </div>
            </section>

            <!-- Waiting sections -->
            <div class="client-waiting-grid">
                <section class="dashboard-panel">
                    <h2>Waiting on client</h2>
                    <p class="waiting-description">Things we need from the client.</p>
                    <ul>
                        ${client.waitingOnClient.map(item => `<li>${item}</li>`).join("")}
                    </ul>
                </section>

                <section class="dashboard-panel">
                    <h2>Waiting on us</h2>
                    <p class="waiting-description">Things our team needs to complete.</p>
                    <ul>
                        ${client.waitingOnUs.map(item => `<li>${item}</li>`).join("")}
                    </ul>
                </section>
            </div>

        </div>
    `;
}


function renderModule(moduleName) {
    const module = workspaceModules[moduleName];
    if (!module) return;

    currentModule = moduleName;

    navLinks.forEach(link => {
        link.classList.toggle("active", link.dataset.module === moduleName);
    });

    pageTitle.textContent = moduleName === "home"
        ? "Good morning, Alex."
        : moduleName === "clients"
            ? "Before the client call"
            : module.title;

    pageDescription.textContent = moduleName === "clients"
        ? "Everything you need to know before speaking with your client."
        : module.description;

    pageBreadcrumb.textContent = module.title;

    if (moduleName === "home") {
        moduleContent.innerHTML = `
            <div class="dashboard" id="dashboard-content">
                <section class="dashboard-stats" id="dashboard-stats"></section>
                <div class="dashboard-grid">
                    <section class="dashboard-panel attention-panel">
                        <div class="panel-header">
                            <div>
                                <h2>Needs attention</h2>
                                <p>Things that need your attention today.</p>
                            </div>
                            <span class="panel-count">5 items</span>
                        </div>
                        <div class="attention-list" id="attention-list"></div>
                    </section>
                    <section class="dashboard-panel messages-panel">
                        <div class="panel-header">
                            <div>
                                <h2>Recent client messages</h2>
                                <p>Latest updates from your clients.</p>
                            </div>
                        </div>
                        <div class="message-list" id="message-list"></div>
                    </section>
                </div>
            </div>
        `;
        renderHomeDashboard();

    } else if (moduleName === "clients") {
        renderClientCallScreen();

    } else {
        moduleContent.innerHTML = `
            <div class="module-placeholder">
                <div class="placeholder-icon">${module.icon}</div>
                <h2>${module.title}</h2>
                <p>${module.description}</p>
                <span class="status status-info">Module selected</span>
            </div>
        `;
    }

    history.replaceState(null, "", `#${moduleName}`);
}




// Role-based navigation
function updateRole(roleName) {

    document.body.classList.toggle("admin-role", roleName === "admin");

    const role = roleAccess[roleName];

    if (!role) return;

    // Show only permitted modules
    navLinks.forEach(link => {
        const moduleName = link.dataset.module;
        const hasAccess = role.modules.includes(moduleName);
        link.style.display = hasAccess ? "flex" : "none";
    }); 

    // Update role information
    roleDescription.textContent = role.description;
    userRole.textContent = role.label;

    // Keep current page if permitted
    if (!role.modules.includes(currentModule)) {
        renderModule("home");
    }
}


// Navigation click events
navLinks.forEach(link => {

    link.addEventListener("click", event => {

        event.preventDefault();

        const moduleName = link.dataset.module;
        const selectedRole = roleSelector.value;

        if (!roleAccess[selectedRole].modules.includes(moduleName)) {
            return;
        }

        renderModule(moduleName);

    });

});


// Role selector event
roleSelector.addEventListener("change", event => {

    updateRole(event.target.value);

});


// Initialize application
const today = new Date();

document.querySelector(".today-label").textContent =
    today.toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "short",
        year: "numeric"
    });

document.querySelector(".date-badge").textContent =
    today.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });

updateRole("admin");
renderModule("home");


// MOBILE SIDEBAR CONTROLS

const mobileMenuButton = document.getElementById("mobile-menu-btn");
const sidebarOverlay = document.getElementById("sidebar-overlay");

function closeMobileSidebar() {
    document.body.classList.remove("sidebar-open");
}

mobileMenuButton.addEventListener("click", () => {
    document.body.classList.toggle("sidebar-open");
});

sidebarOverlay.addEventListener("click", closeMobileSidebar);

navLinks.forEach(link => {
    link.addEventListener("click", closeMobileSidebar);
});

// DESIGN SYSTEM MOBILE NAVIGATION

const designSystemLink = document.querySelector(".design-system-link");

if (designSystemLink) {
    designSystemLink.addEventListener("click", closeMobileSidebar);
}