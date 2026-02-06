---
sidebar_position: 3
---

# Business Rules

Key business logic and rules governing the admin dashboard behavior.

## User Rules

### Status Lifecycle

```
Active → Blocked → Active (can be re-activated)
```

| Status | Meaning | Platform Impact |
|--------|---------|-----------------|
| Active | Normal account | Full platform access |
| Blocked | Suspended by admin | Cannot access the platform |

### Blocking Rules
- Blocking a user immediately prevents their access to the platform
- Blocked users' existing content remains visible unless manually removed
- A blocked user can be reactivated at any time by an admin
- Blocking does not delete the user's account or data

### Password Reset
- Admins can trigger a password reset for any user
- The user receives an email with a reset link
- Reset tokens have an expiration period (set by backend)

---

## Community Rules

### Status Lifecycle

```
Active → Suspended (in-active) → Active (can be reactivated)
Active → Soft Deleted (permanently removed from view)
```

| Status | Meaning | Impact |
|--------|---------|--------|
| Active | Normal operation | Members can post, comment, join |
| Suspended (in-active) | Temporarily disabled | Members cannot post, comment, or join. Existing content remains visible. |
| Soft Deleted | Removed from platform | Community no longer accessible. Data preserved in database. |

### Visibility Rules

| Visibility | Behavior |
|-----------|----------|
| Public | Anyone can discover and join the community |
| Private | Users must be invited or request approval to join |

### Community Settings

| Setting | When Enabled |
|---------|-------------|
| Safe Space | Additional content moderation rules apply to this community |
| Member Screening | New join requests require admin/owner approval |
| Anonymous Posting | Members can create posts without their identity being shown |

### Ownership
- Every community must have an assigned owner (a registered user)
- The owner can be changed by admins via the edit form
- The owner has elevated permissions within the community

### Image Requirement
- A community image is required when creating a community
- The backend also requires an image when updating (even if unchanged)
- Accepted formats: JPG, PNG
- Maximum size: 2MB

### Deletion Rules
- **Soft delete** is the default: community is marked as deleted but data is preserved
- Soft-deleted communities cannot be recovered through the admin panel
- The confirmation dialog warns: "This action will remove the community, all posts, comments, and member data"

---

## Moderation Rules

### Flagged Content
- Content can be flagged by users or automated systems
- Flagged content enters a review queue
- Admins review and take action on flagged items

### Review Queue
- Items in the queue require manual review by an admin
- Queue items include context about why content was flagged

---

## Authentication Rules

### Session Management
- Access tokens are short-lived JWTs
- Refresh tokens are used to obtain new access tokens
- If both tokens expire, the user must re-authenticate
- Sessions are stored in localStorage (persist across browser tabs)

### Password Requirements
- Password policies are enforced by the backend
- Password reset links have an expiration period

---

## Data Rules

### Pagination
- Default page size: 10 items per page (users and communities)
- Users page size: 30 items for API requests (may differ from display)
- Page resets to 1 when search or filters change

### Search
- Search is server-side (sends query to API)
- Search applies to the current section only (users search doesn't affect communities)
- Each page sets its own search placeholder on mount
- Search term is cleared when navigating away from a page

### Filtering
- Status and date range filters can be combined
- Active filters are displayed as removable badges above the table
- Clearing a filter resets the page to 1
