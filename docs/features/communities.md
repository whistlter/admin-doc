---
sidebar_position: 4
---

# Community Management

Create, edit, and manage communities including visibility, ownership, and member moderation.

## Location

```
src/features/communities/
├── types/
│   ├── community.types.ts         # CommunitiesApi, CommunitiesRowDTO, mappers
│   ├── communityMember.types.ts   # Member types
│   └── communityPost.types.ts     # Post types
├── components/
│   ├── CommunityForm.tsx          # Create/edit form
│   └── communityDetails/
│       ├── CommunityDetailsPage.tsx
│       └── pages/
│           ├── communityOverview.tsx
│           ├── communityMembers.tsx
│           └── communityPosts.tsx
├── hooks/
│   ├── useCommunity.ts            # Community CRUD
│   ├── useCommunityMembers.ts     # Member management
│   └── useCommunityPost.ts        # Post queries
└── index.ts

src/pages/communities/
└── Communities.tsx                 # Community list page
```

## Community List Page

**Route**: `/community`

### Features
- Paginated table (10 rows per page)
- Search by community name
- Filter by status (Active, Inactive)
- Filter by date range
- Create new community (side modal)
- Edit existing community (side modal)

### Table Columns

| Column | Description |
|--------|-------------|
| Name | Community title |
| Members | Member count |
| Visibility | Public or Private |
| Status | Active or Inactive |
| Joined Date | Creation date |

### Actions

| Action | Description |
|--------|-------------|
| View | Navigate to community detail page |
| Edit | Open edit form in side modal |
| Suspend | Deactivate community |
| Activate | Reactivate suspended community |
| Delete | Soft delete with confirmation dialog |

## Community Form

`CommunityForm.tsx` is used for both **create** and **edit** operations.

### Fields

| Field | Type | Description |
|-------|------|-------------|
| Community Name | Text input | Required |
| Description | Textarea | Community description |
| Category | Select | Technology, Business, Lifestyle, Education |
| Image | File upload | JPG/PNG, max 2MB. Shows preview on edit. |
| Visibility | Select | Public or Private |
| Owner | Select | Fetched from Users API |

### Edit Mode

When `initialData` is provided, the form:
- Pre-fills all fields with existing values
- Shows the existing image as a preview
- Auto-selects the current owner from the users dropdown
- Changes the submit button to "Update Community"

### Create vs Edit Payload

Both operations send a `FormData` payload:

```typescript
interface CreateCommunityPayload {
  title: string;
  desc: string;
  interest_id: string;
  visibility: 'private' | 'public';
  is_safe_space: 'yes' | 'no';
  is_member_screening: 'yes' | 'no';
  can_post_anonymously: 'yes' | 'no';
  user_id: string;
  image?: File;
}
```

## Community Detail Page

**Route**: `/community/Details/:id`

Tabbed interface with three views:

### Overview Tab
- Community info (title, description, visibility, status)
- Creation date and owner info

### Members Tab
- Paginated member list
- Member status (accepted, pending)

### Posts Tab
- Community posts listing

## Types

### CommunitiesApi (API Response)

```typescript
interface CommunitiesApi {
  id: number;
  user_id: number;
  title: string;
  desc?: string;
  image: string | null;
  visibility?: string;
  status?: string;
  is_safe_space?: boolean;
  is_member_screening?: boolean;
  can_post_anonymously?: boolean;
  members_count?: number;
  createdAt?: string;
}
```

### CommunitiesRowDTO (Table Display)

```typescript
interface CommunitiesRowDTO {
  id: number;
  Community_Name: string;
  description: string;
  members: string;
  visibility: string;
  status: "Active" | "in-active";
  joinedDate: string;
  image: string | null;
  user_id: number;
}
```

## Hooks

```typescript
// List communities with pagination, search, filters
useCommunities(page, pageSize, searchTerm?, startDate?, endDate?, status?)

// Single community
useCommunity(id)

// CRUD
useCreateCommunity()        // POST with FormData
useUpdateCommunity(id)      // POST with FormData
useDeleteCommunity(id)      // Hard delete
useSoftDeleteCommunity()    // Soft delete

// Status management
useToggleCommunityStatus()  // Generic toggle
useSuspendCommunity()       // Set status to "in-active"
useActivateCommunity()      // Set status to "active"
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/admin/communities` | List communities (paginated) |
| GET | `/admin/community/:id` | Get community details |
| POST | `/admin/community/create` | Create community (multipart) |
| POST | `/user/community/edit/:id` | Update community (multipart) |
| DELETE | `/admin/community/:id?kind=soft` | Soft delete |
| PATCH | `/admin/community/:id/toggle-status/:status` | Suspend/activate |
