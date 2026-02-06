---
sidebar_position: 6
---

# Activity Logs

Audit trail of all admin actions across the platform.

## Purpose

Provide accountability and transparency by recording every significant admin action. Useful for compliance, debugging issues, and understanding the history of changes.

## What Gets Logged

| Category | Actions |
|----------|---------|
| **Authentication** | Admin login, logout |
| **User Management** | User blocked, user activated, password reset |
| **Community Management** | Community created, edited, suspended, activated, deleted |
| **Moderation** | Content reviewed, flagged content actioned |

## Activity Log Page

**Route**: `/activity-logs`

- Chronological list of admin actions
- Each entry shows the action taken, who performed it, and when
- Helps trace back any change to the admin who made it

## Key Behaviors

- Logs are read-only -- admins can view but not modify or delete entries
- Activity logs complement the dashboard's recent activity feed with more detail
- Useful for auditing: "Who blocked this user?" or "When was this community deleted?"
