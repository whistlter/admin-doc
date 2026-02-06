---
sidebar_position: 1
---

# User Flows

Step-by-step workflows for all major features in the admin dashboard.

## Authentication Flows

### Login

1. Navigate to `/login`
2. Enter admin email and password
3. Click "Login"
4. **Success**: Redirected to `/users` (user management page)
5. **Failure**: Error toast displayed with message (e.g., "Invalid credentials")
6. Session tokens stored in localStorage (`authToken`, `refreshToken`)

### Forgot Password

1. On the login page, click "Forgot Password?"
2. Redirected to `/forgot-password`
3. Enter registered admin email
4. Click "Send"
5. **Success**: Recovery email sent with a reset link
6. **Failure**: Error toast displayed
7. The reset link points to `/change-password?token=<jwt_token>`

### Reset Password

1. Open the reset link from email
2. Redirected to `/change-password` with token in URL
3. Enter new password
4. Click "Reset Password"
5. **Success**: Password updated, redirected to `/login`
6. **Failure**: Error toast (e.g., expired or invalid token)

### Change Password (In-App)

1. Click avatar in the top-right Topbar
2. Select "Change Password" from the dropdown
3. Modal opens with current password and new password fields
4. Fill in and submit
5. **Success**: Password changed, modal closes with success toast
6. **Failure**: Error toast displayed

### Logout

1. Click avatar in the top-right Topbar
2. Select "Logout"
3. Tokens cleared from localStorage
4. Zustand auth state cleared
5. Redirected to `/login`

### Token Expiration (Automatic)

1. User makes an API request
2. Backend returns 401 (token expired)
3. Axios interceptor attempts token refresh via `POST /auth/refresh`
4. **Refresh succeeds**: New token stored, original request retried transparently
5. **Refresh fails**: All tokens cleared, user redirected to `/login`

---

## User Management Flows

### View Users List

1. Navigate to `/users`
2. Paginated table loads (10 users per page)
3. Columns: Name, Email, Communities, Status, Joined Date
4. Use search bar to filter by name or email
5. Use filter dropdown for status (Active/Blocked) or date range

### View User Details

1. On users list, click the action menu (three dots) on a row
2. Select "View"
3. Redirected to `/users/Details/:id`
4. User profile displayed with communities tab

### Block a User

1. On users list, click the action menu on a row
2. Select "Suspend User"
3. Confirmation dialog opens: "Are you sure you want to suspend this user?"
4. Click "Suspend"
5. **Success**: User status changes to "Blocked", success toast displayed
6. **Failure**: Error toast displayed
7. Table auto-refreshes (query invalidation)

### Activate a Blocked User

1. On users list, find a user with "Blocked" status
2. Click action menu, select "Activate User"
3. Confirmation dialog opens
4. Click "Activate"
5. **Success**: User status changes to "Active", success toast
6. Table auto-refreshes

### Reset a User's Password

1. Navigate to user detail page (`/users/Details/:id`)
2. Click "Reset Password" action
3. Confirmation dialog opens
4. Click confirm
5. **Success**: Password reset email sent to user, success toast

---

## Community Management Flows

### View Communities List

1. Navigate to `/community`
2. Paginated table loads (10 communities per page)
3. Columns: Name, Members, Visibility, Status, Created Date
4. Search by community name
5. Filter by status (Active/Inactive) or date range

### Create Community

1. Click "Create community" button (top right)
2. Side panel opens with form
3. Fill in required fields:
   - Community Name (required)
   - Description
   - Category (select)
   - Image (file upload, JPG/PNG, max 2MB)
   - Visibility (Public/Private)
   - Owner (select from users list)
4. Click "Create Community"
5. **Success**: Community created, panel closes, table refreshes, success toast
6. **Failure**: Error toast with message

### Edit Community

1. On communities list, click action menu on a row
2. Select "Edit"
3. Side panel opens with form pre-filled:
   - Community Name shows existing title
   - Description shows existing description
   - Visibility shows current setting (capitalized)
   - Image shows existing image preview
   - Owner auto-selects current owner
4. Modify desired fields
5. **Note**: Image must be re-selected if updating (backend requires image on every update)
6. Click "Update Community"
7. **Success**: Community updated, panel closes, table refreshes
8. **Failure**: Error toast displayed

### Suspend Community

1. On communities list, click action menu
2. Select "Suspend Community"
3. Confirmation dialog: "Are you sure you want to suspend this community? Members will no longer be able to post, comment, or join."
4. Click "Suspend"
5. **Success**: Status changes to "in-active", success toast
6. Table refreshes

### Activate Suspended Community

1. Find community with "in-active" status
2. Action menu shows "Activate Community" (dynamic label)
3. Click "Activate Community"
4. Confirmation dialog
5. Click "Activate"
6. **Success**: Status changes to "Active", success toast

### Delete Community

1. Click action menu, select "Delete community"
2. Confirmation dialog: "Are you sure you want to delete [name]? This action will remove the community, all posts, comments, and member data. Once deleted, this community cannot be recovered."
3. Click "Delete community"
4. **Success**: Community soft-deleted, removed from list, success toast
5. **Failure**: Error toast

### View Community Details

1. Click action menu, select "View"
2. Redirected to `/community/Details/:id`
3. Three tabs available:
   - **Overview**: Community info, settings, status
   - **Members**: Paginated member list with statuses
   - **Posts**: Community posts listing

---

## Moderation Flows

### View Moderation Dashboard

1. Navigate to `/moderation`
2. Three tabs: Overview, Flagged Content, Review Queue
3. Overview shows stats summary

### Review Flagged Content

1. Click "Flagged Content" tab
2. Paginated table of flagged items
3. Search to filter flagged content
4. Review each item and take appropriate action

### Process Review Queue

1. Click "Review Queue" tab
2. Paginated table of items pending review
3. Review and process each item
