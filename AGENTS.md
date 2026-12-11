# Agent Guidelines

## Project overview

This repository is the React + TypeScript + Vite dashboard frontend for Vasto Workspace. Dashboard screens are based on the images and wireframes in `Design/`.

## Ownership and scope

The human developer owns all backend integration, authentication (including the existing "Continue With Vasto" OAuth flow), dynamic data fetching and parsing, cookies, and session management. Agents own UI/UX implementation only.

### Hard prohibitions

- Do not add backend code, `/api` calls, `fetch`, Axios, or change proxy settings.
- Do not change authentication code or OAuth, token, or session handling.
- Do not use cookies.
- Do not add fetching or API-driven state or data.
- Never delete, rewrite, or revert existing working code; extend it instead.

### Allowed work

- Build and refine UI based on the images and wireframes in `Design/`.
- Improve or customise a design when it is unclear, incomplete, or has weak UI/UX, provided the result matches the existing design language (see Design customisation policy).
- Use hard-coded mock data in components or a local mock-data file.
- Mark mock data integration points with `// TODO: Replace with real data from backend`.
- Use React hooks only for UI concerns such as view switching, modals, tabs, form fields, and animation.
- Implement dashboard component switching with React state and/or React Router for UI flow only.
- Follow the existing styling approach and visual language in `Design/`.

## Shared components

Reusable dashboard components belong in `src/App/Components/`. The content-agnostic `BottomSheet` component lives there and is mounted once at the dashboard layout level so it can be used from any dashboard tab. Its parent controls open state and injects content.

Page-specific dashboard components may be colocated under that screen's folder (for example, `HomePage/components/`); components shared across screens remain in `src/App/Components/`.

## Component tests

Use Vitest with jsdom and React Testing Library for client-side component tests. Mock browser-only APIs such as media devices; tests must not require a backend or physical device. Run the suite with `npm test`.

## Planning and prompt documentation

Every task must begin with a written plan. Do not write implementation code before the plan exists.

1. **Save the plan** to the `plan/` folder at the project root, for future reference.
   - Path: `plan/YYYY-MM-DD-<short-task-name>-plan.md`
   - The plan must list: screens and components to change or create, files to touch, mock-data integration points, design decisions, and any open questions.
2. **Save the prompt** that drove the task, verbatim, so the request and its plan stay linked.
   - Path: `plan/prompts/YYYY-MM-DD-<short-task-name>-prompt.md`
3. **Update the plan** as scope changes. Never delete or overwrite past plans; add a revision note instead.
4. **Keep this guidelines file current.** Whenever a new convention, folder, component, workflow, or decision is established, update this agent guidelines file in the same change.

## Design customisation policy

- The images and wireframes in `Design/` are the source of truth.
- You are free to customise or improve the original design when needed (e.g. unclear layout, weak UI/UX, missing states).
- Always **ask the human developer first** and get confirmation before departing from the design.
- Any customisation **must match the existing design language** of the project: colour palette, typography, spacing, border radii, shadows, iconography, and existing component patterns. Never introduce a competing design system.
- Document the customisation and its rationale in the task plan.

## Before you start

1. Inspect existing files and worktree changes, then extend the current implementation; do not replace or revert working code.
2. List the screens and components you plan to change or create.
3. Write the plan, save it to `plan/`, and save the prompt to `plan/prompts/`.
4. Confirm the plan with the human developer before writing code.
5. Ask for the path/directory where the JSX components should be saved.
6. Update this agent guidelines file whenever new conventions or decisions are established.