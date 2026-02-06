---
sidebar_position: 5
---

# Content Moderation

Review flagged content and manage the moderation review queue.

## Location

```
src/features/moderation/
├── types/
│   └── moderation.types.ts   # FlaggedContentApi, ReviewQueueApi, etc.
├── components/
│   ├── overview.tsx           # Stats overview
│   ├── FlaggedTab.tsx         # Flagged content table
│   └── ReviewTab.tsx          # Review queue table
├── hooks/
│   └── useModerator.ts       # Moderation queries
└── index.ts

src/pages/moderation/
└── ModerationPage.tsx         # Moderation page
```

## Moderation Page

**Route**: `/moderation`

Tabbed interface with:

### Overview Tab
Displays moderation stats:
- Total flagged content
- Items pending review
- Recent moderation actions
- Moderation activity timeline

### Flagged Content Tab
- Paginated table of flagged items
- Search functionality
- Content details and flag reasons

### Review Queue Tab
- Items awaiting moderator review
- Paginated and searchable

## Types

```typescript
interface FlaggedContentApi {
  // Flagged content item from API
}

interface ReviewQueueApi {
  // Review queue item from API
}

interface ModerationActivityApi {
  // Moderation action log entry
}

interface ModerationStatsApi {
  // Aggregate moderation statistics
}
```

## Hooks

```typescript
// Get moderation stats and activities
useModeration()

// Flagged content list with pagination
useFlaggedContent(page, pageSize, searchTerm?)

// Review queue with pagination
useReviewQueue(page, pageSize, searchTerm?)
```
