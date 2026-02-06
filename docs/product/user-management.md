---
sidebar_position: 3
---

# User Management

Monitor and manage all registered users on the Whistler platform.

## Purpose

Provide admins with tools to oversee the user base, enforce platform policies, and assist users with account issues.

## Capabilities

### Browse & Search Users

- Paginated list of all registered users (10 per page)
- Search by name or email
- Filter by status: **Active** or **Blocked**
- Filter by registration date range
- Active filters displayed as removable badges

### User Profile View

Each user's detail page shows:
- Full name, email, username
- Profile image
- Account status (Active / Blocked)
- Registration date
- Number of communities joined
- List of community memberships

### Admin Actions

| Action | What It Does | Reversible? |
|--------|-------------|-------------|
| **View** | Opens the user's full profile | -- |
| **Suspend (Block)** | Prevents user from accessing the platform. Existing content remains visible. | Yes |
| **Activate** | Restores a blocked user's access to the platform | Yes |
| **Reset Password** | Sends a password reset email to the user | -- |

### User Status Lifecycle

```
Active  →  Blocked  →  Active
  (block)        (activate)
```

- **Active**: Normal account with full platform access
- **Blocked**: Suspended by admin, cannot access the platform

## Key Behaviors

- Blocking a user does **not** delete their account or content
- Blocked users' existing posts and comments remain visible
- A blocked user can be reactivated at any time
- Password resets are admin-initiated; the user receives an email with a reset link
- Search term changes automatically reset pagination to page 1
