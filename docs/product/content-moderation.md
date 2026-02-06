---
sidebar_position: 5
---

# Content Moderation

Maintain platform safety by reviewing reported and flagged content.

## Purpose

Provide admins with tools to review content that has been reported by users or flagged by automated systems, ensuring the platform remains safe and policy-compliant.

## Moderation Page

The moderation page is divided into three tabs:

### Overview Tab

Displays aggregate moderation statistics:
- Total flagged content
- Items pending review
- Recent moderation actions
- Moderation activity timeline

### Flagged Content Tab

A paginated, searchable table of content that has been flagged:
- Content details and context
- Reason for flagging
- Reporter information
- Actions available for each item

### Review Queue Tab

Items that require manual moderator review:
- Paginated and searchable
- Content awaiting a decision
- Priority-based ordering

## Moderation Workflow

```
Content Reported/Flagged
        ↓
Appears in Flagged Content tab
        ↓
Admin reviews content and context
        ↓
Admin takes action (approve, remove, escalate)
        ↓
Action logged in Activity Logs
```

## Key Behaviors

- Flagged content enters the system from user reports or automated detection
- Items remain in the queue until an admin takes action
- All moderation decisions are tracked in activity logs
- The dashboard's moderation overview card shows pending counts for quick awareness
