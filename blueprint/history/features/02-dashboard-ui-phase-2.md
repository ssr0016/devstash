# Feature: Dashboard UI Phase 2

**From build-plan:** feature 2
**Status:** complete

## Goal

Replace the Phase 1 sidebar and main-area placeholders with the complete approved
DevStash dashboard shown in the static prototype. The page remains display-only,
but it must render the full developer-focused layout from `src/lib/mock-data.ts`
so the UI can be reviewed and tested before authentication or database work begins.

## Design reference

- Primary structure and styling source: `prototypes/dashboard.html` and
  `prototypes/theme.css`
- Primary visual comparison: `blueprint/reference/dashboard-ui-main.png`
- Preserve the Phase 1 `/dashboard` shell, dark default theme, blue-purple brand
  gradient, dense spacing, and multicolor item-type accents.
- Minor refinements are allowed only for spacing, responsiveness, and
  accessibility. When prose and the reference differ, follow the approved
  prototype unless this spec explicitly says otherwise.

## In scope

- Replace the sidebar placeholder with the full persistent desktop sidebar:
  DevStash brand, item-type navigation and counts, favorite and non-favorite
  collection groups, and the current-user profile footer.
- Replace the main placeholder with the Dashboard heading, collection section,
  six collection cards, and pinned-item section from the prototype.
- Render user, item type, collection, and item content from
  `src/lib/mock-data.ts`; do not duplicate that content in page or component
  constants.
- Resolve collection item-type IDs and pinned-item type IDs into the correct
  Lucide icons and accent colors for presentation.
- Keep the Phase 1 command-style search, New Collection button, and New Item
  button visible and display-only.
- Match the prototype's dense desktop proportions, borders, hover/focus states,
  typography hierarchy, color accents, card grid, and pinned-item rows.
- Make the static page responsive: the desktop sidebar remains fixed at desktop
  widths, the sidebar is visually hidden below the desktop breakpoint, the main
  shell uses the full viewport at narrow widths, the collection grid reduces to
  two and then one column, and the top bar and pinned rows reflow without
  horizontal page overflow.
- Use semantic headings, navigation/list landmarks, descriptive labels, visible
  keyboard focus, and decorative-icon hiding where appropriate.

## Out of scope

- Opening the item-detail drawer or making pinned rows interactive; that is
  Dashboard UI Phase 3.
- A functional mobile sidebar drawer or sidebar toggle; that is part of the
  Knowledge workspace feature. Phase 2 only supplies the responsive static
  presentation.
- Functional search, keyboard shortcuts, filters, collection navigation,
  settings, card menus, favorites, create actions, or other mutations.
- Authentication, database access, API calls, loading/error states, and replacing
  the mock-data source.
- Empty-workspace states, grid/list switching, and other functional workspace
  behavior planned for later features.
- Adding a test runner or installing additional shadcn/ui components unless an
  existing component is genuinely required by the approved design.
- The drawer-specific styles or content in `prototypes/dashboard-detail.html`.

## Build loop

Build one step at a time, never the whole feature at once.

1. Plan mode lays out the step before any code.
2. The AI implements just that step.
3. It shows the diff (not full files); you read it and understand it.
4. You approve, then choose whether to commit a checkpoint or roll straight on.
   Checkpoints are optional; `/complete` makes the real feature-level commit at the end.

Never accept a step you haven't read. If a diff is too big to review, the step was too big, so split it.

## Build steps

- [x] **Step 1 - Port the dashboard theme and presentation mappings** - Compare
  the existing global theme with `prototypes/theme.css`, port the remaining
  reusable tokens needed by this screen into the Tailwind theme, and establish a small typed
  presentation mapping from mock-data icon and color names to Lucide icons and
  Tailwind classes. Keep these mappings about appearance only; all visible
  dashboard content stays in the mock-data file. *Done when:* the Phase 2
  components can consume every current `icon`, `color`, and `accentColor` value
  without hard-coded content or unsafe indexing, the existing Phase 1 shell still
  renders, and lint passes for the changed files.
- [x] **Step 2 - Build the full dashboard sidebar** - Replace the Sidebar
  placeholder with item-type navigation, Favorites and All collections groups,
  and the signed-in-user footer, all rendered from `mockDashboardData`. Preserve
  the brand header and fixed, independently scrollable desktop sidebar from the
  prototype. Render nonfunctional rows as semantic list content rather than fake
  destinations, while retaining clear hover/focus treatment only for actual
  controls. *Done when:* all seven item types show their reference icons, accent
  colors, and counts; the three favorite and three non-favorite collections are
  grouped correctly; John Doe's initials, name, and email are sourced from
  the fixture; and the desktop sidebar matches the primary reference without
  covering the main shell.
- [x] **Step 3 - Build the collection grid and pinned-item list** - Replace the
  Main placeholder with the page heading, Collections section, six data-driven
  cards, and a Pinned section derived from items whose `isPinned` flag is true.
  Resolve each card's `itemTypeIds` and each pinned item's `typeId` against the
  item-type fixture for labels, icons, and accents. Show descriptions, counts,
  favorites, tags, and dates in the same hierarchy as the prototype, but do not
  open the Phase 3 drawer. *Done when:* the dashboard renders all six collections
  and exactly the two current pinned items in fixture order; every visible value
  comes from `mockDashboardData`; cards and rows match the reference composition;
  and semantic labels describe icon-only information.
- [x] **Step 4 - Refine responsiveness, accessibility, and visual fidelity** - Tune
  spacing and breakpoints against the reference at a wide desktop viewport and
  verify the static narrow layout. Keep the sidebar fixed on desktop and hidden
  below the desktop breakpoint, allow the collection grid to move from three to
  two to one columns, reflow top-bar actions and pinned metadata, and prevent
  clipped content or horizontal page scrolling. *Done when:* `/dashboard`
  closely matches `dashboard-ui-main.png` at desktop size; remains readable and
  operable at approximately 768 px and 390 px widths; heading order, landmarks,
  labels, contrast, and focus visibility have been manually checked; no new
  browser console errors appear; and the lint, type, and production-build checks
  below have been run with their results recorded.

## Files / areas

- `app/dashboard/page.tsx` - compose the data-driven dashboard route and retain
  route metadata.
- `app/globals.css` - extend existing dark-theme tokens only where the approved
  prototype needs a missing reusable color or surface.
- `components/dashboard/` - expected small server-rendered presentation
  components for the sidebar, collection cards, pinned rows, and shared icon/
  accent mapping; exact file boundaries may be adjusted to keep each component
  focused.
- `src/lib/mock-data.ts` - read as the sole content source. Change only if a
  required field from the approved Phase 2 reference is demonstrably absent;
  do not add helpers or backend-oriented complexity.
- `prototypes/dashboard.html`, `prototypes/theme.css`, and
  `blueprint/reference/dashboard-ui-main.png` - read-only visual references.

## Data / contracts

- Import the single `mockDashboardData` object from `src/lib/mock-data.ts`.
- `currentUser` supplies the profile identity (its plan remains available to later
  functional UI but is not added where the prototype does not show it);
  `itemTypes` supplies type
  IDs, display names, icon keys, accent names, and summary counts; `collections`
  supplies names, descriptions, summary counts, favorite state, accent names,
  and item-type relationships; `items` supplies pinned state and pinned-row
  metadata.
- Treat fixture summary counts as intentional display data. Do not recompute
  collection or type counts from the four sample `items` records.
- Item-type and accent mappings must be exhaustive for the fixture's current
  string literals and provide a safe neutral fallback if later mock data adds an
  unsupported value.
- This remains a server-rendered, read-only route. Do not add `"use client"`,
  local state, event handlers, persistence, or network requests for Phase 2.

## Testing

- No unit test runner is configured, and this feature contains presentation only;
  rely on lint/type/build evidence plus manual visual and responsive review.
- Run `npm run lint` and `npx tsc --noEmit` after the relevant steps and at the
  final step.
- Run the documented production check, `npm run build`. If this host repeats its
  known Turbopack internal port-binding failure, record that exact environment
  failure and also run `npx next build --webpack` as the source-level production
  build check; do not describe the default command as passing.
- Start `npm run dev`, open `/dashboard`, and compare it directly with
  `blueprint/reference/dashboard-ui-main.png` at a wide desktop viewport. Verify
  the brand, search and actions, all sidebar groups, six collection cards, and
  two pinned rows.
- Repeat the manual pass at approximately 768 px and 390 px. Confirm the sidebar
  does not cover the page, cards reduce cleanly, buttons/search remain usable,
  long text does not escape its container, and the document has no horizontal
  page overflow.
- Keyboard through the actual controls and confirm a visible focus indicator,
  meaningful names, logical heading order, and no console errors or hydration
  warnings.

## Notes for the AI

- Work from `prototypes/dashboard.html` and `prototypes/theme.css`; do not invent
  a different dashboard composition or visual language.
- Reuse the installed shadcn/ui Button and Input and the existing Lucide icon
  dependency. Favor Tailwind utilities and existing CSS variables over a second
  standalone dashboard stylesheet or copied prototype CSS.
- Keep components server-rendered and modest in size. Small presentational
  components are preferred over one oversized route file, but avoid abstraction
  layers or generic helpers that are not needed by this screen.
- Do not use placeholder `href="#"` links for display-only content. Use semantic
  text/list/card elements until a later feature defines navigation or behavior.
- Preserve unrelated user changes and do not edit the prototype/reference files.

## Spec review

- **Size:** Kept as one feature because it is a single static route with no
  persistence or interaction; split into four independently reviewable visual
  steps so the sidebar and main content are not delivered as one oversized diff.
- **Dependency check:** Phase 1 already provides the route, dark shell, top bar,
  shadcn/ui setup, Lucide icons, and theme foundation. The existing fixture
  contains every content group required by the main-dashboard prototype.
- **Boundary check:** The detail drawer is reserved for Feature 3, and the
  functional responsive sidebar, navigation, search, filters, menus, and actions
  are reserved for Feature 5 and later domain features.
- **Failure-state check:** Loading, error, and empty states do not apply to this
  fixed local fixture. Unsupported future icon/accent values still require a
  neutral visual fallback so rendering does not fail.
- **Fidelity check:** The primary prototype files and screenshot are named at the
  feature and step level, and the responsive behavior is explicit where the
  desktop-only screenshot cannot define it.
