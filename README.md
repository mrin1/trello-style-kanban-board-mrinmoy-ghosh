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

---
## 🛠️ Tech Stack & Architecture

This application leverages a modern, highly scalable tech stack:

* **Framework:** Next.js (App Router)
* **Language:** TypeScript
* **State Management:** Zustand (Decoupled, global client state for modal control and optimistic UI updates)
* **Styling:** Tailwind CSS (Custom glassmorphism, dark-theme aesthetics, and dynamic conditional styling)
* **Database & Backend:** Supabase (PostgreSQL with strict Row Level Security policies)
* **Authentication:** Supabase Auth (JWT securely stored in cookies for Next.js Middleware route protection)
* **Real-time Engine:** Supabase WebSockets (`supabase.channel` for live Postgres changes)
* **Icons & Notifications:** Lucide React, Sonner (Toasts)

---

## 🗺️ Application Flow & How to Use

The application is designed with a seamless, intuitive user journey:

1. **Authentication & Onboarding:** * Users land on the authentication screen to Sign Up or Log In. 
   * *Architecture Note:* Upon successful login, a secure JWT cookie is generated. Next.js Middleware intercepts all requests to `/dashboard` to ensure only authenticated users can access the workspace.
2. **The Dashboard (Workspace):**
   * Users are greeted with a personalized dashboard displaying all their active boards.
   * A dynamic **Goal Tracker** calculates a real-time progress bar for each board based on the ratio of completed tasks to total tasks.
   * Users can create, rename, or delete project boards via global modals.
3. **The Real-Time Kanban Canvas:**
   * Clicking a board opens the interactive Kanban canvas with three standard columns: `TODO`, `IN_PROGRESS`, and `DONE`.
   * **Task Management:** Users can click the "+" button on any column to create a task.
   * **Due Dates:** The task creation modal utilizes a native HTML5 calendar picker. If a task's due date passes the current date, the UI dynamically renders a red "Overdue" badge on the task card.
   * **Drag and Drop:** Users can grab a task card and smoothly drag it across columns. This utilizes lightweight, native HTML5 Drag and Drop APIs rather than heavy external libraries to ensure maximum performance.
   * **Real-Time Sync:** Moving a card triggers a Supabase database update. A WebSocket channel listens for these changes and instantly syncs the UI across all active browser sessions.
4. **Collaboration & Security:**
   * Click the **Invite** button at the top of the board to open the Team Directory. 
   * Users can invite colleagues via email, demonstrating an understanding of relational database structures and Role-Based Access controls.

---
