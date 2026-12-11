# Plan: Meeting room overflow, scheduling, and invites

## Screens and components
- Constrain the active meeting room to the available dashboard viewport and keep overflowing chat content scrollable inside its panel.
- Add a schedule form and a persistent list of locally scheduled meetings with join, invite, and cancel actions.
- Add an invite composer that shares/copies a browser URL and can open a pre-addressed email draft.
- Make generated `/workspace?meeting=...` links open the Meetings view with the join code populated.

## Files to touch
- `src/App/Dashboard/VideoMeeting/VideoMeeting.tsx`
- `src/App/Dashboard/VideoMeeting/meetingStorage.ts` (local schedule persistence and invite URL helpers)
- `src/App/Dashboard/VideoMeeting/meetingStats.tsx`
- `src/App/Dashboard/VideoMeeting/VideoMeeting.test.tsx`
- `src/App/Dashboard/Dashboard.tsx` (select Meetings when a meeting query parameter is present)

## Mock-data integration points
- Scheduled meetings persist in browser `localStorage` only; no server or cross-device synchronization.
- Invitation email uses the user's email client (`mailto:`); the browser cannot send email in the background without a backend.
- Native Web Share and clipboard APIs are used when available; the invite URL and code remain visible as fallbacks.
- Joining by invitation link enters the existing client-only meeting flow and does not establish remote media or signaling.

## Design decisions
- Keep the existing Vasto visual language and the current user-edited overflow classes in `Dashboard.tsx` and `VideoMeeting.tsx`; only refine height/min-height and scrolling constraints.
- Use a viewport-constrained flex layout with `min-h-0` on nested areas; keep the chat history as the primary internal scroll region.
- Schedule with a title and future local date/time; validate input, persist entries, and surface storage errors.
- Provide copy/share/email actions for scheduled and active meetings. Use `mailto:` so the user explicitly sends the invite.
- Add component tests for room sizing classes, scheduling persistence/validation, invite URL/email behavior, and query-param join setup.

## Open questions / confirmation
- Approved on 2026-12-11: local schedule persistence, native share, copy link, and user-sent email draft.
- JSX location confirmed: `src/App/Dashboard/VideoMeeting/`.
- Preserve all existing unrelated and user-edited worktree changes; do not modify backend files.

## Investigation evidence
- Browser inspection at 1365×768 showed the dashboard content viewport was 676px tall while the active meeting section expanded to 893px, causing document scroll and clipping. The active meeting section/grid and nested cards need explicit constrained sizing and `min-h-0`.

## Completion
- Constrained the active meeting room to the dashboard's available height and retained internal scrolling for meeting content. On a full browser reload at 1293×700, the document remained 1293×700 and the meeting room's client and scroll heights both measured 608px.
- Implemented local schedule persistence, scheduled-meeting join/invite/cancel actions, share/copy links, and a user-sent `mailto:` invitation.
- Verified in-browser that schedules persist after page navigation, copied invites report success, an email draft contains the recipient and invite URL, and opening an invite URL prepopulates the join code.
- Automated verification: `npm test` passed (11 tests); targeted Oxlint passed. `npx vite build` is also run independently of the TypeScript check. The full `npm run build` remains blocked by the pre-existing unused `Login` declaration in `src/App/index.tsx:41`.
