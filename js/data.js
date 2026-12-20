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

const dashboardData = {
  stats: [
    { label: "Active Projects", value: 12, detail: "Across 5 clients" },
    { label: "Pending Tasks", value: 18, detail: "6 due today" },
    { label: "Outstanding Invoices", value: 5, detail: "₹84,500 pending" },
    { label: "Open Leads", value: 8, detail: "3 new this week" }
  ],

  attention: [
    {
      title: "Homepage redesign",
      client: "Acme Studio",
      module: "Projects",
      status: "Overdue",
      priority: "danger",
      detail: "Landing page approval is overdue by 2 days."
    },
    {
      title: "Brand assets required",
      client: "Northstar Co.",
      module: "Clients",
      status: "Waiting on client",
      priority: "warning",
      detail: "Logo files are still pending from the client."
    },
    {
      title: "Invoice #INV-204",
      client: "Bright Labs",
      module: "Finance",
      status: "Payment pending",
      priority: "warning",
      detail: "₹24,500 payment is awaiting confirmation."
    },
    {
      title: "Shortlist candidates",
      client: "Internal",
      module: "Hiring",
      status: "Due today",
      priority: "info",
      detail: "3 candidates need to be reviewed."
    },
    {
        title: "Send revised proposal",
        client: "Bright Labs",
        module: "Projects",
        status: "Waiting on us",
        priority: "info",
        detail: "Our team needs to send the updated proposal."
    },

  ],

  messages: [
    {
      client: "Acme Studio",
      sender: "Olivia Martin",
      message: "The updated homepage looks good. Can we make one small change to the hero section?",
      time: "10:42 AM"
    },
    {
      client: "Northstar Co.",
      sender: "James Wilson",
      message: "We'll share the final brand assets by tomorrow.",
      time: "Yesterday"
    }
  ]
};


const clientCallData = {
    name: "Acme Studio",
    contact: "Olivia Martin",
    email: "olivia@acmestudio.com",
    status: "Active Client",
    since: "March 2026",

    overview: {
        activeProjects: 3,
        pendingInvoices: 1,
        totalValue: "₹1,25,000"
    },

    projects: [
        {
            name: "Homepage redesign",
            progress: 75,
            status: "In progress"
        },
        {
            name: "Brand identity",
            progress: 100,
            status: "Completed"
        },
        {
            name: "Mobile application",
            progress: 40,
            status: "In progress"
        }
    ],

    waitingOnClient: [
        "Final approval for homepage design",
        "Mobile app content and images"
    ],

    waitingOnUs: [
        "Apply final homepage revisions",
        "Share mobile app prototype"
    ],

    lastMessage: {
        sender: "Olivia Martin",
        time: "Today, 10:42 AM",
        message: "The updated homepage looks good. Can we make one small change to the hero section?"
    }
};
