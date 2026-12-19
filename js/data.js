const workspaceModules = {
    home: {
        title: "Home",
        description: "Your studio overview and daily priorities.",
        icon: "⌂"
    },

    projects: {
        title: "Projects",
        description: "Manage projects, tasks, deadlines and progress.",
        icon: "▦"
    },

    clients: {
        title: "Clients",
        description: "Manage client relationships and communication.",
        icon: "♧"
    },

    finance: {
        title: "Finance",
        description: "Track invoices, payments and expenses.",
        icon: "₹"
    },

    hiring: {
        title: "Hiring",
        description: "Manage candidates, interviews and recruitment.",
        icon: "♙"
    },

    sales: {
        title: "Sales",
        description: "Track leads, deals and sales opportunities.",
        icon: "↗"
    }
};

const roleAccess = {
    admin: {
        label: "Administrator",
        description: "Access to all workspace modules.",
        modules: ["home", "projects", "clients", "finance", "hiring", "sales"]
    },

    editor: {
        label: "Editor",
        description: "Access to Projects and Clients only.",
        modules: ["home", "projects", "clients"]
    },

    finance: {
        label: "Finance Member",
        description: "Access to Finance and Clients.",
        modules: ["home", "clients", "finance"]
    }
};
