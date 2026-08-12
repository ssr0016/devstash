# Feature: Dashboard UI Phase 1

**From build-plan:** feature 1
**Status:** complete

## Goal

Establish the UI foundation for DevStash before database and authentication work.
The feature initializes shadcn/ui, ports the approved dark design tokens into the
app, and provides a responsive `/dashboard` shell with a display-only top bar and
clearly labeled sidebar and main placeholders.

## Design reference

- `prototypes/theme.css` - source of truth for colors, type, spacing, borders,
  and dark surfaces.
- `prototypes/dashboard.html` - interactive layout reference for the dashboard.
- `blueprint/reference/dashboard-ui-main.png` - original visual reference.

## In scope

- Initialize shadcn/ui for the existing Next.js 16, React 19, and Tailwind CSS 4
  app.
- Install only the shadcn `Button` and `Input` components needed by this phase.
- Port the approved prototype tokens into `app/globals.css` and make dark mode
  the default document appearance.
- Update DevStash document metadata.
- Add a `/dashboard` route with a persistent desktop shell.
- Add a top bar containing display-only search input, New Collection button, and
  New Item button.
- Add the blue-purple DevStash brand mark and name at the top of the sidebar.
- Add an `h2` labeled `Sidebar` in the sidebar placeholder.
- Add an `h2` labeled `Main` in the content placeholder.
- Keep the shell usable at narrow viewport widths without horizontal page
  overflow.

## Out of scope

- Real sidebar navigation, item types, collections, cards, pinned items, item
  drawer, or use of `mockDashboardData`; these belong to later UI phases or the
  Knowledge workspace feature.
- Search behavior, keyboard shortcuts, item creation behavior, dialogs, and
  persistence.
- Authentication, route protection, database setup, and API work.
- Light-mode switching or user theme preferences.
- Full sidebar navigation, collection cards, pinned items, and mock-data display
  belong to Dashboard UI Phase 2.
- The item-detail drawer belongs to Dashboard UI Phase 3.

## Build loop

Build one step at a time, never the whole feature at once.

1. Plan mode lays out the step before any code.
2. The AI implements just that step.
3. It shows the diff (not full files); you read it and understand it.
4. You approve, then choose whether to commit a checkpoint or roll straight on.
   Checkpoints are optional; `/complete` makes the real feature-level commit at
   the end.

Never accept a step you have not read. If a diff is too big to review, the step
was too big, so split it.

## Build steps

- [x] **Step 1 - Initialize the UI system** - create the feature branch,
  initialize shadcn/ui, add `Button` and `Input`, port the approved theme tokens
  into the global Tailwind v4 stylesheet, set dark mode as the document default,
  and update DevStash metadata. *Done when:* shadcn configuration and both
  component sources exist, the app renders with the approved near-black theme by
  default, lint passes, and the production build passes.
- [x] **Step 2 - Build the dashboard shell** - add the `/dashboard` layout with
  DevStash branding, a persistent sidebar region, top bar, display-only search,
  New Collection and New Item buttons, plus `Sidebar` and `Main` h2 placeholders.
  *Done when:* visiting `/dashboard` shows every required Phase 1 element in the
  same major regions as the reference, controls have accessible names, and no
  behavior is implied or implemented.
- [x] **Step 3 - Verify responsive visual behavior** - compare the running route
  with the prototype at desktop and narrow widths and make only Phase 1 spacing,
  contrast, focus, and overflow corrections. *Done when:* browser evidence shows
  the shell at both widths, keyboard focus is visible, the page has no horizontal
  overflow, and lint and production build pass.

## Files / areas

- `components.json`
- `package.json` and `package-lock.json`
- `components/ui/button.tsx`
- `components/ui/input.tsx`
- `lib/utils.ts`
- `app/globals.css`
- `app/layout.tsx`
- `app/dashboard/page.tsx`

## Data / contracts

- No new stored data or API contract.
- `src/lib/mock-data.ts` remains the later dashboard data source but is not
  consumed by this placeholder-only phase.
- `/dashboard` becomes the stable route for the private workspace shell; route
  protection is deferred to Account access.

## Testing

- No test runner or `test` command is configured, and this phase contains no
  business logic requiring unit tests.
- `npm run lint` passed.
- `npx tsc --noEmit` passed.
- `npx next build --webpack` passed and generated `/dashboard`.
- `/dashboard` returned HTTP 200 and was visually checked at 1600x1000 and
  390x844.

## Notes for the AI

- Follow the current official shadcn CLI workflow for Tailwind CSS 4 and React
  19; do not install all registry components.
- Treat `prototypes/theme.css` and both prototype HTML files as the source of
  truth for Dashboard UI Phases 2 and 3.
- Keep `/dashboard` a Server Component until behavior requires a client boundary.
- The prototypes remain in the repository because the next two planned features
  still depend on them.
