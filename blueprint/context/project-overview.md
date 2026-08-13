# DevStash - Project Overview

> A private, searchable workspace where developers organize and reuse code,
> prompts, commands, notes, links, images, and files.

## Problem

Developers keep reusable knowledge across editors, chats, bookmarks, documents,
and shell history. DevStash reduces context switching and lost knowledge by
putting those resources in one maintained, searchable workspace.

## Users

- **Everyday developers** - quickly retrieve snippets, commands, links, and
  notes.
- **AI-first developers** - retain prompts, AI outputs, and reusable context.
- **Technical educators** - organize teaching notes and reusable examples.
- **Full-stack builders** - collect patterns, templates, documentation, and
  project resources.
- **Free users** - receive the core private workspace with 50 items, 3
  collections, basic search, and image uploads.
- **Pro users** - receive unlimited items and collections, general file uploads,
  custom item types, AI tools, and export.

All resources are private to their owner until a future sharing or team feature
explicitly grants access.

## Features

Build progress: 3 of 25 planned features are complete. Account access is the
next build-plan item.

### MVP

1. **Dashboard UI Phase 1** *(complete)* - initialize shadcn/ui and establish the dark
   `/dashboard` shell with DevStash branding, display-only search, New Collection
   and New Item actions, and sidebar and main placeholders.
2. **Dashboard UI Phase 2** *(complete)* - reproduce `prototypes/dashboard.html` with the full
   sidebar, collection grid, pinned-item list, responsive layout, and
   `src/lib/mock-data.ts` as the single display-data source.
3. **Dashboard UI Phase 3** *(complete)* - provide an accessible right-side
   item-detail drawer populated from mock data.
4. **Account access** *(next)* - support email-password registration, email or GitHub
   sign-in, sign-out, and protected workspace access.
5. **Knowledge workspace** - make the dashboard workspace functional in three
   reviewable sub-features:
   - **5a. Responsive sidebar navigation** *(complete)* - add linked item types,
     favorite and recent collections, an accessible sidebar toggle, collapsible
     desktop navigation, and a modal mobile navigation drawer.
   - **5b. Workspace navigation and filters** - make item-type and collection
     navigation filter the displayed mock workspace data.
   - **5c. Workspace controls and states** - add functional search entry points,
     grid/list switching, and complete mock workspace states.
6. **Text and link items** - provide CRUD for Snippet, Prompt, Note, Command, and
   URL items with shared and type-specific fields.
7. **Markdown and code experience** - edit and preview Markdown, select code
   languages, apply syntax highlighting, and copy snippets or commands.
8. **Collections** - create, rename, favorite, and delete collections and move
   mixed item types between them.
9. **Tags** - create account-scoped tags, attach or remove them, and prevent
   duplicate names per user.
10. **Search and filtering** - search owned titles, content, tags, and types while
   combining collection, favorite, and type filters.
11. **Favorites, pins, and recent items** - mark important items and revisit
   resources ordered by recent use.
12. **Image items** - upload, preview, rename, and delete supported images while
   synchronizing R2 objects with database metadata.
13. **Free-plan limits** - enforce 50-item and 3-collection limits on the server
    and in the UI, with usage and upgrade messaging.
14. **MVP quality and release** - verify authorization, validation,
    accessibility, responsive behavior, tests, migrations, production build,
    and Vercel health checks.

### Pro

15. **Pro subscriptions** - sell monthly or annual access through Stripe
    Checkout and synchronize billing state through verified webhooks.
16. **Unlimited Pro usage** - lift Free limits for active subscriptions and
    handle cancellation, expiration, and webhook retries.
17. **General file items** - allow Pro users to upload, download, rename, and
    delete validated documents and templates.
18. **Custom item types** - allow Pro users to manage personal item types without
    modifying protected system types.
19. **AI tags and summaries** - generate controlled tag and summary suggestions
    with gpt-5-nano and require confirmation before saving.
20. **AI code explanation** - explain snippets and commands with language-aware
    context and copy or save actions.
21. **AI prompt optimization** - propose an improved prompt while preserving the
    original until the user approves replacement.
22. **Data export** - export a Pro user's authorized content and metadata as JSON
    or ZIP.

### Future

23. **Shared collections** - grant and revoke viewer or editor access to a
    collection.
24. **Team workspaces** - add organizations, members, roles, shared ownership,
    and team billing.
25. **Developer integrations** - expose scoped API access and establish capture
    or import paths for a CLI, VS Code, and browser extensions.

## Data model

The field shapes below are the working domain contract derived from the plans.
Exact Prisma scalar choices, enums, indexes, and provider identifiers should be
locked in the feature spec that first introduces each model.

### User

- `id` (string) - primary identifier.
- `email` (string, unique) - sign-in and account address.
- `passwordHash` (string, nullable) - credential for email-password accounts.
- `plan` (`FREE | PRO`) - current product access tier.
- `createdAt`, `updatedAt` (datetime) - lifecycle timestamps.
- Has many accounts, sessions, items, item types, collections, tags,
  subscriptions, and AI outputs.

### Account

- `id` (string) - primary identifier.
- `userId` (string) - owning user.
- `provider`, `providerAccountId` (string) - Auth.js provider identity.
- Provider credential fields required by Auth.js (nullable strings).
- Belongs to one user; provider identity is unique.

### Session

- `sessionToken` (string, unique) - session credential.
- `userId` (string) - authenticated user.
- `expiresAt` (datetime) - expiry boundary.
- Belongs to one user.

### ItemType

- `id` (string) - primary identifier.
- `name` (string) - display name.
- `kind` (string) - content behavior for the type.
- `icon`, `color` (string, nullable) - presentation metadata.
- `isSystem` (boolean) - protects built-in types from user mutation.
- `userId` (string, nullable) - owner for Pro custom types; null for system
  types.
- Has many items; custom names are unique within one user account.

### Item

- `id` (string) - primary identifier.
- `userId` (string) - owner used for every authorization boundary.
- `typeId` (string) - built-in or custom item type.
- `collectionId` (string, nullable) - optional containing collection.
- `title` (string) - searchable display title.
- `description` (string, nullable) - searchable supporting text.
- `content` (text, nullable) - snippet, prompt, note, or command content.
- `url` (string, nullable) - URL-item target.
- `language` (string, nullable) - code or command language identifier.
- `isFavorite`, `isPinned` (boolean) - quick-access flags.
- `lastUsedAt` (datetime, nullable) - recent-item ordering.
- `createdAt`, `updatedAt` (datetime) - lifecycle timestamps.
- Belongs to one user and item type, optionally one collection, and has many
  tags through `ItemTag`; optionally has one file record.

### Collection

- `id` (string) - primary identifier.
- `userId` (string) - owner.
- `name` (string) - display name.
- `description` (string, nullable) - optional supporting text.
- `isFavorite` (boolean) - quick-access flag.
- `createdAt`, `updatedAt` (datetime) - lifecycle timestamps.
- Belongs to one user and has many mixed-type items.

### Tag

- `id` (string) - primary identifier.
- `userId` (string) - owner.
- `name` (string) - account-scoped label, unique per user.
- `createdAt`, `updatedAt` (datetime) - lifecycle timestamps.
- Has many items through `ItemTag`.

### ItemTag

- `itemId`, `tagId` (string) - composite primary key.
- Joins items and tags; application and database constraints must prevent
  cross-owner relationships.

### StoredFile

- `id` (string) - primary identifier.
- `itemId`, `userId` (string) - parent item and owner.
- `objectKey` (string, unique) - Cloudflare R2 object identifier.
- `fileName`, `mimeType` (string) - validated file metadata.
- `sizeBytes` (integer) - validated upload size.
- `createdAt`, `updatedAt` (datetime) - lifecycle timestamps.
- Belongs to one item and user. MVP permits supported images; Pro expands this
  model to approved documents and templates.

### Usage

- `userId` (string) - account being measured.
- Item and collection usage are derived from owned-record counts for Free-plan
  enforcement unless a later feature demonstrates a need for stored counters.
- AI usage controls are required in the Pro AI features, but their period and
  limits are not specified in the plans.

### Subscription

- `id` (string) - primary identifier.
- `userId` (string, unique) - subscribed account.
- `stripeCustomerId`, `stripeSubscriptionId` (string, unique) - Stripe state
  identifiers.
- `status` (string) - synchronized subscription status.
- `billingInterval` (`MONTHLY | ANNUAL`) - selected Pro price cadence.
- `currentPeriodEnd`, `cancelAtPeriodEnd` (datetime, boolean) - entitlement
  boundaries.
- `createdAt`, `updatedAt` (datetime) - lifecycle timestamps.
- Belongs to one user; verified webhooks are authoritative for billing state.

### AIOutput

- `id` (string) - primary identifier.
- `userId`, `itemId` (string) - owner and source item.
- `kind` (`TAG_SUGGESTION | SUMMARY | CODE_EXPLANATION | PROMPT_OPTIMIZATION`) -
  generated result type.
- `content` (text) - generated output.
- `status` (`PENDING | ACCEPTED | REJECTED`) - confirmation state.
- `createdAt` (datetime) - generation time.
- Belongs to one user and item; generated changes are not applied without the
  confirmation required by the corresponding feature.

### Future sharing and integration models

- `CollectionAccess` - collection, invited user, viewer/editor role, inviter,
  and revocation state for shared collections.
- `Organization`, `OrganizationMember`, and organization ownership fields - team
  workspace identity, membership, roles, resources, and billing.
- API credentials or grants - scoped access for developer integrations.

> TODO: The future plan does not specify invitation identity, organization role
> values, ownership migration rules, API credential format, or integration
> permission scopes. Define those when features 23-25 are specified.

## Tech stack

- **Next.js 16 with React 19 and TypeScript** - full-stack web application using
  the App Router and strict typing.
- **Tailwind CSS 4 and shadcn/ui** - responsive, accessible UI and design system.
- **Neon PostgreSQL and Prisma ORM** - relational persistence and migrations.
- **Auth.js/NextAuth v5** - email-password and GitHub authentication.
- **Cloudflare R2** - image and Pro file-object storage.
- **Stripe** - Checkout, subscription billing, and webhook synchronization.
- **OpenAI gpt-5-nano** - Pro tagging, summaries, explanations, and prompt
  optimization.
- **Redis** - optional only after measured caching or rate-limit needs justify
  it.
- **Sentry** - monitoring after the core MVP is stable.

## Monetization

| Plan | Price | Limits | Included capabilities |
| --- | --- | --- | --- |
| Free | $0 | 50 items and 3 collections | Basic search and image uploads; no AI |
| Pro | $8/month or $72/year | Unlimited items and collections | General file uploads, custom types, AI features, and export |

Stripe manages monthly and annual Pro subscriptions. Server-side authorization
must enforce both tier capabilities and usage limits; UI gating alone is not
sufficient.

## UI/UX

The product is dark-mode-first, minimal, fast, responsive, accessible, and
touch-friendly, with visual direction inspired by Notion, Linear, and Raycast.

The first three build-plan features ported the approved dashboard prototypes
into the application. The current `/dashboard` implementation and committed
screenshots under `blueprint/reference/` now preserve the dashboard colors,
type, spacing, shell geometry, navigation, cards, pinned items, and item-detail
drawer after the throwaway prototype files were consumed.

- **Account screens** - registration and email or GitHub sign-in.
- `/dashboard` - collapsible desktop sidebar or mobile drawer, type and
  collection navigation, search and filters, and grid/list switching.
- **Item editor** - full-screen create and edit experience with type-specific
  fields, Markdown preview, code highlighting, and copy actions.
- **Collection and tag controls** - organization and filtering within the
  workspace.
- **Billing and usage surfaces** - plan status, Free usage indicators, upgrade
  prompts, Checkout entry, and subscription management.
- **All screens** - explicit loading, empty, validation, failure, and responsive
  states with accessible controls.

> TODO: `/dashboard` is locked. Other final URL paths should be defined in their
> relevant feature specs rather than invented here.

## Deployment

- **Target** - Vercel-hosted Next.js application.
- **Database** - production Neon PostgreSQL with Prisma migrations applied before
  application release.
- **Object storage** - Cloudflare R2 for images and approved Pro files.
- **Build** - `npm run build`; lint, type checks, automated tests, migrations,
  the production build, and a health check must pass for release.
- **Runtime** - server-side credentials and webhook handlers are required for
  Auth.js, GitHub, R2, Stripe, and OpenAI.
- **Health check** - required, but its route and response contract are not yet
  specified.
- **Monitoring** - add Sentry after the core MVP stabilizes.

> TODO: The plans do not name environment variables, a health-check path,
> production domain, Node.js runtime version, deployment regions, migration
> execution mechanism, R2 upload constraints, or webhook URLs. Define these in
> the relevant feature and release specs.

## Open questions

- Sentry is required after the MVP stabilizes, but the build plan has no
  monitoring feature or explicit milestone for adding it.
- The project plan stores usage limits and AI outputs, but it does not define AI
  quotas, retention, or whether accepted and rejected outputs remain stored.
- Supported image formats and sizes, Pro file formats and sizes, and export size
  limits are not specified.
- Search is described as full-text, but language configuration, ranking,
  stemming, and pagination are not specified.
- Email-password authentication is required, but password recovery, email
  verification, and account deletion are not addressed.
- Shared collections, teams, and developer integrations are intentionally broad
  future outcomes; their detailed permission and ownership rules remain deferred.
