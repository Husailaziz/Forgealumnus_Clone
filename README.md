# Forge Alumnus Student Dashboard Clone

A responsive React + TypeScript + Vite web application cloning the Forge Alumnus Student Dashboard, Student Hub tools, Authentication flows, and Public Main Menu pages.

## Tech Stack

- **React 18** & **TypeScript**
- **Vite** (`vite`, `@vitejs/plugin-react`)
- **Bootstrap 5** (`bootstrap`)
- **Lucide Icons** (`lucide-react`)

## Features

- **Student Dashboard (`MAIN MENU`)**:
  - **Dashboard Overview**: Mentor selection card, Profile Completion gauge, Invite Friends referral card, student identity bar, 6 KPI stat cards (`Courses`, `Events`, `Career Opportunities`, `Associates`, `Ambassador`, `Advisor`), and searchable/sortable **Important Dates** table (`Todays Appointments`, `All Appointments`, `Registered Events`).
  - **Events & College Events**: 4-column Grid View, List View, and Attended Events view with event picture frames, category filters, search, registration/check-in, and a dedicated **Event Details** page (`Date`, `Time`, `Venue`, `Price`, `Total Seat`, `Remaining Seat`, and `Upcoming Sessions`).
  - **My Activity** & **Leaderboard**.
- **Student Hub (`STUDENT HUB`)**:
  - **Resume Builder**: Multi-tab editor (`Personal`, `Education`, `Experience`, `Projects`, `Skills`, `Awards`), auto-generated summary, `Forge Modern` / `Classic ATS` templates, HTML download, and print-ready PDF export.
  - **Portfolio Builder**: Real-time portfolio editor (`Hero & About`, `Projects`, `Experience`, `Skills & Theme`), theme color/layout switcher, live browser preview, URL copy, and standalone `.html` export.
  - **Compiler**, **Courses**, **Higher Education**, **Appointments**, **My Calendar**, **Career Hub**, **College Career Hub**, and **Entrepreneurship**.
- **Authentication & Public Pages**:
  - Student Login, Student Register, Forgot Password, and public Main Menu views (`Home`, `Student`, `University/Institute`, `Corporate`, and `Contact`).
- **UX & Persistence**:
  - Light/Dark theme toggle, mobile-responsive collapsible sidebar, topbar quick actions, floating support & assistant popovers, and `localStorage` state persistence.

## Project Structure

```text
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── src/
    ├── App.tsx
    ├── main.tsx
    ├── types.ts
    ├── styles/
    │   └── forge.css
    ├── data/
    │   ├── mockData.ts
    │   └── publicSiteData.ts
    └── components/
        ├── AccountSections.tsx
        ├── AuthPages.tsx
        ├── CareerSections.tsx
        ├── DashboardLayout.tsx
        ├── ForgeLogo.tsx
        ├── OverviewSection.tsx
        ├── PortfolioBuilderSection.tsx
        ├── PublicPages.tsx
        ├── ResumeBuilderSection.tsx
        └── StudentHubSections.tsx
```

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Type-check and build for production
npm run build

# Preview production build
npm run preview
```

## Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit: Forge Alumnus Student Dashboard clone"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```
