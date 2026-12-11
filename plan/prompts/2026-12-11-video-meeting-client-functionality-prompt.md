# Generated Prompt for Core Pilot

---

**Task:** Implement full frontend functionality for the `VideoMeeting` component in `src/App/Dashboard/VideoMeeting`

**Context & Constraints:**
- This is a **frontend-only** task. Do **NOT** add, modify, or depend on any backend code, APIs, servers, or network calls that require a backend.
- Focus exclusively on making the existing `VideoMeeting` component fully functional on the client side.
- Preserve the existing project structure, styling conventions, and state management patterns.

**Requirements:**

1. **Video Functionality**
   - The video must open and display properly (use browser-native APIs such as `navigator.mediaDevices.getUserMedia` for camera/mic, or a mock/simulated stream if a real device isn't available).
   - Include working local video preview, play/pause, mute/unmute, and camera on/off controls.
   - Handle permission prompts and permission-denied states gracefully with user-facing feedback.

2. **Meeting Controls (all client-side)**
   - Join / Leave meeting buttons that update UI state.
   - Toggle mic, toggle camera, share screen (using `getDisplayMedia` if feasible), and end call.
   - Participant list / tiles rendered from local state (mock data is fine).
   - Chat panel with local message state (no backend persistence needed).
   - Any timer, status indicator, or connection UI should update based on local state only.

3. **State & UX**
   - All interactive elements must actually work (click handlers wired up, state updates reflected in UI).
   - Loading, empty, and error states handled.
   - Responsive layout and no console errors.

4. **Tests**
   - Ensure existing tests pass.
   - Add or update unit/component tests (e.g., React Testing Library) covering: rendering, toggles, join/leave flow, and video element presence.
   - Mock browser media APIs (`getUserMedia`, `getDisplayMedia`) in tests so they run headless without a real device.
   - Verify `npm test` (or the project's test command) runs cleanly.

**Deliverables:**
- Updated `src/App/Dashboard/VideoMeeting` files with working frontend logic.
- Passing tests with appropriate mocks for media APIs.
- A brief summary of what was changed and how to verify it manually.

**Do NOT:**
- Add backend endpoints, WebSocket servers, or database code.
- Introduce dependencies that require a server.
- Break existing unrelated components or tests.

---

Want me to tailor this further (e.g., specify React/Next.js, add a particular testing framework, or include WebRTC peer-to-peer mock signaling)?
