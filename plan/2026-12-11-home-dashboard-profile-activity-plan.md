# Plan: Improve the Home dashboard

## Screens and components
- Refine the authenticated dashboard Home screen to use a responsive profile/welcome card and a typed recent-activity section.
- Extract `UserProfileCard` and `RecentActivityItem` under the requested `HomePage/components/` directory.
- Keep existing quick actions wired to the dashboard's currently supported views and sheets.

## Files to touch
- `src/App/Dashboard/HomePage/Home.tsx`
- `src/App/Dashboard/HomePage/components/UserProfileCard.tsx` (new)
- `src/App/Dashboard/HomePage/components/RecentActivityItem.tsx` (new)
- `src/App/Dashboard/HomePage/Home.test.tsx` (new or existing test file, if present)
- `AGENTS.md` (document page-specific component colocation)
- `plan/2026-12-11-home-dashboard-profile-activity-plan.md`
- `plan/prompts/2026-12-11-home-dashboard-profile-activity-prompt.md`

## Data and integration points
- Inspection found no activity service/hook or recent-activity endpoint in `src/`.
- The Dashboard does not receive authenticated user identity or profile-image props. The existing static image/name are not a logged-in profile source.
- Project rules prohibit adding API calls, fetching, auth/session changes, cookies, or API-driven state. This plan therefore does not implement backend activity retrieval or modify auth code.
- The UI must not invent recent-activity records. Without an existing data source, show the honest empty state and leave a `TODO` for the backend owner to supply a typed activity source. Render actor/avatar data only when supplied.
- Profile card can display supplied profile props and fall back safely when missing; the actual current user cannot be shown until an existing owner-provided identity source is exposed.
- No Profile or Activity route/view exists in the current `WorkspaceView`. Do not add dead links or invent destination routes in this Home-only change.

## Design decisions
- Match the existing Vasto dark glass panels, typography, spacing, and responsive Tailwind patterns in `Home.tsx`.
- Keep existing quick-action behavior; add accessible labels and clear keyboard focus where needed.
- Include empty/loading/error presentation only where the current client-side component can represent a real state. Do not simulate a network request or pretend backend data is available.
- Use typed component props and a local relative-time formatter only if an existing date utility is unavailable; add no dependencies.

## Open questions
- Approved by the user for the UI-only portion; JSX component directory confirmed as `src/App/Dashboard/HomePage/components/`.
- Live logged-in identity, actual recent activity, and Profile/Activity navigation remain blocked on owner-provided data and destinations; they cannot be implemented under the current no-backend/no-fetch project rules.

## Scope revision
- The user approved proceeding without backend integration. Build the client-side presentation and typed integration points only; do not add requests, API-driven state, or fabricated user/activity data.
- The requested page-specific component directory introduces a component-colocation convention; document that feature-specific components may live with their screen while cross-screen shared components remain in `src/App/Components/`.

## Verification
- Add focused component tests for welcome-time ranges, avatar fallback, activity empty/populated rendering, and keyboard-accessible existing actions.
- Run the repository's targeted lint and Vitest checks. A full build may still surface the pre-existing unused `Login` declaration in `src/App/index.tsx`.

## Completion
- Added a responsive time-aware welcome/profile card, avatar fallback, typed activity feed states/items, action icons, relative timestamps, and working navigation for destinations supported by `WorkspaceView`.
- Removed hard-coded dashboard counts and sample activity. The default feed is an honest empty state; no backend fetch or fabricated records were added.
- Preserved existing Home quick actions, including project creation and file upload sheets. Documented that screen-specific components can be colocated in `AGENTS.md`.
- Verification passed: `npm test` (17 tests), targeted Oxlint, `npx vite build`, and `git diff --check`. The full `npm run build` remains blocked only by the pre-existing unused `Login` declaration at `src/App/index.tsx:41`.
- `[DEFERRED-VERIFY]` Browser visual verification was not run because the required Interceptor verifier is unavailable in this session. Live profile/activity data and Profile/Activity routes also remain deferred until their owner-managed sources/destinations exist.
