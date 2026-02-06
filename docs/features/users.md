---
sidebar_position: 3
---

# User Management

Manage all platform users including viewing profiles, blocking/unblocking, and password resets.

## Location

```
src/features/users/
├── types/
│   ├── user.types.ts        # UserApi, UserRowDTO, mappers
│   └── users.enum.ts        # User-related enums
├── components/
│   └── UsercommunityTap.tsx # Community tab in user detail
├── hooks/
│   └── useUsers.ts          # All user CRUD hooks
└── index.ts

src/pages/users/
├── Users.tsx                # User list page
└── pages/
    ├── userDetailsPage.tsx  # User detail view
    └── UserCommunityDetailsPage.tsx
```

## User List Page

**Route**: `/users`

### Features
- Paginated table (10 rows per page)
- Search by name or email
- Filter by status (Active, Blocked)
- Filter by date range
- Row actions via dropdown menu

### Table Columns

| Column | Description |
|--------|-------------|
| Name | User full name with avatar |
| Email | User email address |
| Communities | Number of communities joined |
| Status | Active or Blocked |
| Joined Date | Registration date |

### Actions

| Action | Description |
|--------|-------------|
| View | Navigate to user detail page |
| Suspend | Block user (sets status to `blocked`) |
| Activate | Unblock user (sets status to `active`) |

## User Detail Page

**Route**: `/users/Details/:id`

Displays comprehensive user information:
- Profile details (name, email, phone, etc.)
- Account status
- Community memberships (tabbed view)
- Admin actions (block/unblock, reset password)

## Types

### UserApi (API Response)

```typescript
interface UserApi {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  username: string;
  image: string | null;
  status: string;
  country: string | null;
  biography: string | null;
  createdAt: string | null;
  myCommunityCount: number;
  // ... additional fields
}
```

### UserRowDTO (Table Display)

```typescript
interface UserRowDTO {
  id: number;
  name: string;        // Computed: first_name + last_name
  email: string;
  communities: number;
  status: string;
  joinedDate: string;  // Formatted date
  image: string | null;
}
```

### Mapper

```typescript
mapUserToRowDTO(user: UserApi): UserRowDTO
```

Transforms API response to table-ready format.

## Hooks

```typescript
// List users with pagination, search, and filters
useUsers(page, pageSize, searchTerm?, startDate?, endDate?, statusFilter?)

// Get single user
useUser(id)

// User CRUD
useCreateUser()
useUpdateUser(id)
useDeleteUser(id)

// Status management
useUpdateUserStatus()    // Generic status update
useBlockUser()          // Shortcut for blocking
useActivateUser()       // Shortcut for activating

// Password
useResetUserPassword(id)

// User communities
useUserCommunities(userId, page, pageSize, searchTerm?)
useUserCommunity(userId, communityId)
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/admin/users` | List users (paginated) |
| GET | `/admin/users/:id` | Get user details |
| POST | `/admin/users` | Create user |
| PUT | `/admin/users/:id` | Update user |
| DELETE | `/admin/users/:id` | Delete user |
| PATCH | `/admin/users/:id/status/:status` | Block/unblock |
| PATCH | `/admin/users/:id/reset-password` | Reset password |
| GET | `/admin/users/:id/community` | User's communities |
