---
sidebar_position: 1
---

# Feature Overview

Whistler Admin is the internal management panel for the **Whistler social platform**. It enables administrators to manage users, communities, and content across the platform.

## Platform Architecture

```
End Users (Whistler Mobile/Web App)
              ↕
      Whistler Backend API
              ↕
    Whistler Admin Dashboard  ← This application
```

Admin actions taken in this dashboard directly affect end users. Blocking a user removes their platform access. Suspending a community prevents members from posting.

## Core Features

| Feature | Purpose |
|---------|---------|
| [Dashboard](/product/dashboard) | At-a-glance platform health and activity |
| [User Management](/product/user-management) | Monitor and manage all registered users |
| [Community Management](/product/community-management) | Oversee communities, settings, and ownership |
| [Content Moderation](/product/content-moderation) | Review flagged content and maintain platform safety |
| [Activity Logs](/product/activity-logs) | Audit trail of all admin actions |

## Access Control

The admin dashboard requires authenticated access. All routes except login and password recovery are protected. Currently, the system operates with a single admin role.
