---
sidebar_position: 4
---

# Community Management

Oversee all communities on the platform, manage settings, and assign ownership.

## Purpose

Give admins full control over the community ecosystem -- creating official communities, editing details, enforcing guidelines by suspending problematic communities, and removing communities that violate policies.

## Capabilities

### Browse & Search Communities

- Paginated list of all communities (10 per page)
- Search by community name
- Filter by status: **Active** or **Inactive**
- Filter by creation date range
- Active filters displayed as removable badges

### Create a Community

Admins can create new communities by filling out:

| Field | Required | Description |
|-------|----------|-------------|
| Community Name | Yes | Display name for the community |
| Description | No | What the community is about |
| Category | No | Technology, Business, Lifestyle, or Education |
| Image | Yes | Cover image (JPG/PNG, max 2MB) |
| Visibility | Yes | Public or Private |
| Owner | Yes | Assigned from the registered users list |

### Edit a Community

All fields can be modified after creation. The edit form pre-fills with existing values:
- Current name, description, and visibility are loaded automatically
- Existing image is shown as a preview
- Current owner is auto-selected in the dropdown

**Note**: The backend requires an image on every update. If not changing the image, it must still be re-selected.

### Community Settings

| Setting | When Enabled |
|---------|-------------|
| **Visibility: Public** | Anyone can discover and join the community |
| **Visibility: Private** | Users must be invited or request approval to join |
| **Safe Space** | Additional content moderation rules apply |
| **Member Screening** | New join requests require admin/owner approval |
| **Anonymous Posting** | Members can create posts without their identity shown |

### Admin Actions

| Action | What It Does | Reversible? |
|--------|-------------|-------------|
| **View** | Opens community detail page (overview, members, posts) | -- |
| **Edit** | Opens edit form with pre-filled values | -- |
| **Suspend** | Deactivates community. Members cannot post, comment, or join. Existing content remains visible. | Yes |
| **Activate** | Restores a suspended community to active | Yes |
| **Delete** | Soft delete. Removes from platform. Data preserved in database. | No (via admin panel) |

### Community Status Lifecycle

```
Active  →  Suspended (in-active)  →  Active
  (suspend)                    (activate)

Active  →  Soft Deleted
  (delete)
```

### Community Detail Page

Three tabs available:
- **Overview**: Community info, settings, creation date, status
- **Members**: Paginated list of members with join status (accepted, pending)
- **Posts**: Content posted within the community

## Key Behaviors

- Every community must have an assigned owner (a registered user)
- Ownership can be transferred by editing the community
- Suspending does **not** delete content -- it only prevents new activity
- Soft delete is permanent from the admin panel's perspective
- The delete confirmation warns about data removal
