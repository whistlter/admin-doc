---
sidebar_position: 2
---

# Dashboard

The dashboard provides an at-a-glance overview of the platform.

## Location

```
src/pages/dashboard/
├── Dashboard.tsx
└── components/
    ├── StatCardsRow.tsx           # Stats summary cards
    ├── RecentActivityCard.tsx     # Recent activity feed
    └── ModerationOverviewCard.tsx # Moderation summary
```

## Page Layout

The dashboard page is divided into sections:

### Stat Cards Row

Displays key metrics:
- Total Users
- Total Communities
- Suspended Communities
- Other platform stats

### Recent Activity Card

Shows the latest admin and platform activities in a chronological feed.

### Moderation Overview Card

Summarizes pending moderation items:
- Flagged content count
- Items in review queue
- Recent moderation actions

## Data Sources

The dashboard pulls data from:
- `useUsers()` -- Total user count
- `useCommunities()` -- Community stats
- `useModeration()` -- Moderation activity and stats

## Actions

The dashboard includes a **Create Community** button that opens the `CommunityForm` in a side modal.
