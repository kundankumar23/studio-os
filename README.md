# StudioOS — Five Apps, One Home

StudioOS is a unified workspace designed for creative studios. It brings Projects, Clients, Finance, Hiring, and Sales together in one consistent interface, reducing the need to switch between multiple tools.

## Features

### 1. Unified Workspace
- **Home:** Displays important updates, pending tasks, outstanding invoices, active projects, and recent client messages.
- **Projects:** Workspace section for managing projects and related activities.
- **Clients:** Client overview with project progress, pending responsibilities, and recent communication.
- **Finance:** Workspace section for tracking invoices and payments.
- **Hiring:** Workspace section for recruitment activities.
- **Sales:** Workspace section for leads and sales opportunities.

### 2. Role-Based Navigation

StudioOS supports three workspace roles:

| Role | Accessible Modules |
|---|---|
| Admin | Home, Projects, Clients, Finance, Hiring, Sales |
| Editor | Home, Projects, Clients |
| Finance Member | Home, Clients, Finance |

Navigation automatically adapts according to the selected role.

### 3. Before the Client Call

The client page brings important information together in one place:

- Client profile and contact details.
- Active projects and their progress.
- Pending invoices and client value.
- Items waiting on the client.
- Items waiting on the studio.
- Latest client message displayed at the top without scrolling.

### 4. Design System

A separate design system page documents the reusable visual language of StudioOS.

It includes:
- Color palette and design tokens.
- Typography scale.
- Consistent spacing system.
- Reusable buttons.
- Input fields.
- Status tags.
- Cards.
- Tabs.
- Table styles.
- Empty states.
- Alert components.

### 5. Responsive Design
- Fixed desktop sidebar.
- Mobile slide-out navigation.
- Responsive dashboard layouts.
- Consistent interface across screen sizes.

## Tech Stack

- HTML5
- CSS3
- JavaScript
- Git and GitHub
- Vercel (Deployment)

## Project Structure

```text
studio-os/
│
├── index.html
│
├── pages/
│   └── design-system.html
│
├── css/
│   ├── variables.css
│   ├── base.css
│   ├── components.css
│   ├── layout.css
│   └── pages.css
│
├── js/
│   ├── app.js
│   ├── navigation.js
│   └── data.js
│
├── assets/
│
└── README.md
```

## Run Locally

1. Clone the repository:

```bash
git clone https://github.com/kundankumar23/studio-os.git
```

2. Open the project folder in VS Code.
3. Open `index.html` using the Live Server extension.
4. Navigate through the workspace and switch between Admin, Editor, and Finance Member roles.

## Sample Data

StudioOS uses sample data to demonstrate workspace functionality, including projects, clients, invoices, tasks, recruitment activities, sales leads, and client communication.

The application is a frontend prototype. Some workspace modules currently display placeholder screens.

## AI Usage Note

AI tools were used during development for implementation guidance, debugging, responsive design improvements, CSS refinement, and documentation.

AI assistance was used to improve the development process. The project structure, code integration, design decisions, and final implementation were reviewed and tested during development.

## Project Links

- **GitHub Repository:** https://github.com/kundankumar23/studio-os.git
- **Live Application:** https://kundankumar23.github.io/studio-os/#home

---

**Part 2 — Five Apps, One Home**  
Built as a Frontend Developer Internship Assignment.