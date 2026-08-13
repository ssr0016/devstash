# Build Plan

## MVP

- [x] 1. **Dashboard UI Phase 1** - initialize shadcn/ui and build the dark `/dashboard` shell with DevStash branding, display-only search, New Collection and New Item actions, and sidebar and main placeholders
- [x] 2. **Dashboard UI Phase 2** - reproduce `prototypes/dashboard.html` at `/dashboard` with the full sidebar, collection grid, pinned-item list, responsive behavior, and `src/lib/mock-data.ts` as the single display-data source
- [x] 3. **Dashboard UI Phase 3** - reproduce `prototypes/dashboard-detail.html` with an accessible right-side item-detail drawer showing actions, code, tags, collection, and dates from mock data
- [ ] 4. **Account access** - register with email and password, sign in with email or GitHub, sign out, and protect the private workspace
- [ ] 5. **Knowledge workspace**
  - [x] 5a. **Responsive sidebar navigation** - add linked item types, favorite and recent collections, an accessible sidebar toggle, collapsible desktop navigation, and a modal mobile navigation drawer
  - [ ] 5b. **Workspace navigation and filters** - make item-type and collection navigation filter the displayed mock workspace data
  - [ ] 5c. **Workspace controls and states** - add functional search entry points, grid/list switching, and complete mock workspace states
- [ ] 6. **Text and link items** - create, view, edit, and delete Snippet, Prompt, Note, Command, and URL items with titles, descriptions, and type-specific content
- [ ] 7. **Markdown and code experience** - edit Markdown, preview formatted content, choose a programming language, and display snippets and commands with syntax highlighting and copy actions
- [ ] 8. **Collections** - create, rename, favorite, and delete collections, then add or move mixed item types between them
- [ ] 9. **Tags** - create reusable tags, attach or remove them from items, and prevent duplicate tag names within one user account
- [ ] 10. **Search and filtering** - search owned items by title, content, tags, and type, then combine search with collection, favorite, and item-type filters
- [ ] 11. **Favorites, pins, and recent items** - favorite or pin important items and revisit a correctly ordered list of recently used resources
- [ ] 12. **Image items** - upload, preview, rename, and delete supported images while keeping Cloudflare R2 objects and database metadata synchronized
- [ ] 13. **Free-plan limits** - enforce a maximum of 50 items and 3 collections on both the server and UI, with clear usage indicators and upgrade prompts
- [ ] 14. **MVP quality and release** - verify authorization boundaries, validation, accessibility, responsive behavior, automated tests, database migrations, production build, and Vercel health checks

## Pro

- [ ] 15. **Pro subscriptions** - purchase monthly or annual Pro access through Stripe Checkout, manage billing, and synchronize subscription status through verified webhooks
- [ ] 16. **Unlimited Pro usage** - remove Free-plan item and collection limits for active Pro users and handle upgrades, cancellations, expiration, and webhook retries safely
- [ ] 17. **General file items** - let Pro users upload, download, rename, and delete approved documents and templates with type, size, and ownership validation
- [ ] 18. **Custom item types** - let Pro users create, edit, color, icon, and delete personal item types without changing protected system types
- [ ] 19. **AI tags and summaries** - generate suggested tags and concise summaries with gpt-5-nano, require user confirmation before saving, and enforce Pro access and usage controls
- [ ] 20. **AI code explanation** - explain selected snippets or commands with language-aware context, safe error handling, and a result the user can copy or save
- [ ] 21. **AI prompt optimization** - improve a stored prompt while preserving the original, showing the proposed revision, and requiring approval before replacement
- [ ] 22. **Data export** - export a Pro user's knowledge as JSON or ZIP with item content, metadata, tags, collections, and authorized uploaded files

## Future

- [ ] 23. **Shared collections** - invite another user to a collection with explicit viewer or editor access and revocable permissions
- [ ] 24. **Team workspaces** - create organizations with members, roles, shared resources, ownership rules, and team billing
- [ ] 25. **Developer integrations** - expose scoped API access and establish import and capture flows for future CLI, VS Code, and browser extensions
