# Build Plan

## MVP

- [ ] 1. **Account access** - register with email and password, sign in with email or GitHub, sign out, and protect the private workspace
- [ ] 2. **Knowledge workspace** - navigate a responsive sidebar and mobile drawer with item-type filters, collections, grid/list switching, and clear workspace states
- [ ] 3. **Text and link items** - create, view, edit, and delete Snippet, Prompt, Note, Command, and URL items with titles, descriptions, and type-specific content
- [ ] 4. **Markdown and code experience** - edit Markdown, preview formatted content, choose a programming language, and display snippets and commands with syntax highlighting and copy actions
- [ ] 5. **Collections** - create, rename, favorite, and delete collections, then add or move mixed item types between them
- [ ] 6. **Tags** - create reusable tags, attach or remove them from items, and prevent duplicate tag names within one user account
- [ ] 7. **Search and filtering** - search owned items by title, content, tags, and type, then combine search with collection, favorite, and item-type filters
- [ ] 8. **Favorites, pins, and recent items** - favorite or pin important items and revisit a correctly ordered list of recently used resources
- [ ] 9. **Image items** - upload, preview, rename, and delete supported images while keeping Cloudflare R2 objects and database metadata synchronized
- [ ] 10. **Free-plan limits** - enforce a maximum of 50 items and 3 collections on both the server and UI, with clear usage indicators and upgrade prompts
- [ ] 11. **MVP quality and release** - verify authorization boundaries, validation, accessibility, responsive behavior, automated tests, database migrations, production build, and Vercel health checks

## Pro

- [ ] 12. **Pro subscriptions** - purchase monthly or annual Pro access through Stripe Checkout, manage billing, and synchronize subscription status through verified webhooks
- [ ] 13. **Unlimited Pro usage** - remove Free-plan item and collection limits for active Pro users and handle upgrades, cancellations, expiration, and webhook retries safely
- [ ] 14. **General file items** - let Pro users upload, download, rename, and delete approved documents and templates with type, size, and ownership validation
- [ ] 15. **Custom item types** - let Pro users create, edit, color, icon, and delete personal item types without changing protected system types
- [ ] 16. **AI tags and summaries** - generate suggested tags and concise summaries with gpt-5-nano, require user confirmation before saving, and enforce Pro access and usage controls
- [ ] 17. **AI code explanation** - explain selected snippets or commands with language-aware context, safe error handling, and a result the user can copy or save
- [ ] 18. **AI prompt optimization** - improve a stored prompt while preserving the original, showing the proposed revision, and requiring approval before replacement
- [ ] 19. **Data export** - export a Pro user's knowledge as JSON or ZIP with item content, metadata, tags, collections, and authorized uploaded files

## Future

- [ ] 20. **Shared collections** - invite another user to a collection with explicit viewer or editor access and revocable permissions
- [ ] 21. **Team workspaces** - create organizations with members, roles, shared resources, ownership rules, and team billing
- [ ] 22. **Developer integrations** - expose scoped API access and establish import and capture flows for future CLI, VS Code, and browser extensions
