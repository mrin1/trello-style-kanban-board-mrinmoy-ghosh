This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

# 🚀 CrossX Media - Kanban Workspace

A modern real-time Kanban project management application built with Next.js, TypeScript, Supabase, and Tailwind CSS. Users can create boards, manage tasks, collaborate with team members, and track project progress in real time.

---

# 🔗 Project Links

**Live Deployment (Vercel):** https://trello-style-kanban-board-mrinmoy-g.vercel.app/

---

# ✨ Features

- Secure User Authentication (Sign Up / Login)
- Protected Dashboard using Next.js Middleware
- Create, Rename, and Delete Project Boards
- Real-Time Kanban Workspace
- Drag & Drop Task Management
- Task Due Date Tracking with Overdue Indicators
- Goal Progress Tracking
- Team Collaboration & User Invitations
- Real-Time Synchronization using Supabase Realtime
- Responsive Modern UI
- Dark Theme Design

---

# 🛠️ Technologies Used

### Frontend

- Next.js (App Router)
- TypeScript
- React
- Tailwind CSS

### State Management

- Zustand

### Backend & Database

- Supabase
- PostgreSQL

### Authentication

- Supabase Auth

### Real-Time Communication

- Supabase Realtime Channels (WebSockets)

### UI Utilities

- Lucide React
- Sonner

---

# 📦 Project Setup Instructions

## 1. Clone the Repository

```bash
git clone <your-github-repository-url>
cd <project-folder-name>
```

## 2. Install Dependencies

```bash
npm install
```

## 3. Create Environment Variables

Create a file named:

```bash
.env.local
```

Since `.env.local` is included in `.gitignore`, it is not available in the repository and must be created manually.

Add the following variables:

```env
NEXT_PUBLIC_SUPERBASE_URL = "https://dibrhbsdaqquzalsckns.supabase.co"
NEXT_PUBLIC_SUPERBASE_ANON_KEY = "sb_publishable_ui3Dl1r--f9cT9ks7yEadg_JAhiDaAW"
RESEND_API_KEY = "re_ScGpNEUd_3EXJ5CFUEGb22gKssMGeGT61"


You can find these values inside:

Supabase Dashboard → Project Settings → API

---

## 4. Run the Development Server

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

in your browser.

---

## 5. Build for Production

```bash
npm run build
```

## 6. Start Production Server

```bash
npm start
```

---

# 🗺️ Application Flow

## Authentication

- Users can Sign Up or Log In.
- Authenticated users are redirected to the dashboard.
- Protected routes are secured using Next.js Middleware and Supabase authentication.

## Dashboard

- View all project boards.
- Create, rename, and delete boards.
- Track project completion using the Goal Tracker progress bar.

## Kanban Workspace

Each board contains:

- TODO
- IN_PROGRESS
- DONE

Users can:

- Create tasks
- Move tasks between columns using drag-and-drop
- Track task deadlines
- View overdue task indicators

## Real-Time Updates

- Changes are instantly synchronized across active sessions.
- Powered by Supabase Realtime WebSocket channels.

## Collaboration

- Invite team members using email.
- Shared board access supports collaborative task management.

---

# 🤖 AI Tools Used During Development

The following AI tools were used to assist with development tasks such as code suggestions, debugging assistance, documentation improvements, and development guidance:

- Google Gemini

AI tools were used as development assistants. All application architecture, implementation, testing, and final integration were completed and reviewed by the developer.

---

# ⚠️ Assumptions & Limitations

- Users must provide valid email credentials for authentication.
- Internet connectivity is required for real-time synchronization.
- Team invitation functionality depends on valid user email addresses.
- The application currently uses three fixed Kanban columns:
  - TODO
  - IN_PROGRESS
  - DONE

- Supabase project credentials must be configured correctly in `.env.local`.
- Real-time updates depend on Supabase Realtime services being available.

---
