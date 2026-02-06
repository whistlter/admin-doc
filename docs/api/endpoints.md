---
sidebar_position: 3
---

# API Endpoints

Complete reference of all API endpoints used by the admin dashboard.

## Authentication

| Method | Endpoint | Description | Hook |
|--------|----------|-------------|------|
| POST | `/login` | Admin login | `useLogin()` |
| POST | `/logout` | Admin logout | -- |
| POST | `/auth/refresh` | Refresh access token | Axios interceptor |
| POST | `/admin/forget-password/check-email` | Send recovery email | `useForgotPassword()` |
| POST | `/admin/forget-password/change-password` | Reset password | `useResetPassword()` |

## Users

| Method | Endpoint | Description | Hook |
|--------|----------|-------------|------|
| GET | `/admin/users` | List users (paginated, searchable) | `useUsers()` |
| GET | `/admin/users/:id` | Get user details | `useUser()` |
| POST | `/admin/users` | Create user | `useCreateUser()` |
| PUT | `/admin/users/:id` | Update user | `useUpdateUser()` |
| DELETE | `/admin/users/:id` | Delete user | `useDeleteUser()` |
| PATCH | `/admin/users/:id/status/:status` | Block/unblock user | `useUpdateUserStatus()` |
| PATCH | `/admin/users/:id/reset-password` | Reset user password | `useResetUserPassword()` |
| GET | `/admin/users/:id/community` | User's communities | `useUserCommunities()` |
| GET | `/admin/users/:id/community/:communityId` | Specific user community | `useUserCommunity()` |

## Communities

| Method | Endpoint | Description | Hook |
|--------|----------|-------------|------|
| GET | `/admin/communities` | List communities (paginated) | `useCommunities()` |
| GET | `/admin/community/:id` | Get community details | `useCommunity()` |
| POST | `/admin/community/create` | Create community (multipart) | `useCreateCommunity()` |
| POST | `/user/community/edit/:id` | Update community (multipart) | `useUpdateCommunity()` |
| DELETE | `/admin/community/:id` | Hard delete community | `useDeleteCommunity()` |
| DELETE | `/admin/community/:id?kind=soft` | Soft delete community | `useSoftDeleteCommunity()` |
| PATCH | `/admin/community/:id/toggle-status/:status` | Suspend/activate | `useToggleCommunityStatus()` |

## Query Parameters

### Pagination

Most list endpoints support:

| Param | Type | Description |
|-------|------|-------------|
| `page` | `number` | Page number (1-based) |
| `pageSize` | `number` | Items per page |
| `search` | `string` | Search query |

### Filtering

User and community list endpoints also support:

| Param | Type | Description |
|-------|------|-------------|
| `startDate` | `string` | Filter from date |
| `endDate` | `string` | Filter to date |
| `status` | `string` | Status filter (e.g., `active`, `blocked`, `deactivate`) |

## Response Format

All API responses follow this structure:

```json
{
  "message": "Success message",
  "status": "success",
  "payload": {
    // Response data here
  }
}
```

### Paginated Response

```json
{
  "message": "...",
  "status": "success",
  "payload": {
    "users": [ ... ],
    "meta": {
      "count": 100,
      "totalPages": 10,
      "currentPage": 1,
      "perPage": 10
    }
  }
}
```
