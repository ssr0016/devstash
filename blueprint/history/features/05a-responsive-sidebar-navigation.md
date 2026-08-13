# Feature: Responsive Sidebar Navigation

**From build-plan:** feature 5a
**Status:** completed

## Goal

Make the existing left dashboard sidebar functional and responsive. Users can
collapse or expand it on desktop and open or dismiss it as an accessible modal
drawer on smaller screens without losing access to the dashboard.

## Design reference

- Primary visual reference: `blueprint/reference/dashboard-ui-main.png`.
- Preserve the completed dark DevStash dashboard, sidebar contents, top bar,
  collection cards, pinned items, and item-detail drawer.
- The existing `PanelLeft` position in the top bar becomes the toggle. Mobile
  presentation uses the same sidebar content in a full-height left drawer with a
  dark backdrop and a visible close control.

## In scope

- Replace the decorative top-bar panel icon with a real button at every viewport
  width.
- Keep the sidebar expanded by default on desktop and closed by default below
  the desktop breakpoint.
- Let the desktop button collapse and expand the sidebar while the main content
  reflows to use the available width.
- Present the sidebar as a modal left drawer on tablet and mobile widths.
- Support mobile dismissal through its close control, backdrop press, and Escape.
- Expose accurate accessible names, `aria-controls`, and `aria-expanded` state.
- Contain focus, lock background scrolling, block background interaction, and
  restore focus to the toggle while the mobile drawer is open.
- Preserve the existing sidebar scroll region and keep the user profile available
  at the bottom.
- Link each item type to its plural `/items/TYPE` path, such as
  `/items/snippets`, using the item types from `mockDashboardData`.
- Show favorite collections and the three most recent collections from mock
  data. Derive recency from the newest item `lastUsedAt` in each collection.
- Reconcile state safely when the viewport crosses the desktop breakpoint so no
  stale overlay or body scroll lock remains.

## Out of scope

- Filtering items when a type or collection is selected. Feature 5b owns those
  navigation behaviors.
- Search, command-menu behavior, grid/list switching, and workspace empty states.
  Feature 5c owns those controls.
- Remembering the collapsed state in local storage, cookies, accounts, or a
  database. Each page load uses the responsive default.
- Adding fields or helpers to the mock data file, changing its values, or
  changing the established dashboard colors and composition.
- Authentication, destination page content, account settings, or sign-out.
- Changing the existing item-detail drawer behavior.

## Build loop

Build one step at a time, never the whole feature at once.

1. Plan mode lays out the step before any code.
2. The AI implements just that step.
3. It shows the diff, not full files; you read it and understand it.
4. You approve, then choose whether to commit a checkpoint or roll straight on.
   Checkpoints are optional; `/complete` makes the real feature-level commit at the end.

Never accept a step you have not read. If a diff is too big to review, the step
was too big, so split it.

## Build steps

- [x] **Step 1 - Add linked navigation, the interactive shell, and desktop collapse** -
  Introduce a focused client boundary that owns sidebar visibility, replace the
  decorative `PanelLeft` element with a labeled toggle, and connect the desktop
  sidebar and main-content offset to that state. Add linked item types plus
  favorite and recent collection groups from mock data. Keep dashboard content
  passed through from Server Components rather than moving the full page into
  client state. *Done when:* item types have plural `/items/TYPE` links; favorite
  collections match `isFavorite`; recent collections are ordered by their newest
  item use; and at desktop width the sidebar starts expanded, the toggle
  collapses it, the main region reflows without an empty sidebar gap, a second
  activation restores it, and the button reports the correct expanded state and
  target relationship.
- [x] **Step 2 - Add the accessible tablet and mobile sidebar drawer** - Reuse
  the same sidebar presentation inside an accessible left-side modal below the
  desktop breakpoint. Add a visible close control and responsive backdrop while
  preserving sidebar scrolling and the bottom profile. *Done when:* the toggle
  is visible at 768 px and 390 px, opens the full-height left drawer, and close,
  backdrop press, and Escape all dismiss it; focus enters the drawer and returns
  to the toggle; background pointer, keyboard, and scroll interaction is blocked
  only while the mobile drawer is open.
- [x] **Step 3 - Refine breakpoint transitions and prove regressions absent** -
  Tune motion, width, layering, focus rings, and reduced-motion behavior against
  the reference, then verify viewport changes and the existing item drawer.
  *Done when:* the sidebar is usable around 1920 px, 1024 px, 768 px, and 390 px;
  changing between mobile and desktop leaves no stranded backdrop or scroll
  lock; there is no page-level horizontal overflow; the top-bar controls remain
  usable; the item-detail drawer still opens and closes; no application console
  errors appear; and lint, typecheck, and the production build pass.
- [x] **Step 4 - Place the desktop toggle inside the sidebar** - Move the
  desktop toggle from the main top bar into the sidebar header and retain a
  narrow collapsed rail so the control remains available. Keep the mobile
  opener outside the closed drawer. *Done when:* the expanded desktop toggle is
  visually inside the sidebar; collapsing leaves only a narrow control rail;
  expanding restores the complete sidebar; the search bar begins after the
  sidebar or rail rather than beside a separate desktop toggle; and responsive
  drawer behavior remains unchanged.

## Files / areas

- `app/dashboard/page.tsx` - preserve server composition and delegate the
  interactive shell.
- `components/dashboard/dashboard-shell.tsx` - expected client boundary for
  responsive sidebar state and the functional top-bar toggle.
- `components/dashboard/dashboard-sidebar.tsx` - make the existing sidebar
  presentation reusable in desktop and mobile containers and add the mobile
  close control where needed.
- `components/ui/sheet.tsx` - reuse or minimally generalize the existing Base UI
  modal primitive for a left-side navigation drawer without regressing the item
  drawer.
- `app/globals.css` - add a named sidebar transition or mobile-width token only
  if the current theme does not already express the required value.
- `blueprint/reference/dashboard-ui-main.png` - read-only visual reference.

## Data / contracts

- No database, API, route, or mock-data shape changes.
- Item type destinations use `/items/${itemType.id}s` for the current built-in
  fixture IDs. Collection destinations use `/collections/${collection.id}`.
- Collection recency is the maximum `lastUsedAt` of items belonging to that
  collection. Collections with no fixture items are excluded from the recent
  group, which is limited to three entries.
- Sidebar visibility is temporary browser UI state owned by the focused
  dashboard shell client boundary.
- Desktop starts expanded. Tablet and mobile start closed. No preference is
  persisted across page loads.
- The toggle controls one navigation landmark with a stable DOM identifier and
  reports its current visibility through `aria-expanded`.
- Mobile behavior must use the installed Base UI dialog foundation for focus
  management, outside interaction blocking, Escape handling, and focus restore.
  Do not hand-roll a focus trap.

## Testing

- No unit test runner or combined Verify command is configured. This feature is
  UI and integration behavior, so use browser evidence plus `npm run lint`,
  `npx tsc --noEmit`, and `npm run build`.
- At approximately 1920 px and 1024 px, toggle the sidebar twice and measure the
  sidebar width, main offset, and document width.
- At exactly 768 px and 390 CSS pixels, open the mobile drawer and verify its
  width, backdrop, close button, internal scrolling, body scroll lock, and lack
  of horizontal overflow.
- Perform a keyboard-only pass: focus the toggle, open with Enter and Space,
  verify focus containment, close with Escape, and confirm focus restoration.
- Resize across the desktop breakpoint while open and while closed, then confirm
  there is no stale modal overlay, hidden page content, or body scroll lock.
- Open and close a pinned item after using the sidebar to confirm the existing
  right-side item-detail drawer still behaves correctly.
- Capture wide and narrow screenshots and inspect browser console output for
  hydration warnings, invalid nesting, or uncaught interaction errors.

## Notes for the AI

- Before implementation, read the relevant Next.js 16 Server and Client
  Component and accessibility guides under `node_modules/next/dist/docs/`.
- Keep `DashboardPage`, `DashboardContent`, and mock-data reading server-rendered
  where practical. Pass rendered content through the client shell rather than
  importing server-only work into a broad client subtree.
- Reuse the installed Base UI dialog behavior. Generalize the current sheet only
  through explicit side and sizing options that preserve the completed item
  drawer defaults.
- Do not render duplicate navigation landmarks or duplicate heading IDs for
  desktop and mobile versions at the same time.
- Navigation rows expose their planned URLs in this feature. Do not silently add
  destination pages, filtering, selection state, or persistence.
- Preserve the intentional uncommitted build-plan split and regenerated overview
  as part of this feature's branch work.
- Do not edit or delete the reference screenshot.

## Spec review

- **Scope cut:** The original Knowledge Workspace item was split before this
  spec. Sidebar links expose the planned URLs, while destination content and
  filtering remain in 5b; search, view controls, and workspace states remain in
  5c.
- **Client boundary:** The spec requires one focused shell boundary while keeping
  dashboard content server-composed.
- **Accessibility:** Toggle semantics, modal containment, three dismissal paths,
  background blocking, focus restoration, and reduced motion are observable
  requirements.
- **Responsive edge cases:** Desktop defaults, mobile defaults, breakpoint
  crossing, body lock cleanup, and horizontal overflow are explicitly covered.
- **Regression coverage:** The existing right-side item drawer and top-bar
  controls must remain functional after the left navigation drawer is added.
