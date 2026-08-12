# Project Plan

## 1. Problem - What problem are we solving?

Developers keep reusable knowledge—code snippets, AI prompts, commands, notes, links, and files—across disconnected tools. DevStash gives them one searchable workspace so useful context is easier to find, reuse, and maintain.

## 2. Users - Who is this for?

Everyday developers, AI-first developers, technical educators, and full-stack builders who repeatedly reuse code, prompts, documentation, commands, links, and project resources.

## 3. Features - What does the product need?

The MVP starts with three UI-first dashboard phases based on the approved `prototypes/dashboard.html` and `prototypes/dashboard-detail.html`: first the theme and responsive shell, then the complete mock-data dashboard, then the item-detail drawer. After the approved interface is testable, the MVP adds authentication, the functional responsive knowledge workspace, built-in item types, item CRUD, collections, tags, full-text search and filters, favorites, pins, recent items, Markdown and code display, image uploads, and Free-plan limits. The Pro phase adds Stripe billing, general file uploads, custom item types, export, and AI-powered tagging, summaries, code explanations, and prompt optimization. Shared collections, team plans, extensions, an API, and a CLI are future enhancements.

## 4. Data - What are we storing?

Users, authentication accounts and sessions, items, built-in or custom item types, collections, tags, item-tag relationships, file metadata, usage limits, AI outputs, and Stripe customer and subscription state. Each user owns their private resources unless a future sharing feature explicitly grants access.

## 5. Tech - What stack are we using?

Next.js with React 19 and TypeScript, Tailwind CSS v4 and shadcn/ui, Neon PostgreSQL with Prisma ORM, Auth.js/NextAuth v5 for email-password and GitHub authentication, Cloudflare R2 for uploads, Stripe for billing, and OpenAI gpt-5-nano for AI features. Redis is optional and should be introduced only when caching or rate-limiting measurements justify it.

## 6. Monetize - How will this make money?

The Free plan allows up to 50 items and 3 collections with basic search and image uploads but no AI. The Pro plan costs $8 per month or $72 per year and unlocks unlimited items and collections, general file uploads, custom types, AI features, and export.

## 7. UI/UX - How should this look and feel?

Dark-mode-first, minimal, fast, and developer-focused, inspired by Notion, Linear, and Raycast. The committed `prototypes/theme.css`, `prototypes/dashboard.html`, and `prototypes/dashboard-detail.html` are the visual source of truth for the dashboard theme, shell, sidebar, top bar, collection cards, pinned items, and right-side item-detail drawer. Use a collapsible desktop sidebar, a mobile drawer, grid and list views, a full-screen item editor, syntax-highlighted code, clear empty/error/loading states, accessible controls, and touch-friendly responsive interactions.

## 8. Deployment - Where and how will this ship?

Deploy the Next.js application to Vercel, use Neon for production PostgreSQL and Cloudflare R2 for file storage, and configure Stripe webhooks and OpenAI server-side credentials through environment variables. The production release must pass linting, type checks, automated tests, a production build, database migrations, and a health check. Add Sentry monitoring after the core MVP is stable.
