Here's a detailed, copy-paste-ready prompt for GitHub Copilot to update your `Home.tsx`:

---

## 🎯 Prompt for Copilot — `src/App/Dashboard/HomePage/Home.tsx`

**Context:**
You are working on the `Home.tsx` component located at `src/App/Dashboard/HomePage/Home.tsx`. This is the landing page of the authenticated dashboard. Currently, it either renders placeholder/static content or is incomplete. I need you to refactor and enhance it into a fully functional, production-ready home screen that reflects real user data, real recent activity, and fully working navigation.

**Objective:**
Rewrite/update `Home.tsx` so it delivers:

### 1. 👤 User Profile Overview Card (Top of Page)
- Display the **logged-in user's profile image** (avatar). Use a fallback avatar (initials or default icon) if `profileImg` is missing or fails to load.
- Display the **user's full name** prominently.
- Display a **dynamic welcoming message** that changes based on the current time of day:
  - `"Good morning, {firstName} 👋"` (before 12:00)
  - `"Good afternoon, {firstName} 👋"` (12:00–17:59)
  - `"Good evening, {firstName} 👋"` (18:00+)
- Include a subtle sub-message such as *"Here's what's happening in your workspace today."*
- Card should be responsive, use the project's existing design system (Tailwind / MUI / styled-components — match whatever is already used in the repo), and follow existing theme tokens.

### 2. 🔄 Real Recent Actions / Recent Activity Section
- Replace any hardcoded/mock activity with **real data fetched from the backend API**.
- Identify the existing API service/hook for activity (e.g., `useRecentActivity`, `activityService`, `/api/activity/recent`) already used elsewhere in the project — reuse it rather than creating a new one. If none exists, create a hook `useRecentActions()` that fetches from the appropriate endpoint.
- Render each recent action with:
  - **Action icon** (mapped per action type: create, update, delete, login, upload, comment, etc.)
  - **Action description** (e.g., "Updated project Alpha", "Uploaded report.pdf")
  - **Relative timestamp** (e.g., "2 minutes ago", "Yesterday at 3:14 PM") using the project's existing date utility if available (e.g., `date-fns`, `dayjs`).
  - **Actor avatar/name** if the activity is not strictly the current user's own.
- Provide **loading skeletons**, an **empty state** ("No recent activity yet — your actions will appear here."), and an **error state** with a retry button.
- Show the **latest 5–8 items**, with a "View all activity" link that navigates to the full activity page (if it exists in the router).

### 3. 🧭 Fully Working Navigation & Interactivity
- Every button, card, link, and shortcut on the Home tab must be **functional**:
  - Profile card → navigate to `/dashboard/profile` (or the equivalent profile route).
  - Activity items → navigate to the related entity (project, file, user, etc.) using the existing router.
  - "View all" link → navigates to `/dashboard/activity` (or the equivalent).
  - Any quick-action buttons (e.g., "New Project", "Upload", "Invite Team") → trigger the correct route or modal.
- Use the project's router (`react-router-dom`, Next.js `Link`, etc.) — **do not** use `<a href>` for internal navigation.
- Make the entire Home tab keyboard-accessible and give all interactive elements proper `aria-label`s.

### 4. 🏗 Code Quality Requirements
- **TypeScript**: Strongly type all props, hooks, and API response shapes. Avoid `any`.
- **State management**: Use the project's existing pattern (React Query / SWR / Redux / Context) — do not introduce a new data-fetching library.
- **Loading & error handling**: Show skeleton loaders while fetching; show a friendly error message with a retry option on failure.
- **Reusability**: Extract the profile card and activity item into their own subcomponents (e.g., `UserProfileCard.tsx`, `RecentActivityItem.tsx`) inside `src/App/Dashboard/HomePage/components/`.
- **Styling**: Match the existing design system, spacing, and color tokens. Ensure full responsiveness (mobile, tablet, desktop).
- **No regressions**: Do not break any existing imports, exports, or route definitions.
- **Clean code**: Follow ESLint/Prettier rules already configured in the repo. No unused imports, no `console.log`.

### 5. ✅ Acceptance Criteria (Definition of Done)
- [ ] Logged-in user's profile image + name render on the Home tab.
- [ ] Welcome message is time-aware and personalized.
- [ ] Recent actions are fetched from the backend and reflect **actual** user activity (not mock data).
- [ ] All navigational elements (profile, activity items, view-all, quick actions) route correctly.
- [ ] Loading, empty, and error states are handled gracefully.
- [ ] Component is fully responsive and accessible.
- [ ] TypeScript compiles with no errors; ESLint passes.
- [ ] No hardcoded mock data remains in the final file.

**Additional notes for Copilot:**
- First, inspect the project structure (`src/App/Dashboard/` and any `services/`, `hooks/`, `api/` folders) to understand existing conventions before generating code.
- Reuse existing utility functions (date formatting, avatar rendering, auth context) instead of reinventing them.
- If any API endpoint, hook, or route is missing and required for this feature, list it in a comment at the top of the file with `// TODO:` so I can implement it.

---

> `@workspace Update the file src/App/Dashboard/HomePage/Home.tsx based on the following requirements. First read the surrounding files to match existing patterns.`



<tagged_files>
* /home/promise-x/Desktop/Projects/Vasto/Vasto_Workspace_frontend/src/App/Dashboard/HomePage/Home.tsx (85 lines)
</tagged_files>
