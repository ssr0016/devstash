# Feature: Dashboard UI Phase 3

**From build-plan:** feature 3
**Status:** completed

## Goal

Add the approved item-detail drawer state to `/dashboard`. A user can select a
pinned mock item, inspect its complete fixture-backed details in an accessible
right-side drawer, and close the drawer without leaving the dashboard.

## Design reference

- Primary structure and styling source: `prototypes/dashboard-detail.html` and
  `prototypes/theme.css`.
- Primary visual comparison: `blueprint/reference/dashboard-ui-drawer.png`.
- Preserve the completed Phase 2 dashboard beneath the overlay. Match the
  reference drawer width, dark overlay, sticky header, item-type accent, action
  row, code panel, metadata groups, and full-width mobile presentation.
- Minor changes are allowed only for spacing, responsiveness, accessibility,
  and data-safe fallbacks. When prose and the reference differ, follow the
  approved prototype unless this spec explicitly says otherwise.

## In scope

- Make each pinned item row an accessible trigger that opens details for that
  specific item from `mockDashboardData`.
- Add an accessible modal drawer on the right with a dimmed dashboard backdrop,
  close button, Escape-key dismissal, backdrop dismissal, focus containment,
  focus restoration, and background interaction blocking while open.
- Render the selected item's icon, title, type name, language when present,
  favorite and pinned state, description, content, tags, collection name,
  creation date, and update date from mock data.
- Display the Favorite, Pin, Copy, Edit, and Delete action affordances in the
  header to match the reference. Keep them noninteractive and out of the tab
  order because their mutations and clipboard behavior belong to later
  features.
- Render code and command content in a horizontally scrollable monospace panel
  with stable line numbers and the prototype's dark-blue surface. Preserve the
  fixture content exactly.
- Keep the completed dashboard layout visually present under the overlay and
  preserve the no-drawer dashboard state after dismissal.
- Make the drawer responsive: use the reference desktop width, reduce it at
  intermediate widths, and occupy the full viewport width on narrow screens.
- Preserve semantic headings, descriptions, definition-list metadata, labels,
  visible focus, sufficient contrast, and reduced-motion-friendly transitions.

## Out of scope

- Persisting favorites or pins; that belongs to Feature 11.
- Copying content or adding production syntax highlighting; those belong to
  Feature 7.
- Editing or deleting items; those belong to Feature 6.
- A standalone item route, URL-backed drawer state, deep linking, browser history
  integration, or database lookup.
- Opening collection cards, sidebar navigation, search, filtering, or other
  workspace behavior planned for Feature 5.
- Authentication, APIs, server mutations, toast messages, confirmation dialogs,
  and backend error states.
- Adding fields or helper methods to `src/lib/mock-data.ts` unless an approved
  drawer field is demonstrably missing.
- Full empty-workspace or loading states. This feature uses a fixed local fixture
  and only needs graceful rendering for a missing type, collection, language,
  description, or content relationship.

## Build loop

Build one step at a time, never the whole feature at once.

1. Plan mode lays out the step before any code.
2. The AI implements just that step.
3. It shows the diff (not full files); you read it and understand it.
4. You approve, then choose whether to commit a checkpoint or roll straight on.
   Checkpoints are optional; `/complete` makes the real feature-level commit at the end.

Never accept a step you haven't read. If a diff is too big to review, the step was too big, so split it.

## Build steps

- [x] **Step 1 - Port the remaining drawer theme and accessibility foundation** -
  Compare the application theme with the drawer portion of
  `prototypes/theme.css`, then port the remaining overlay, raised-code-surface,
  syntax-tone, drawer-width, code-height, and drawer-shadow tokens into the
  Tailwind v4 theme. Add the smallest shadcn/Base UI dialog or sheet primitive
  needed for an accessible modal drawer, using the project's existing Base UI
  style and dependencies. Do not build item content yet. *Done when:* every
  drawer-specific visual value has a named reusable token, the primitive exposes
  modal labeling and dismissal behavior without custom focus-trap code, the
  Phase 2 dashboard remains unchanged, and lint plus typechecking pass.
- [x] **Step 2 - Add pinned-item selection and the accessible drawer shell** -
  Introduce the smallest client boundary around pinned-item selection, convert
  both pinned rows into full-row triggers, and open a right-side drawer for the
  selected fixture item. Build the backdrop, sticky title area, selected type
  icon, title and badges, static action row, and close control. Keep the rest of
  the dashboard server-rendered where practical. *Done when:* either pinned row
  opens a drawer labeled with that row's title; the second row does not show the
  first row's data; close, Escape, and backdrop dismissal return to the main
  dashboard; focus enters the drawer and returns to the activating row; the
  background cannot receive pointer or keyboard interaction while open; and the
  later-feature action affordances are visible but not focusable or clickable.
- [x] **Step 3 - Render the complete selected-item details** - Fill the drawer
  body from the selected item and its resolved item type and collection. Add
  description, line-numbered content, tags, collection, and created/updated
  metadata using UTC-stable long dates. Use clear fallbacks for missing optional
  text and relationships without mutating or duplicating fixture content.
  *Done when:* `useAuth Hook` matches the reference content and metadata;
  `API Error Handling Pattern` displays its own title, description, code, tags,
  favorite state, and dates; code preserves whitespace and scrolls instead of
  widening the drawer; and no drawer-visible value is hard-coded from one item.
- [x] **Step 4 - Refine responsive fidelity and prove accessibility** - Compare
  the open drawer directly with `dashboard-ui-drawer.png` on a wide desktop,
  then verify intermediate and narrow widths. Tune drawer sizing, header/action
  layout, scrolling, separators, overlay strength, and focus treatment without
  changing Phase 2's base composition. *Done when:* the open state closely
  matches the reference at approximately 1920 px; the drawer remains usable at
  approximately 768 px and fills the width at 390 px; the close control and
  selected-item title stay visible; drawer content scrolls vertically while the
  page behind it stays fixed; there is no page-level horizontal overflow; a
  keyboard-only pass confirms trigger, focus containment, Escape dismissal, and
  focus restoration; no application console errors appear; and the lint, type,
  and production-build checks below pass.

## Files / areas

- `app/globals.css` - add only the remaining reusable drawer and code-panel
  tokens from the approved prototype.
- `components/ui/` - add the project-style accessible sheet/dialog primitive if
  it is not already available.
- `components/dashboard/dashboard-content.tsx` - preserve server-rendered
  dashboard composition and delegate the pinned interactive region.
- `components/dashboard/dashboard-pinned-items.tsx` - expected focused client
  boundary for selection state, triggers, and drawer composition; exact naming
  may change if a smaller boundary is clearer.
- `components/dashboard/item-detail-drawer.tsx` - expected focused drawer shell
  and selected-item detail presentation.
- `components/dashboard/dashboard-visuals.ts` - reuse existing type icon and
  accent mapping; change only if the drawer needs a presentation-only extension.
- `src/lib/mock-data.ts` - read-only default data source for this feature.
- `prototypes/dashboard-detail.html`, `prototypes/theme.css`, and
  `blueprint/reference/dashboard-ui-drawer.png` - read-only visual references.

## Data / contracts

- The selected item is identified by the existing mock item `id`; no copied
  drawer-specific item object is stored in state.
- Resolve `typeId` against `mockDashboardData.itemTypes` for the type label, icon,
  and accent. Resolve `collectionId` against `mockDashboardData.collections` for
  the collection label.
- The fixture's `title`, `description`, `content`, `language`, `tags`,
  `isFavorite`, `isPinned`, `createdAt`, and `updatedAt` fields are the
  load-bearing drawer contract for later real-data replacement.
- Use neutral icon/accent fallbacks already provided by
  `dashboard-visuals.ts`. Missing optional values render neutral copy such as
  `No description`, `No content`, or `No collection`; an unsupported language
  omits the language badge rather than failing.
- Format dates with an explicit `en-US` locale and UTC time zone so server and
  browser output cannot drift by local time zone.
- Selection and modal visibility are browser UI state, so only their focused
  subtree is a Client Component. Data remains local and read-only with no
  network request or persistence.

## Testing

- No unit test runner or combined Verify command is configured. This feature is
  UI and integration behavior, so rely on browser evidence plus lint, typecheck,
  and production-build evidence.
- Run `npm run lint`, `npx tsc --noEmit`, and `npm run build` after the relevant
  steps and at the final step.
- Start `npm run dev`, open `/dashboard`, and activate each pinned row. Confirm
  the drawer changes selected-item data and the dismissed state restores the
  unchanged dashboard.
- At approximately 1920 px, compare the open `useAuth Hook` drawer directly with
  `blueprint/reference/dashboard-ui-drawer.png`. Capture an evidence screenshot.
- Repeat at approximately 768 px and an exact 390 CSS-pixel viewport. Measure
  document and drawer widths to confirm no page-level horizontal overflow and a
  full-width narrow drawer.
- Perform a keyboard pass: Tab to a pinned row, press Enter or Space, confirm
  focus enters and remains in the modal, use Escape to dismiss it, and confirm
  focus returns to that row. Repeat with the visible close control and backdrop.
- Inspect browser output for console errors, hydration warnings attributable to
  the application, invalid nesting, and uncaught interaction failures.

## Notes for the AI

- Work from `prototypes/dashboard-detail.html` and `prototypes/theme.css`. Do not
  invent a different drawer composition or visual language.
- Before implementation code, follow the active repository instruction and read
  the relevant Next.js 16 guides under `node_modules/next/dist/docs/`, especially
  Server and Client Components and accessibility.
- Prefer the installed shadcn/Base UI conventions for modal focus management,
  outside interaction blocking, Escape dismissal, and focus restoration. Do not
  hand-roll a focus trap.
- Keep the client boundary narrow. The dashboard page, sidebar, collection grid,
  and noninteractive content do not need to become client-rendered.
- Use semantic buttons only for controls that work in this feature. Render the
  deferred action affordances as presentation text/icons with clear grouping,
  not inert buttons that misleadingly accept focus.
- Do not implement syntax tokenization in this phase. Match the code-panel
  geometry, line numbers, scrolling, and colors; Feature 7 owns production syntax
  highlighting and copy behavior.
- Preserve the intentional uncommitted refresh in
  `blueprint/context/project-overview.md`; it was generated immediately before
  this spec and is not unrelated user work.
- Preserve all other unrelated user changes and do not edit reference files.

## Spec review

- **Size:** Kept as one feature because it adds one bounded dashboard state with
  no persistence or backend work. Theme foundation, interaction shell, detail
  content, and verification are separated into four readable steps.
- **Coverage:** Both pinned-item selections, missing optional relationships,
  deterministic dates, content overflow, all dismissal paths, focus restoration,
  and narrow-screen behavior are explicit.
- **Accessibility:** Focus containment, background blocking, labeling, Escape,
  backdrop dismissal, close-button behavior, and trigger focus restoration are
  observable done-when criteria rather than implementation assumptions.
- **Scope cut:** Favorite, Pin, Copy, Edit, Delete, URL state, persistence, and
  syntax highlighting remain with their planned features. Phase 3 only presents
  those action affordances and item details.
- **Contract check:** Existing mock data already supplies every required drawer
  field. The spec locks relationship resolution and fallback behavior without
  adding a second display-data shape.
- **Fidelity check:** Both the HTML/CSS prototype and original open-drawer
  screenshot are named, and the first step ports the remaining prototype tokens
  before components are built.
