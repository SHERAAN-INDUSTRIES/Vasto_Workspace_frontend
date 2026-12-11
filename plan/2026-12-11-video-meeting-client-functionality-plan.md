# Plan: Video meeting client functionality

## Screens and components
- Extend the Video Meetings dashboard screen with a client-only active meeting experience.
- Add a media/state hook for local camera, microphone, screen share, timer, and teardown.
- Render mock participants, local video preview, call controls, and an in-memory meeting chat.
- Preserve existing dashboard styling and keep the existing device test and summary present outside an active call.

## Files to touch
- `src/App/Dashboard/VideoMeeting/VideoMeeting.tsx`
- `src/App/Dashboard/VideoMeeting/useMeetingMedia.ts` (new)
- `src/App/Dashboard/VideoMeeting/VideoMeeting.test.tsx` (new)
- `src/App/Dashboard/VideoMeeting/meetingStats.tsx`
- `src/App/Dashboard/DashboardViews.tsx` (remove the no-longer-used meeting-sheet callback)
- `vite.config.ts` (test environment only)
- `package.json` and the existing package lockfile (test script and test dependencies)
- `AGENTS.md` (document the newly established component-test workflow)

## Mock-data integration points
- Participant tiles and meeting details are local mock data only.
- Meeting chat remains in component state and is not persisted.
- No backend, network, signaling, or API integration will be added.

## Design decisions
- Request camera and microphone permission only after a user starts/joins a meeting.
- Attach the acquired stream to a local `<video>` element; mute/unmute and camera controls toggle their corresponding media tracks.
- Screen sharing uses `getDisplayMedia` when available and falls back to a visible unsupported/error state.
- If permissions fail, show an actionable error while keeping the local meeting controls and leave flow usable.
- Use a responsive video-stage/control/chat layout that follows existing dashboard tokens and components.
- Create and join actions will enter the local meeting flow; meeting codes and titles are local-only.
- Add focused React component tests with mocked browser media APIs. The repo currently has no test script or test framework.

## Open questions / confirmation
- Approved by the principal on 2026-12-11.
- JSX component location confirmed: `src/App/Dashboard/VideoMeeting/`.
- The principal requested a test-first loop. Keep only the minimal runnable test suite required for the requested test deliverable; do not retain temporary helper scripts.

## Completion
- Implemented local meeting setup, media controls, participant mock tiles, timer, and in-memory meeting chat.
- Added mocked-media component tests; `npm test` passes (7 tests), targeted Oxlint passes, and `npx vite build` succeeds.
- `npm run build` remains blocked only by the existing unused `Login` declaration in `src/App/index.tsx`; that unrelated file was not changed.
