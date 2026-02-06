---
sidebar_position: 1
slug: /
---

# Whistler Admin Dashboard

Whistler Admin is the internal management panel for the **Whistler social platform**. It enables administrators to oversee users, communities, and content safety across the platform.

## What Does Whistler Admin Do?

Whistler Admin gives the operations team full control over the platform:

- **Manage Users** -- View all users, block policy violators, reactivate accounts, reset passwords
- **Manage Communities** -- Create, edit, suspend, or delete communities. Assign owners and configure visibility settings
- **Moderate Content** -- Review flagged content, process moderation queues, maintain platform safety
- **Monitor Platform Health** -- Dashboard with key metrics, recent activity feed, and moderation summaries
- **Audit Actions** -- Activity logs tracking all admin operations for accountability

## How It Connects to the Platform

```
End Users (Whistler Mobile/Web App)
              ↕
      Whistler Backend API
              ↕
    Whistler Admin Dashboard  ← This application
```

Actions taken in this dashboard directly affect what end users experience. Blocking a user removes their platform access. Suspending a community prevents members from posting. Deleting a community removes it entirely.

## Who Uses This Documentation?

| Role | Start Here |
|------|-----------|
| **Product Managers** | [Feature Overview](/product/feature-overview) -- Understand what each feature does and why |
| **QA Engineers** | [User Flows](/qa/user-flows) -- Step-by-step workflows for testing |
| **Developers** | [Getting Started](/getting-started) -- Setup, architecture, and API reference |

## Current Capabilities

| Feature | Status |
|---------|--------|
| User Management | Active |
| Community Management | Active |
| Content Moderation | Active |
| Dashboard & Analytics | Active |
| Activity Logs | Active |
| Authentication & Session Management | Active |
