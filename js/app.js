
const navLinks = document.querySelectorAll(".nav-link");
const roleSelector = document.getElementById("role-selector");

const pageTitle = document.getElementById("page-title");
const pageDescription = document.getElementById("page-description");
const pageBreadcrumb = document.getElementById("page-breadcrumb");
const moduleContent = document.getElementById("module-content");

const roleDescription = document.getElementById("role-description");
const userRole = document.getElementById("user-role");

let currentModule = "home";


function renderModule(moduleName) {

    const module = workspaceModules[moduleName];

    if (!module) return;

    currentModule = moduleName;

    // Update active navigation
    navLinks.forEach(link => {
        link.classList.toggle(
            "active",
            link.dataset.module === moduleName
        );
    });

    // Update page information
    pageTitle.textContent =
        moduleName === "home" ? "Good morning, Alex." : module.title;

    pageDescription.textContent = module.description;
    pageBreadcrumb.textContent = module.title;

    // Update placeholder
    moduleContent.innerHTML = `
        <div class="placeholder-icon">${module.icon}</div>

        <h2>${module.title}</h2>

        <p>
            ${module.description}
        </p>

        <span class="status status-info">
            Module selected
        </span>
    `;

    // Update URL hash
    history.replaceState(null, "", `#${moduleName}`);
}


// Role-based navigation
function updateRole(roleName) {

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
